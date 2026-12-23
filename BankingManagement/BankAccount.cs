class BankAccount
{
    public long accountNumber;
    public string accountHolderName = "";
    public decimal balance;
    public string accountType = "";
    public int age;
    public char gender;
    public bool isActive;
    public int pin;
    List<string> history = new List<string>();

    public static string bankName = "ABC Bank";
    public static int totalAccounts = 0;
    public static int totalTransactions = 0;

    public const decimal MINIMUM_BALANCE = 500;
    public const decimal MAXIMUM_WITHDRAWAL = 25000;
    public readonly DateTime accountCreatedDate = DateTime.Now;

    public void CreateAccount()
    {
        Console.Write("Account Number (10 digits): ");
        long.TryParse(Console.ReadLine(), out accountNumber);
        while (!ValidateAccountNumber(accountNumber))
        {
            Console.Write("Enter valid 10-digit number: ");
            long.TryParse(Console.ReadLine(), out accountNumber);
        }

        Console.Write("Account Holder Name: ");
        accountHolderName = Console.ReadLine() ?? "";

        Console.Write("Age: ");
        int.TryParse(Console.ReadLine(), out age);

        Console.Write("Gender (M/F/O): ");
        int g = Console.Read();
        Console.ReadLine();
        gender = char.ToUpper((char)g);
        Console.WriteLine($"Char: {gender}, Int value: {g}");

        Console.Write("Type (1.Savings 2.Current 3.Salary): ");
        int.TryParse(Console.ReadLine(), out int ch);
        switch (ch)
        {
            case 1: accountType = "Savings"; break;
            case 2: accountType = "Current"; break;
            case 3: accountType = "Salary"; break;
            default: accountType = "Savings"; break;
        }

        Console.Write("Initial Balance (min 500): ");
        decimal.TryParse(Console.ReadLine(), out balance);
        if (balance < MINIMUM_BALANCE) balance = MINIMUM_BALANCE;

        Console.Write("Set 4-digit PIN: ");
        int.TryParse(Console.ReadLine(), out pin);

        isActive = true;
        totalAccounts++;
        AddHistory("Deposit", balance);
        Console.WriteLine("Account created!");
    }

    public bool CheckPin()
    {
        if (!isActive)
        {
            Console.WriteLine("Account is inactive!");
            return false;
        }

        bool ok = false;
        int tries = 0;
        while (tries < 3)
        {
            Console.Write("Enter PIN: ");
            int.TryParse(Console.ReadLine(), out int p);
            if (p == pin) { ok = true; break; }
            tries++;
            Console.WriteLine($"Wrong PIN ({3 - tries} left)");
        }
        if (!ok)
        {
            isActive = false;
            Console.WriteLine("Account Temporarily Locked");
        }
        return ok;
    }

    void AddHistory(string type, decimal amt)
    {
        totalTransactions++;
        history.Add($"{totalTransactions} | {type} | Rs.{amt} | {DateTime.Now} | Bal: Rs.{balance}");
    }

    public void Deposit(decimal amt)
    {
        if (!isActive) { Console.WriteLine("Account is inactive!"); return; }
        if (amt > 0)
        {
            decimal prev = balance;
            UpdateBalance(ref balance, amt);
            AddHistory("Deposit", amt);
            Console.WriteLine($"Deposit Rs.{amt} | Prev: Rs.{prev} | New: Rs.{balance}");
        }
        else Console.WriteLine("Amount must be greater than 0");
    }

    public void Withdraw(decimal amt)
    {
        if (isActive)
        {
            if (amt > 0)
            {
                if (amt <= MAXIMUM_WITHDRAWAL)
                {
                    if (amt <= balance)
                    {
                        if (balance - amt >= MINIMUM_BALANCE)
                        {
                            decimal prev = balance;
                            balance -= amt;
                            AddHistory("Withdrawal", amt);
                            Console.WriteLine($"Withdraw Rs.{amt} | Prev: Rs.{prev} | New: Rs.{balance}");
                        }
                        else Console.WriteLine("Keep minimum balance Rs.500");
                    }
                    else Console.WriteLine("Insufficient balance");
                }
                else Console.WriteLine("Exceeds Rs.25000 limit");
            }
            else Console.WriteLine("Amount must be greater than 0");
        }
        else Console.WriteLine("Account is inactive!");
    }

    public decimal CheckBalance()
    {
        if (!isActive) Console.WriteLine("Account is inactive!");
        return balance;
    }

    public string GetCustomerCategory()
    {
        if (balance >= 100000) return "Platinum";
        else if (balance >= 50000) return "Gold";
        else if (balance >= 10000) return "Silver";
        else return "Regular";
    }

    public void CalculateInterest()
    {
        decimal rate = accountType switch
        {
            "Savings" => 4m,
            "Current" => 0m,
            "Salary" => 3.5m,
            _ => 0m
        };
        decimal interest = CalculateAnnualInterest(balance, rate);
        Console.WriteLine($"Balance: Rs.{balance}, Rate: {rate}%, Interest: Rs.{interest:0.00}");
        Console.WriteLine($"Original Balance: Rs.{balance}");

        decimal proj = balance;
        for (int i = 1; i <= 5; i++)
        {
            proj += (proj * rate) / 100;
            Console.WriteLine($"Year {i}: Rs.{proj:0.00}");
        }
    }

    public void TransferAmount(BankAccount receiver, decimal amt)
    {
        if (!isActive || !receiver.isActive || accountNumber == receiver.accountNumber || amt <= 0 || balance - amt < MINIMUM_BALANCE)
        {
            Console.WriteLine("Transfer failed!");
            return;
        }
        balance -= amt;
        receiver.balance += amt;
        AddHistory("Transfer", amt);
        receiver.AddHistory("Transfer", amt);
        Console.WriteLine($"Transferred Rs.{amt} to {receiver.accountHolderName}");
    }

    public void DisplayAccountDetails()
    {
        Console.WriteLine("-------- BANK ACCOUNT DETAILS --------");
        Console.WriteLine($"Bank: {bankName} | AccNo: {accountNumber} | Name: {accountHolderName}");
        Console.WriteLine($"Type: {accountType} | Age: {age} | Gender: {gender}");
        Console.WriteLine($"Balance: Rs.{balance} | Category: {GetCustomerCategory()}");
        Console.WriteLine($"Status: {(isActive ? "Active" : "Inactive")} | Created: {accountCreatedDate:d}");
    }

    public void DisplayTransactions()
    {
        Console.WriteLine("-------- TRANSACTION HISTORY --------");
        foreach (string t in history) Console.WriteLine(t);
    }

    public static void DisplayBankName() => Console.WriteLine($"Bank Name: {bankName}");

    public static void DisplayBankStatistics()
    {
        DisplayBankName();
        Console.WriteLine($"Total Accounts: {totalAccounts}, Total Transactions: {totalTransactions}");
    }

    public static bool ValidateAccountNumber(long n) => n >= 1000000000 && n <= 9999999999;

    public static void DisplayMenu()
    {
        Console.WriteLine("==== BANKING MANAGEMENT SYSTEM ====");
        Console.WriteLine("1. Create Bank Account");
        Console.WriteLine("2. Deposit Amount");
        Console.WriteLine("3. Withdraw Amount");
        Console.WriteLine("4. Check Balance");
        Console.WriteLine("5. Display Account Details");
        Console.WriteLine("6. Display Transaction History");
        Console.WriteLine("7. Calculate Interest");
        Console.WriteLine("8. Transfer Amount");
        Console.WriteLine("9. Display Bank Statistics");
        Console.WriteLine("10. Exit");
        Console.Write("Enter choice: ");
    }

    public static decimal CalculateAnnualInterest(decimal bal, decimal rate)
    {
        decimal si = (bal * rate) / 100;
        bal += si;
        return si;
    }

    public static void UpdateBalance(ref decimal bal, decimal amt) => bal += amt;

    public static void CalculateLoanDetails(decimal p, decimal r, int t, out decimal si, out decimal total, out decimal emi)
    {
        si = (p * r * t) / 100;
        total = p + si;
        emi = total / (t * 12);
    }
}