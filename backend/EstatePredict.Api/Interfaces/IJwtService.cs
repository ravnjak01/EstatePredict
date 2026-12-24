using EstatePredict.Api.Entities;

namespace EstatePredict.Api.Interfaces
{
    public interface IJwtService
    {
        string GenerateAccessToken(ApplicationUser user, IList<string> roles);

        string GenerateRefreshToken();

        string HashToken(string token);
    }
}
