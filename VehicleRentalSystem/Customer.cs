class Customer
{
    private int pin;
    public string CustomerName { get; set; } = "";
    public string CustomerEmail { get; set; } = "";
    public string PhoneNumber { get; set; } = "";
    public int Age { get; set; }
    public string City { get; set; } = "";

    public int CustomerPin
    {
        set { if (value >= 1000 && value <= 9999) pin = value; else Console.WriteLine("PIN must be 4 digits"); }
    }
}