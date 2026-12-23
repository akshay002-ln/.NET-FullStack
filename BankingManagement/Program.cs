List<BankAccount> list = new List<BankAccount>();
int ch;

BankAccount? GetAcc()
{
    Console.Write("Account Number: ");
    long.TryParse(Console.ReadLine(), out long no);
    BankAccount? a = list.Find(x => x.accountNumber == no);
    if (a == null) Console.WriteLine("Account not found!");
    return a;
}

do
{
    Console.Clear();
    BankAccount.DisplayMenu();
    int.TryParse(Console.ReadLine(), out ch);

    switch (ch)
    {
        case 1:
            BankAccount a = new BankAccount();
            a.CreateAccount();
            if (list.Find(x => x.accountNumber == a.accountNumber) != null)
            {
                BankAccount.totalAccounts--;
                BankAccount.totalTransactions--;
                Console.WriteLine("Account number already exists!");
            }
            else list.Add(a);
            break;

        case 2:
            BankAccount? d = GetAcc();
            if (d == null) break;
            Console.Write("How many deposits: ");
            int.TryParse(Console.ReadLine(), out int cnt);
            for (int i = 1; i <= cnt; i++)
            {
                Console.Write($"Amount {i}: ");
                decimal.TryParse(Console.ReadLine(), out decimal amt);
                if (amt <= 0 && cnt > 1) { Console.WriteLine("Skipped invalid amount"); continue; }
                d.Deposit(amt);
            }
            break;

        case 3:
            BankAccount? w = GetAcc();
            if (w == null || !w.CheckPin()) break;
            Console.Write("Withdraw amount: ");
            decimal.TryParse(Console.ReadLine(), out decimal wa);
            w.Withdraw(wa);
            break;

        case 4:
            BankAccount? b = GetAcc();
            if (b != null) Console.WriteLine($"Balance: Rs.{b.CheckBalance()} | {b.GetCustomerCategory()}");
            break;

        case 5:
            BankAccount? info = GetAcc();
            if (info != null) info.DisplayAccountDetails();
            break;

        case 6:
            BankAccount? h = GetAcc();
            if (h != null) h.DisplayTransactions();
            break;

        case 7:
            BankAccount? it = GetAcc();
            if (it == null) break;
            it.CalculateInterest();
            Console.Write("Loan Amount: ");
            decimal.TryParse(Console.ReadLine(), out decimal p);
            Console.Write("Rate %: ");
            decimal.TryParse(Console.ReadLine(), out decimal r);
            Console.Write("Years: ");
            int.TryParse(Console.ReadLine(), out int t);
            if (p > 0 && t > 0)
            {
                BankAccount.CalculateLoanDetails(p, r, t, out decimal si, out decimal tot, out decimal emi);
                Console.WriteLine($"Interest: Rs.{si:0.00}, Total: Rs.{tot:0.00}, EMI: Rs.{emi:0.00}");
            }
            break;

        case 8:
            Console.Write("Sender ");
            BankAccount? s = GetAcc();
            if (s == null || !s.CheckPin()) break;
            Console.Write("Receiver ");
            BankAccount? rec = GetAcc();
            if (rec == null) break;
            Console.Write("Transfer amount: ");
            decimal.TryParse(Console.ReadLine(), out decimal ta);
            s.TransferAmount(rec, ta);
            break;

        case 9:
            BankAccount.DisplayBankStatistics();
            break;

        case 10:
            Console.WriteLine("Thank you!");
            break;

        default:
            Console.WriteLine("Invalid option!");
            break;
    }

    if (ch == 10) break;
    Console.WriteLine("\nPress any key...");
    Console.ReadKey();
} while (ch != 10);