RentalService rs = new RentalService();
var cfg = RentalConfiguration.Create("Main");
Console.WriteLine($"Config: {cfg.Name}");

Vehicle v0 = new Vehicle();
Vehicle v1 = new Vehicle(500, "Demo");
Vehicle vc = new Vehicle(rs.vehicles[0]);
rs.vehicles.Add(vc);

Customer cu = new Customer(); cu.CustomerPin = 1234; cu.CustomerPin = 99;
rs.RegisterCustomer(city: "Hyd", age: 25, phoneNumber: "9876543210", email: "ravi@gmail.com", customerName: "Ravi");
rs.RegisterCustomer(customerName: "Akshay", email: "a@gmail.com", age: 21, city: "Gudivada", phoneNumber: "9123456789");

decimal pr = 1500;
rs.DisplayRentalPrice(in pr);
rs.CalculateRentalBill(1000, 5, out decimal bb, out decimal gb, out decimal fb);
Console.WriteLine($"out: {bb}, {gb}, {fb}");
Console.WriteLine($"params: {rs.CalculateTotalAdditionalCharges()}, {rs.CalculateTotalAdditionalCharges(100, 500)}, {rs.CalculateTotalAdditionalCharges(100, 500, 200)}, {rs.CalculateTotalAdditionalCharges(10, 20, 30, 40, 50)}");

rs.BookVehicle(vc.VehicleId, "Demo"); rs.ReturnVehicle(vc.VehicleId);
rs.BookVehicle(vc.VehicleId, "Ravi", 3, true, 10); rs.ReturnVehicle(vc.VehicleId);
rs.BookVehicle(vc.VehicleId, customerName: "Akshay", discountPercentage: 5); rs.ReturnVehicle(vc.VehicleId);

Console.WriteLine($"Overloads: {RentalService.CalculateBill(1500)}, {RentalService.CalculateBill(1500, 2)}, {RentalService.CalculateBill(1500, 2, 500)}");
rs.DisplayBooking(1001, "Ravi"); rs.DisplayBooking("Akshay", 1002);

byte by = 10; int iv = by; long lv = iv; double dv = iv; char c1 = 'A'; int ci = c1;
Console.WriteLine($"Implicit: {iv} {lv} {dv} {ci}");
double d2 = 9.8; int di = (int)d2; decimal m2 = 45.7m; int mi = (int)m2; long l2 = 50000; int li = (int)l2; int n2 = 66; char c2 = (char)n2;
Console.WriteLine($"Explicit: {di} {mi} {li} {c2}");

Vehicle u1 = new Car(701, "Kia", 1500, "AP39Z1", "Silver", 5, "Diesel", true);
Vehicle u2 = new Bike(702, "R15", 500, "AP39Z2", "Blue", 155, true, 40);
Vehicle u3 = new Truck(703, "Eicher", 3000, "AP39Z3", "White", 5, 6, 5000);
Console.WriteLine($"Poly(2d): {u1.CalculateRental(2)}, {u2.CalculateRental(2)}, {u3.CalculateRental(2)}");
if (u1 is Car cObj) Console.WriteLine($"Car fuel: {cObj.FuelType}");
if (u2 is Bike bObj) Console.WriteLine($"Bike mileage: {bObj.Mileage}");
if (u3 is Truck tObj) Console.WriteLine($"Truck cap: {tObj.LoadingCapacity}T");
if (u1 is Truck bad) Console.WriteLine(bad.LoadingCapacity); else Console.WriteLine("u1 is not Truck");
Console.WriteLine($"Computed: {u1.TotalRentalAmount}, GST: {u1.GSTAmount}");

Console.WriteLine("Press any key for menu...");
Console.ReadKey();

int ch;
do
{
    Console.Clear();
    Console.WriteLine("=== VEHICLE RENTAL MANAGEMENT ===");
    Console.WriteLine("1.Add Vehicle  2.All Vehicles  3.Available  4.Register Customer  5.Search");
    Console.WriteLine("6.Book  7.Return  8.Calc Bill  9.History  10.Stats  11.Exit");
    Console.Write("Choice: ");
    int.TryParse(Console.ReadLine(), out ch);

    switch (ch)
    {
        case 1:
            Console.Write("1.Car 2.Bike 3.Truck: "); int.TryParse(Console.ReadLine(), out int vt);
            Console.Write("ID: "); int.TryParse(Console.ReadLine(), out int id);
            Console.Write("Name: "); string nm = Console.ReadLine() ?? "";
            Console.Write("Price: "); decimal.TryParse(Console.ReadLine(), out decimal p);
            Console.Write("Reg: "); string rg = Console.ReadLine() ?? "";
            Console.Write("Color: "); string cl = Console.ReadLine() ?? "";
            if (vt == 1)
            {
                Console.Write("Seats/Fuel/AC(y/n): ");
                int.TryParse(Console.ReadLine(), out int s);
                string fl = Console.ReadLine() ?? "";
                bool ac = Console.ReadLine() == "y";
                rs.vehicles.Add(new Car(id, nm, p, rg, cl, s, fl, ac));
            }
            else if (vt == 2)
            {
                Console.Write("CC/Helmet(y/n)/Mileage: ");
                int.TryParse(Console.ReadLine(), out int cc);
                bool hm = Console.ReadLine() == "y";
                double.TryParse(Console.ReadLine(), out double ml);
                rs.vehicles.Add(new Bike(id, nm, p, rg, cl, cc, hm, ml));
            }
            else if (vt == 3)
            {
                Console.Write("Cap/Wheels/MaxLoad: ");
                double.TryParse(Console.ReadLine(), out double cp);
                int.TryParse(Console.ReadLine(), out int wh);
                double.TryParse(Console.ReadLine(), out double mx);
                rs.vehicles.Add(new Truck(id, nm, p, rg, cl, cp, wh, mx));
            }
            break;
        case 2: rs.DisplayAllVehicles(); break;
        case 3: rs.DisplayAvailableVehicles(); break;
        case 4:
            Console.Write("Name/Email/Phone/Age/City (enter each): ");
            string cn = Console.ReadLine() ?? "", em = Console.ReadLine() ?? "", ph = Console.ReadLine() ?? "";
            int.TryParse(Console.ReadLine(), out int ag); string ct = Console.ReadLine() ?? "";
            rs.RegisterCustomer(cn, em, ph, ag, ct);
            break;
        case 5:
            Console.Write("1.ID 2.Name 3.MaxPrice: "); int.TryParse(Console.ReadLine(), out int st);
            if (st == 1) { int.TryParse(Console.ReadLine(), out int sid); rs.SearchVehicle(sid); }
            else if (st == 2) rs.SearchVehicle(Console.ReadLine() ?? "");
            else if (st == 3) { decimal.TryParse(Console.ReadLine(), out decimal sp); rs.SearchVehicle(sp); }
            break;
        case 6:
            Console.Write("ID: "); int.TryParse(Console.ReadLine(), out int bid);
            Console.Write("Name: "); string bnm = Console.ReadLine() ?? "";
            Console.Write("Days: "); int.TryParse(Console.ReadLine(), out int dys);
            Console.Write("Extra Insurance (y/n): "); bool ins = Console.ReadLine() == "y";
            Console.Write("Discount %: "); decimal.TryParse(Console.ReadLine(), out decimal dis);
            rs.BookVehicle(bid, bnm, dys, ins, dis);
            break;
        case 7:
            Console.Write("ID: "); int.TryParse(Console.ReadLine(), out int rid);
            rs.ReturnVehicle(rid);
            break;
        case 8:
            Console.Write("Price/Days: ");
            decimal.TryParse(Console.ReadLine(), out decimal bp);
            int.TryParse(Console.ReadLine(), out int bd);
            rs.CalculateRentalBill(bp, bd, out decimal ba, out decimal ga, out decimal fa);
            Console.WriteLine($"Base:Rs.{ba} GST:Rs.{ga} Final:Rs.{fa}");
            break;
        case 9: rs.DisplayBookingHistory(); break;
        case 10: Vehicle.DisplayStatistics(); break;
        case 11: Console.WriteLine("Bye!"); break;
        default: Console.WriteLine("Invalid!"); break;
    }
    if (ch == 11) break;
    Console.WriteLine("Press any key...");
    Console.ReadKey();
} while (ch != 11);