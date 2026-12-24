using Microsoft.AspNetCore.Identity;

namespace EstatePredict.Api.Entities;

public class ApplicationUser:IdentityUser
{
    public string FirstName { get; set; } = string.Empty;

    public string LastName { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public bool IsActive { get; set; } = true;

    public ICollection<Property> Properties { get; set; } = new List<Property>();
    public ICollection<Prediction> Predictions { get; set; } = new List<Prediction>();
}