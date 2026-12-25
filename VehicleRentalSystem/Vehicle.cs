class Vehicle
{
    protected int vehicleId;
    protected string vehicleName = "", registrationNumber = "";
    protected decimal rentalPricePerDay;
    public bool isAvailable;

    public static string companyName;
    public static int totalVehicles, totalBookings;
    public static decimal totalRevenue;

    public const decimal GST_RATE = 18;
    public const int MAX_RENTAL_DAYS = 30;
    public readonly DateTime registrationDate;

    public int VehicleId => vehicleId;
    public string VehicleName { get; set; } = "";
    public string VehicleColor { get; set; } = "";
    public string RegistrationNumber { get => registrationNumber; init => registrationNumber = value; }
    public decimal RentalPricePerDay
    {
        get => rentalPricePerDay;
        set { if (value > 0) rentalPricePerDay = value; else Console.WriteLine("Price must be > 0"); }
    }
    public int RentalDays { get; set; } = 1;
    public decimal TotalRentalAmount => rentalPricePerDay * RentalDays;
    public decimal GSTAmount => TotalRentalAmount * GST_RATE / 100;

    static Vehicle()
    {
        companyName = "Apex Rentals";
        totalVehicles = totalBookings = 0;
        totalRevenue = 0;
        Console.WriteLine("Static ctor called");
    }

    public Vehicle() : this(0, "Default", 500) => Console.WriteLine("Default ctor");
    public Vehicle(int vehicleId, string vehicleName) : this(vehicleId, vehicleName, 500) => Console.WriteLine("2-param ctor");
    public Vehicle(int vehicleId, string vehicleName, decimal rentalPricePerDay)
    {
        this.vehicleId = vehicleId;
        this.vehicleName = VehicleName = vehicleName;
        this.RentalPricePerDay = rentalPricePerDay;
        isAvailable = true;
        registrationDate = DateTime.Now;
        totalVehicles++;
        Console.WriteLine("3-param ctor");
    }
    public Vehicle(Vehicle o) : this(900 + totalVehicles, o.VehicleName, o.rentalPricePerDay)
    {
        VehicleColor = o.VehicleColor;
        registrationNumber = o.registrationNumber;
        isAvailable = o.isAvailable;
        Console.WriteLine("Copy ctor");
    }

    public static void DisplayCompanyDetails() => Console.WriteLine($"{companyName} | GST:{GST_RATE}% | MaxDays:{MAX_RENTAL_DAYS}");
    public static void DisplayStatistics()
    {
        DisplayCompanyDetails();
        Console.WriteLine($"Vehicles:{totalVehicles} Bookings:{totalBookings} Revenue:Rs.{totalRevenue:0.##}");
    }
    public static decimal CalculateGST(decimal amt) => amt * GST_RATE / 100;
    public static bool ValidateRentalDays(int d) => d >= 1 && d <= MAX_RENTAL_DAYS;

    public virtual void DisplayVehicleDetails() =>
        Console.WriteLine($"[{VehicleId}] {VehicleName} ({GetType().Name}) | {RegistrationNumber} | {VehicleColor} | Rs.{RentalPricePerDay}/day | {registrationDate:d} | {(isAvailable ? "Available" : "Rented")}");
    public void RentVehicle() { this.isAvailable = false; Console.WriteLine($"Rented {this.VehicleName} (1d: Rs.{this.CalculateRental(1)})"); }
    public void ReturnVehicle() => this.isAvailable = true;
    public virtual decimal CalculateRental(int days) => rentalPricePerDay * days;
    public void UpdateRentalPrice(decimal price) => this.RentalPricePerDay = price;
}