class Bike : Vehicle
{
    public int EngineCapacity { get; set; }
    public bool HelmetAvailable { get; set; }
    public double Mileage { get; set; }

    public Bike(int id, string name, decimal price, string reg, string color, int cc, bool helmet, double mileage)
        : base(id, name, price)
    {
        RegistrationNumber = reg; VehicleColor = color;
        EngineCapacity = cc; HelmetAvailable = helmet; Mileage = mileage;
    }

    public override decimal CalculateRental(int days) => base.CalculateRental(days) + 100;
    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();
        Console.WriteLine($"  CC:{EngineCapacity} Helmet:{(HelmetAvailable ? "Yes" : "No")} Mileage:{Mileage}");
    }
}