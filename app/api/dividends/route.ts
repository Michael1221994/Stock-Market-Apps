import { NextResponse } from 'next/server'

// Comprehensive mock dividend data
const MOCK_DIVIDENDS = [
  // Apple (AAPL) - 5 dividends
  { id: '1', ticker: 'AAPL', cash_amount: 0.25, currency: 'USD', pay_date: '2024-11-14', ex_dividend_date: '2024-11-08', declaration_date: '2024-10-31', dividend_type: 'CD', frequency: 4, record_date: '2024-11-11' },
  { id: '2', ticker: 'AAPL', cash_amount: 0.25, currency: 'USD', pay_date: '2024-08-15', ex_dividend_date: '2024-08-09', declaration_date: '2024-07-31', dividend_type: 'CD', frequency: 4, record_date: '2024-08-12' },
  { id: '3', ticker: 'AAPL', cash_amount: 0.25, currency: 'USD', pay_date: '2024-05-16', ex_dividend_date: '2024-05-10', declaration_date: '2024-04-30', dividend_type: 'CD', frequency: 4, record_date: '2024-05-13' },
  { id: '4', ticker: 'AAPL', cash_amount: 0.25, currency: 'USD', pay_date: '2024-02-15', ex_dividend_date: '2024-02-09', declaration_date: '2024-01-31', dividend_type: 'CD', frequency: 4, record_date: '2024-02-12' },
  { id: '5', ticker: 'AAPL', cash_amount: 0.25, currency: 'USD', pay_date: '2023-11-16', ex_dividend_date: '2023-11-10', declaration_date: '2023-10-31', dividend_type: 'CD', frequency: 4, record_date: '2023-11-13' },

  // Microsoft (MSFT) - 5 dividends
  { id: '6', ticker: 'MSFT', cash_amount: 0.68, currency: 'USD', pay_date: '2024-12-12', ex_dividend_date: '2024-12-06', declaration_date: '2024-11-21', dividend_type: 'CD', frequency: 4, record_date: '2024-12-09' },
  { id: '7', ticker: 'MSFT', cash_amount: 0.68, currency: 'USD', pay_date: '2024-09-12', ex_dividend_date: '2024-09-06', declaration_date: '2024-08-21', dividend_type: 'CD', frequency: 4, record_date: '2024-09-09' },
  { id: '8', ticker: 'MSFT', cash_amount: 0.68, currency: 'USD', pay_date: '2024-06-13', ex_dividend_date: '2024-06-07', declaration_date: '2024-05-21', dividend_type: 'CD', frequency: 4, record_date: '2024-06-10' },
  { id: '9', ticker: 'MSFT', cash_amount: 0.68, currency: 'USD', pay_date: '2024-03-14', ex_dividend_date: '2024-03-08', declaration_date: '2024-02-21', dividend_type: 'CD', frequency: 4, record_date: '2024-03-11' },
  { id: '10', ticker: 'MSFT', cash_amount: 0.65, currency: 'USD', pay_date: '2023-12-14', ex_dividend_date: '2023-12-08', declaration_date: '2023-11-21', dividend_type: 'CD', frequency: 4, record_date: '2023-12-11' },

  // Johnson & Johnson (JNJ) - 5 dividends
  { id: '11', ticker: 'JNJ', cash_amount: 1.14, currency: 'USD', pay_date: '2024-12-10', ex_dividend_date: '2024-11-20', declaration_date: '2024-11-01', dividend_type: 'CD', frequency: 4, record_date: '2024-11-27' },
  { id: '12', ticker: 'JNJ', cash_amount: 1.11, currency: 'USD', pay_date: '2024-09-10', ex_dividend_date: '2024-08-21', declaration_date: '2024-08-02', dividend_type: 'CD', frequency: 4, record_date: '2024-08-28' },
  { id: '13', ticker: 'JNJ', cash_amount: 1.11, currency: 'USD', pay_date: '2024-06-10', ex_dividend_date: '2024-05-22', declaration_date: '2024-05-03', dividend_type: 'CD', frequency: 4, record_date: '2024-05-29' },
  { id: '14', ticker: 'JNJ', cash_amount: 1.11, currency: 'USD', pay_date: '2024-03-11', ex_dividend_date: '2024-02-21', declaration_date: '2024-02-02', dividend_type: 'CD', frequency: 4, record_date: '2024-02-28' },
  { id: '15', ticker: 'JNJ', cash_amount: 1.09, currency: 'USD', pay_date: '2023-12-11', ex_dividend_date: '2023-11-21', declaration_date: '2023-11-02', dividend_type: 'CD', frequency: 4, record_date: '2023-11-29' },

  // Coca-Cola (KO) - 5 dividends
  { id: '16', ticker: 'KO', cash_amount: 0.46, currency: 'USD', pay_date: '2024-12-13', ex_dividend_date: '2024-11-29', declaration_date: '2024-11-08', dividend_type: 'CD', frequency: 4, record_date: '2024-12-06' },
  { id: '17', ticker: 'KO', cash_amount: 0.46, currency: 'USD', pay_date: '2024-09-13', ex_dividend_date: '2024-08-30', declaration_date: '2024-08-09', dividend_type: 'CD', frequency: 4, record_date: '2024-09-06' },
  { id: '18', ticker: 'KO', cash_amount: 0.46, currency: 'USD', pay_date: '2024-06-14', ex_dividend_date: '2024-05-31', declaration_date: '2024-05-10', dividend_type: 'CD', frequency: 4, record_date: '2024-06-07' },
  { id: '19', ticker: 'KO', cash_amount: 0.46, currency: 'USD', pay_date: '2024-03-15', ex_dividend_date: '2024-02-29', declaration_date: '2024-02-09', dividend_type: 'CD', frequency: 4, record_date: '2024-03-08' },
  { id: '20', ticker: 'KO', cash_amount: 0.44, currency: 'USD', pay_date: '2023-12-15', ex_dividend_date: '2023-11-30', declaration_date: '2023-11-09', dividend_type: 'CD', frequency: 4, record_date: '2023-12-08' },

  // Procter & Gamble (PG) - 5 dividends
  { id: '21', ticker: 'PG', cash_amount: 0.87, currency: 'USD', pay_date: '2024-11-15', ex_dividend_date: '2024-10-18', declaration_date: '2024-10-01', dividend_type: 'CD', frequency: 4, record_date: '2024-11-08' },
  { id: '22', ticker: 'PG', cash_amount: 0.87, currency: 'USD', pay_date: '2024-08-16', ex_dividend_date: '2024-07-19', declaration_date: '2024-07-02', dividend_type: 'CD', frequency: 4, record_date: '2024-08-09' },
  { id: '23', ticker: 'PG', cash_amount: 0.87, currency: 'USD', pay_date: '2024-05-17', ex_dividend_date: '2024-04-19', declaration_date: '2024-04-02', dividend_type: 'CD', frequency: 4, record_date: '2024-05-10' },
  { id: '24', ticker: 'PG', cash_amount: 0.87, currency: 'USD', pay_date: '2024-02-16', ex_dividend_date: '2024-01-19', declaration_date: '2024-01-02', dividend_type: 'CD', frequency: 4, record_date: '2024-02-09' },
  { id: '25', ticker: 'PG', cash_amount: 0.84, currency: 'USD', pay_date: '2023-11-17', ex_dividend_date: '2023-10-20', declaration_date: '2023-10-03', dividend_type: 'CD', frequency: 4, record_date: '2023-11-10' },

  // Verizon (VZ) - 5 dividends
  { id: '26', ticker: 'VZ', cash_amount: 0.67, currency: 'USD', pay_date: '2024-12-02', ex_dividend_date: '2024-11-08', declaration_date: '2024-10-24', dividend_type: 'CD', frequency: 4, record_date: '2024-11-15' },
  { id: '27', ticker: 'VZ', cash_amount: 0.67, currency: 'USD', pay_date: '2024-09-03', ex_dividend_date: '2024-08-09', declaration_date: '2024-07-25', dividend_type: 'CD', frequency: 4, record_date: '2024-08-16' },
  { id: '28', ticker: 'VZ', cash_amount: 0.67, currency: 'USD', pay_date: '2024-06-03', ex_dividend_date: '2024-05-10', declaration_date: '2024-04-25', dividend_type: 'CD', frequency: 4, record_date: '2024-05-17' },
  { id: '29', ticker: 'VZ', cash_amount: 0.67, currency: 'USD', pay_date: '2024-03-04', ex_dividend_date: '2024-02-09', declaration_date: '2024-01-25', dividend_type: 'CD', frequency: 4, record_date: '2024-02-16' },
  { id: '30', ticker: 'VZ', cash_amount: 0.66, currency: 'USD', pay_date: '2023-12-04', ex_dividend_date: '2023-11-10', declaration_date: '2023-10-26', dividend_type: 'CD', frequency: 4, record_date: '2023-11-17' },

  // Disney (DIS) - 4 dividends
  { id: '31', ticker: 'DIS', cash_amount: 0.45, currency: 'USD', pay_date: '2024-10-10', ex_dividend_date: '2024-09-12', declaration_date: '2024-08-22', dividend_type: 'CD', frequency: 2, record_date: '2024-09-27' },
  { id: '32', ticker: 'DIS', cash_amount: 0.45, currency: 'USD', pay_date: '2024-04-11', ex_dividend_date: '2024-03-14', declaration_date: '2024-02-22', dividend_type: 'CD', frequency: 2, record_date: '2024-03-29' },
  { id: '33', ticker: 'DIS', cash_amount: 0.44, currency: 'USD', pay_date: '2023-10-12', ex_dividend_date: '2023-09-14', declaration_date: '2023-08-24', dividend_type: 'CD', frequency: 2, record_date: '2023-09-29' },
  { id: '34', ticker: 'DIS', cash_amount: 0.44, currency: 'USD', pay_date: '2023-04-13', ex_dividend_date: '2023-03-16', declaration_date: '2023-02-23', dividend_type: 'CD', frequency: 2, record_date: '2023-03-31' },

  // Nvidia (NVDA) - 4 dividends
  { id: '35', ticker: 'NVDA', cash_amount: 0.04, currency: 'USD', pay_date: '2024-12-20', ex_dividend_date: '2024-12-06', declaration_date: '2024-11-21', dividend_type: 'CD', frequency: 4, record_date: '2024-12-13' },
  { id: '36', ticker: 'NVDA', cash_amount: 0.04, currency: 'USD', pay_date: '2024-09-20', ex_dividend_date: '2024-09-06', declaration_date: '2024-08-22', dividend_type: 'CD', frequency: 4, record_date: '2024-09-13' },
  { id: '37', ticker: 'NVDA', cash_amount: 0.04, currency: 'USD', pay_date: '2024-06-21', ex_dividend_date: '2024-06-07', declaration_date: '2024-05-23', dividend_type: 'CD', frequency: 4, record_date: '2024-06-14' },
  { id: '38', ticker: 'NVDA', cash_amount: 0.04, currency: 'USD', pay_date: '2024-03-22', ex_dividend_date: '2024-03-08', declaration_date: '2024-02-22', dividend_type: 'CD', frequency: 4, record_date: '2024-03-15' },

  // Home Depot (HD) - 5 dividends
  { id: '39', ticker: 'HD', cash_amount: 2.20, currency: 'USD', pay_date: '2024-11-21', ex_dividend_date: '2024-11-07', declaration_date: '2024-10-24', dividend_type: 'CD', frequency: 4, record_date: '2024-11-14' },
  { id: '40', ticker: 'HD', cash_amount: 2.20, currency: 'USD', pay_date: '2024-08-22', ex_dividend_date: '2024-08-08', declaration_date: '2024-07-25', dividend_type: 'CD', frequency: 4, record_date: '2024-08-15' },
  { id: '41', ticker: 'HD', cash_amount: 2.20, currency: 'USD', pay_date: '2024-05-23', ex_dividend_date: '2024-05-09', declaration_date: '2024-04-25', dividend_type: 'CD', frequency: 4, record_date: '2024-05-16' },
  { id: '42', ticker: 'HD', cash_amount: 2.20, currency: 'USD', pay_date: '2024-02-22', ex_dividend_date: '2024-02-08', declaration_date: '2024-01-25', dividend_type: 'CD', frequency: 4, record_date: '2024-02-15' },
  { id: '43', ticker: 'HD', cash_amount: 2.14, currency: 'USD', pay_date: '2023-11-23', ex_dividend_date: '2023-11-09', declaration_date: '2023-10-26', dividend_type: 'CD', frequency: 4, record_date: '2023-11-16' },

  // Walmart (WMT) - 5 dividends
  { id: '44', ticker: 'WMT', cash_amount: 0.57, currency: 'USD', pay_date: '2024-12-03', ex_dividend_date: '2024-11-08', declaration_date: '2024-10-17', dividend_type: 'CD', frequency: 4, record_date: '2024-11-22' },
  { id: '45', ticker: 'WMT', cash_amount: 0.57, currency: 'USD', pay_date: '2024-09-03', ex_dividend_date: '2024-08-09', declaration_date: '2024-07-18', dividend_type: 'CD', frequency: 4, record_date: '2024-08-23' },
  { id: '46', ticker: 'WMT', cash_amount: 0.57, currency: 'USD', pay_date: '2024-06-04', ex_dividend_date: '2024-05-10', declaration_date: '2024-04-18', dividend_type: 'CD', frequency: 4, record_date: '2024-05-24' },
  { id: '47', ticker: 'WMT', cash_amount: 0.57, currency: 'USD', pay_date: '2024-03-05', ex_dividend_date: '2024-02-09', declaration_date: '2024-01-18', dividend_type: 'CD', frequency: 4, record_date: '2024-02-23' },
  { id: '48', ticker: 'WMT', cash_amount: 0.56, currency: 'USD', pay_date: '2023-12-05', ex_dividend_date: '2023-11-10', declaration_date: '2023-10-19', dividend_type: 'CD', frequency: 4, record_date: '2023-11-24' },

  // JPMorgan Chase (JPM) - 5 dividends
  { id: '49', ticker: 'JPM', cash_amount: 1.25, currency: 'USD', pay_date: '2024-10-31', ex_dividend_date: '2024-10-07', declaration_date: '2024-09-19', dividend_type: 'CD', frequency: 4, record_date: '2024-10-18' },
  { id: '50', ticker: 'JPM', cash_amount: 1.25, currency: 'USD', pay_date: '2024-07-31', ex_dividend_date: '2024-07-08', declaration_date: '2024-06-20', dividend_type: 'CD', frequency: 4, record_date: '2024-07-19' },
  { id: '51', ticker: 'JPM', cash_amount: 1.25, currency: 'USD', pay_date: '2024-04-30', ex_dividend_date: '2024-04-08', declaration_date: '2024-03-21', dividend_type: 'CD', frequency: 4, record_date: '2024-04-19' },
  { id: '52', ticker: 'JPM', cash_amount: 1.25, currency: 'USD', pay_date: '2024-01-31', ex_dividend_date: '2024-01-08', declaration_date: '2023-12-21', dividend_type: 'CD', frequency: 4, record_date: '2024-01-19' },
  { id: '53', ticker: 'JPM', cash_amount: 1.15, currency: 'USD', pay_date: '2023-10-31', ex_dividend_date: '2023-10-09', declaration_date: '2023-09-21', dividend_type: 'CD', frequency: 4, record_date: '2023-10-20' },

  // Bank of America (BAC) - 4 dividends
  { id: '54', ticker: 'BAC', cash_amount: 0.24, currency: 'USD', pay_date: '2024-12-27', ex_dividend_date: '2024-12-06', declaration_date: '2024-11-21', dividend_type: 'CD', frequency: 4, record_date: '2024-12-13' },
  { id: '55', ticker: 'BAC', cash_amount: 0.24, currency: 'USD', pay_date: '2024-09-27', ex_dividend_date: '2024-09-06', declaration_date: '2024-08-22', dividend_type: 'CD', frequency: 4, record_date: '2024-09-13' },
  { id: '56', ticker: 'BAC', cash_amount: 0.24, currency: 'USD', pay_date: '2024-06-28', ex_dividend_date: '2024-06-07', declaration_date: '2024-05-23', dividend_type: 'CD', frequency: 4, record_date: '2024-06-14' },
  { id: '57', ticker: 'BAC', cash_amount: 0.24, currency: 'USD', pay_date: '2024-03-29', ex_dividend_date: '2024-03-08', declaration_date: '2024-02-22', dividend_type: 'CD', frequency: 4, record_date: '2024-03-15' },

  // Wells Fargo (WFC) - 4 dividends
  { id: '58', ticker: 'WFC', cash_amount: 0.30, currency: 'USD', pay_date: '2024-12-06', ex_dividend_date: '2024-11-15', declaration_date: '2024-11-01', dividend_type: 'CD', frequency: 4, record_date: '2024-11-22' },
  { id: '59', ticker: 'WFC', cash_amount: 0.30, currency: 'USD', pay_date: '2024-09-06', ex_dividend_date: '2024-08-16', declaration_date: '2024-08-02', dividend_type: 'CD', frequency: 4, record_date: '2024-08-23' },
  { id: '60', ticker: 'WFC', cash_amount: 0.30, currency: 'USD', pay_date: '2024-06-07', ex_dividend_date: '2024-05-17', declaration_date: '2024-05-03', dividend_type: 'CD', frequency: 4, record_date: '2024-05-24' },
  { id: '61', ticker: 'WFC', cash_amount: 0.30, currency: 'USD', pay_date: '2024-03-08', ex_dividend_date: '2024-02-16', declaration_date: '2024-02-02', dividend_type: 'CD', frequency: 4, record_date: '2024-02-23' },
]

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      data: MOCK_DIVIDENDS,
      total: MOCK_DIVIDENDS.length,
      timestamp: new Date().toISOString(),
      status: 'OK',
      request_id: Math.random().toString(36).substring(7)
    })
  } catch (error) {
    console.error('Failed to fetch dividends:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch dividend data',
      },
      { status: 500 }
    )
  }
}
