class RentalService
{
    public List<Vehicle> vehicles = new List<Vehicle>
    {
        new Car(101, "Hyundai Creta", 1500, "AP39AB1234", "White", 5, "Petrol", true),
        new Car(102, "Maruti Swift", 1200, "AP39CD5678", "Red", 5, "Petrol", true),
        new Bike(201, "Royal Enfield", 500, "AP39EF1111", "Black", 350, true, 35),
        new Bike(202, "Honda Activa", 300, "AP39GH2222", "Grey", 110, true, 50),
        new Truck(301, "Tata Ace", 3000, "AP39JK3333", "Blue", 2.5, 4, 2500),
        new Truck(302, "Ashok Leyland", 4500, "AP39LM4444", "Yellow", 7.5, 6, 7500)
    };
    public List<Customer> customers = new List<Customer>();
    public List<Rental> bookings = new List<Rental>();
    int nextId = 1001;

    public void DisplayAllVehicles() => vehicles.ForEach(v => v.DisplayVehicleDetails());
    public void DisplayAvailableVehicles() => vehicles.FindAll(v => v.isAvailable).ForEach(v => v.DisplayVehicleDetails());

    public void RegisterCustomer(string customerName, string email, string phoneNumber, int age, string city)
    {
        customers.Add(new Customer { CustomerName = customerName, CustomerEmail = email, PhoneNumber = phoneNumber, Age = age, City = city });
        Console.WriteLine($"Registered: {customerName} ({city}, {age})");
    }

    public void CalculateRentalBill(decimal price, int days, out decimal b, out decimal gst, out decimal final)
    {
        b = price * days;
        gst = Vehicle.CalculateGST(b);
        final = b + gst;
    }

    public void DisplayRentalPrice(in decimal price) => Console.WriteLine($"Price/Day: Rs.{price}");

    public decimal CalculateTotalAdditionalCharges(params decimal[] c)
    {
        decimal t = 0;
        foreach (var x in c) t += x;
        return t;
    }

    public void BookVehicle(int vehicleId, string customerName, int rentalDays = 1, bool insuranceRequired = false, decimal discountPercentage = 0)
    {
        var v = vehicles.Find(x => x.VehicleId == vehicleId);
        if (v == null || !v.isAvailable || !Vehicle.ValidateRentalDays(rentalDays)) { Console.WriteLine("Booking failed"); return; }
        decimal b = v.RentalPricePerDay * rentalDays;
        decimal ex = v.CalculateRental(rentalDays) - b + (insuranceRequired ? CalculateTotalAdditionalCharges(200) : 0);
        decimal sub = b + ex;
        decimal disc = sub * discountPercentage / 100;
        decimal tax = sub - disc;
        decimal gst = Vehicle.CalculateGST(tax);
        decimal fin = tax + gst;

        v.RentalDays = rentalDays;
        v.RentVehicle();
        Vehicle.totalBookings++;
        Vehicle.totalRevenue += fin;

        var r = new Rental { BookingId = nextId++, CustomerName = customerName, VehicleName = v.VehicleName, RentalDays = rentalDays, BaseAmt = b, Extra = ex, Subtotal = sub, DiscPct = discountPercentage, DiscAmt = disc, Taxable = tax, Gst = gst, Final = fin };
        bookings.Add(r);
        r.DisplayInvoice();
    }

    public void ReturnVehicle(int id)
    {
        var v = vehicles.Find(x => x.VehicleId == id);
        if (v == null || v.isAvailable) Console.WriteLine("Cannot return");
        else { v.ReturnVehicle(); Console.WriteLine("Returned!"); }
    }

    public void DisplayBookingHistory()
    {
        if (bookings.Count == 0) Console.WriteLine("No bookings");
        else bookings.ForEach(r => Console.WriteLine($"#{r.BookingId} {r.CustomerName} | {r.VehicleName} | Rs.{r.Final:0.##}"));
    }

    public static decimal CalculateBill(decimal p) => p;
    public static decimal CalculateBill(decimal p, int d) => p * d;
    public static decimal CalculateBill(decimal p, int d, decimal dis) => p * d - dis;

    public void SearchVehicle(int id)
    {
        var v = vehicles.Find(x => x.VehicleId == id);
        if (v != null) v.DisplayVehicleDetails(); else Console.WriteLine("Not found");
    }
    public void SearchVehicle(string name)
    {
        var f = vehicles.FindAll(x => x.VehicleName.Contains(name, StringComparison.OrdinalIgnoreCase));
        if (f.Count == 0) Console.WriteLine("Not found"); else f.ForEach(x => x.DisplayVehicleDetails());
    }
    public void SearchVehicle(decimal max)
    {
        var f = vehicles.FindAll(x => x.RentalPricePerDay <= max);
        if (f.Count == 0) Console.WriteLine("Not found"); else f.ForEach(x => x.DisplayVehicleDetails());
    }

    public void DisplayBooking(int id, string name) => Console.WriteLine($"Booking {id} - {name}");
    public void DisplayBooking(string name, int id) => Console.WriteLine($"Booking {name} - {id}");
}