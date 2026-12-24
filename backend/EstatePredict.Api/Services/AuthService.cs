using EstatePredict.Api.Data;
using EstatePredict.Api.Entities;
using EstatePredict.Api.Interfaces;
using EstatePredict.Api.Requests;
using EstatePredict.Api.Responses;
using EstatePredict.Api.Settings;
using EstatePredict.Services.Api.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace EstatePredict.Services;

public class AuthService : IAuthService
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly EstatePredictContext _context;
    private readonly IJwtService _jwtService;
    private readonly JwtSettings _settings;

    public AuthService(
        UserManager<ApplicationUser> userManager,
        EstatePredictContext context,
        IJwtService jwtService,
        IOptions<JwtSettings> settings)
    {
        _userManager = userManager;
        _context = context;
        _jwtService = jwtService;
        _settings = settings.Value;
    }

    public async Task<AuthResult> RegisterAsync(RegisterRequest request)
    {
        var email = request.Email.Trim();

        var user = new ApplicationUser
        {
            FirstName = request.FirstName.Trim(),
            LastName = request.LastName.Trim(),
            Email = email,
            UserName = email,
            IsActive = true
        };

        var result = await _userManager.CreateAsync(user, request.Password);

        if (!result.Succeeded)
        {
            throw new InvalidOperationException(
                string.Join("; ", result.Errors.Select(e => e.Description)));
        }

        var roleResult = await _userManager.AddToRoleAsync(user, "User");

        if (!roleResult.Succeeded)
        {
            await _userManager.DeleteAsync(user);

            throw new InvalidOperationException(
                "Unable to assign the default user role.");
        }

        return await CreateAuthResultAsync(user);
    }

    public async Task<AuthResult?> LoginAsync(LoginRequest request)
    {
        var user = await _userManager.FindByEmailAsync(request.Email.Trim());

        if (user == null || !user.IsActive)
            return null;

        var validPassword = await _userManager.CheckPasswordAsync(
            user, request.Password);

        if (!validPassword)
            return null;

        return await CreateAuthResultAsync(user);
    }

    public async Task<AuthResult?> RefreshAsync(string refreshToken)
    {
        var hash = _jwtService.HashToken(refreshToken);

        // Transakcija sprečava da se zamjena tokena djelimično izvrši.
        await using var transaction =
            await _context.Database.BeginTransactionAsync();

        var storedToken = await _context.RefreshTokens
            .Include(rt => rt.User)
            .FirstOrDefaultAsync(rt => rt.TokenHash == hash);

        if (storedToken == null ||
            storedToken.IsRevoked ||
            storedToken.IsExpired ||
            !storedToken.User.IsActive)
        {
            return null;
        }

        storedToken.RevokedAt = DateTime.UtcNow;

        var result = await CreateAuthResultAsync(storedToken.User);

        await transaction.CommitAsync();

        return result;
    }

    public async Task LogoutAsync(string refreshToken)
    {
        var hash = _jwtService.HashToken(refreshToken);

        var storedToken = await _context.RefreshTokens
            .FirstOrDefaultAsync(rt => rt.TokenHash == hash);

        if (storedToken == null || storedToken.IsRevoked)
            return;

        storedToken.RevokedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();
    }

    private async Task<AuthResult> CreateAuthResultAsync(
        ApplicationUser user)
    {
        var roles = await _userManager.GetRolesAsync(user);

        var accessToken = _jwtService.GenerateAccessToken(user, roles);
        var refreshToken = _jwtService.GenerateRefreshToken();

        var refreshTokenEntity = new RefreshToken
        {
            UserId = user.Id,
            TokenHash = _jwtService.HashToken(refreshToken),
            ExpiresAt = DateTime.UtcNow.AddDays(
                _settings.RefreshTokenExpirationDays)
        };

        _context.RefreshTokens.Add(refreshTokenEntity);

        await _context.SaveChangesAsync();

        return new AuthResult
        {
            RefreshToken = refreshToken,

            Response = new AuthResponse
            {
                AccessToken = accessToken,
                ExpiresAt = DateTime.UtcNow.AddMinutes(
                    _settings.AccessTokenExpirationMinutes),

                User = new UserResponse
                {
                    Id = user.Id,
                    FirstName = user.FirstName,
                    LastName = user.LastName,
                    Email = user.Email ?? string.Empty,
                    Roles = roles
                }
            }
        };
    }
}