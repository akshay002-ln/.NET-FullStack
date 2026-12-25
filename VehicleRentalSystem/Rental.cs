class Rental
{
    public int BookingId { get; set; }
    public string CustomerName { get; set; } = "";
    public string VehicleName { get; set; } = "";
    public int RentalDays { get; set; }
    public decimal BaseAmt { get; set; }
    public decimal Extra { get; set; }
    public decimal Subtotal { get; set; }
    public decimal DiscPct { get; set; }
    public decimal DiscAmt { get; set; }
    public decimal Taxable { get; set; }
    public decimal Gst { get; set; }
    public decimal Final { get; set; }

    public void DisplayInvoice() =>
        Console.WriteLine($"--- INVOICE #{BookingId} ---\n{CustomerName} | {VehicleName} ({RentalDays}d)\nBase:Rs.{BaseAmt:0.##} Extra:Rs.{Extra:0.##} Sub:Rs.{Subtotal:0.##} Disc({DiscPct}%):Rs.{DiscAmt:0.##} Tax:Rs.{Taxable:0.##} GST:Rs.{Gst:0.##}\nFinal:Rs.{Final:0.##} - Booked!");
}