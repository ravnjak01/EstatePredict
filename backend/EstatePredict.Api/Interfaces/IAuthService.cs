using EstatePredict.Api.Requests;
using EstatePredict.Api.Responses;

namespace EstatePredict.Services.Api.Interfaces;

public interface IAuthService
{
    Task<AuthResult> RegisterAsync(RegisterRequest request);

    Task<AuthResult?> LoginAsync(LoginRequest request);

    Task<AuthResult?> RefreshAsync(string refreshToken);

    Task LogoutAsync(string refreshToken);
}