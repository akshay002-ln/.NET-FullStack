class RentalConfiguration
{
    public string Name { get; set; } = "";
    private RentalConfiguration() { }
    public static RentalConfiguration Create(string name) => new RentalConfiguration { Name = name };
}