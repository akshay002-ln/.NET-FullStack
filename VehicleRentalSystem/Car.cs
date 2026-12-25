class Car : Vehicle
{
    public int NumberOfSeats { get; set; }
    public string FuelType { get; set; } = "";
    public bool IsACAvailable { get; set; }

    public Car(int id, string name, decimal price, string reg, string color, int seats, string fuel, bool ac)
        : base(id, name, price)
    {
        RegistrationNumber = reg; VehicleColor = color;
        NumberOfSeats = seats; FuelType = fuel; IsACAvailable = ac;
    }

    public override decimal CalculateRental(int days) => base.CalculateRental(days) + 500;
    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();
        Console.WriteLine($"  Seats:{NumberOfSeats} Fuel:{FuelType} AC:{(IsACAvailable ? "Yes" : "No")}");
    }
}