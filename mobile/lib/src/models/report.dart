class Report {
  final double totalIncome;
  final double totalExpense;
  final double balance;

  Report({
    required this.totalIncome,
    required this.totalExpense,
    required this.balance,
  });

  factory Report.fromJson(Map<String, dynamic> json) {
    return Report(
      totalIncome: json['total_income'].toDouble(),
      totalExpense: json['total_expense'].toDouble(),
      balance: json['balance'].toDouble(),
    );
  }
}