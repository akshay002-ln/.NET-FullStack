class Truck : Vehicle
{
    public double LoadingCapacity { get; set; }
    public int NumberOfWheels { get; set; }
    public double MaximumLoad { get; set; }

    public Truck(int id, string name, decimal price, string reg, string color, double cap, int wheels, double maxLoad)
        : base(id, name, price)
    {
        RegistrationNumber = reg; VehicleColor = color;
        LoadingCapacity = cap; NumberOfWheels = wheels; MaximumLoad = maxLoad;
    }

    public override decimal CalculateRental(int days) => base.CalculateRental(days) + 1000;
    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();
        Console.WriteLine($"  Cap:{LoadingCapacity}T Wheels:{NumberOfWheels} MaxLoad:{MaximumLoad}kg");
    }
}