namespace EstatePredict.Api.Responses
{
    public class AuthResult
    {
        public AuthResponse Response { get; set; } = null!;

        public string RefreshToken { get; set; } = string.Empty;
    }
}
