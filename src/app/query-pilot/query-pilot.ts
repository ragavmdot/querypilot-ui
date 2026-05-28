import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface QueryResult {
  columns: string[];
  rows: Record<string, any>[];
}

@Component({
  selector: 'app-query-pilot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './query-pilot.html',
  styleUrl: './query-pilot.css'
})
export class QueryPilotComponent {
  userPrompt = '';
  generatedSql = '';
  explanation = '';
  chartSuggestion = '';

  isGenerating = false;
  isRunning = false;

  result: QueryResult | null = null;

  generateSql(): void {
    if (!this.userPrompt.trim()) return;

    this.isGenerating = true;
    this.result = null;

    setTimeout(() => {
      this.generatedSql = `
SELECT TOP 5
    c.CustomerName,
    SUM(o.TotalAmount) AS TotalSales
FROM Customers c
INNER JOIN Orders o ON c.CustomerId = o.CustomerId
GROUP BY c.CustomerName
ORDER BY TotalSales DESC;
      `.trim();

      this.explanation =
        'This query finds the top 5 customers by total order amount.';

      this.chartSuggestion = 'Bar Chart: CustomerName vs TotalSales';
      this.isGenerating = false;
    }, 800);
  }

  runQuery(): void {
    if (!this.generatedSql.trim()) return;

    this.isRunning = true;

    setTimeout(() => {
      this.result = {
        columns: ['CustomerName', 'TotalSales'],
        rows: [
          { CustomerName: 'Acme Corp', TotalSales: 15420 },
          { CustomerName: 'Northwind Traders', TotalSales: 13250 },
          { CustomerName: 'Blue Ocean LLC', TotalSales: 11890 }
        ]
      };

      this.isRunning = false;
    }, 800);
  }

  clear(): void {
    this.userPrompt = '';
    this.generatedSql = '';
    this.explanation = '';
    this.chartSuggestion = '';
    this.result = null;
  }
}