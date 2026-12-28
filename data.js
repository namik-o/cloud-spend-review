window.DATA = {
 "month": "2026-11-01",
 "as_of": "2026-12-26",
 "trend": {
  "actual": [
   {
    "month": "2025-07-01",
    "value": 1520719.15,
    "one_off": 0.0
   },
   {
    "month": "2025-08-01",
    "value": 1547136.63,
    "one_off": 0.0
   },
   {
    "month": "2025-09-01",
    "value": 1556450.05,
    "one_off": 0.0
   },
   {
    "month": "2025-10-01",
    "value": 1656794.26,
    "one_off": 0.0
   },
   {
    "month": "2025-11-01",
    "value": 1675704.43,
    "one_off": 0.0
   },
   {
    "month": "2025-12-01",
    "value": 1805321.21,
    "one_off": 0.0
   },
   {
    "month": "2026-01-01",
    "value": 1845240.71,
    "one_off": 0.0
   },
   {
    "month": "2026-02-01",
    "value": 1715172.24,
    "one_off": 0.0
   },
   {
    "month": "2026-03-01",
    "value": 2173299.28,
    "one_off": 222015.46
   },
   {
    "month": "2026-04-01",
    "value": 1949187.32,
    "one_off": 0.0
   },
   {
    "month": "2026-05-01",
    "value": 2055099.47,
    "one_off": 0.0
   },
   {
    "month": "2026-06-01",
    "value": 2061622.61,
    "one_off": 0.0
   },
   {
    "month": "2026-07-01",
    "value": 2199688.21,
    "one_off": 0.0
   },
   {
    "month": "2026-08-01",
    "value": 2241267.22,
    "one_off": 0.0
   },
   {
    "month": "2026-09-01",
    "value": 2427429.73,
    "one_off": 180089.77
   },
   {
    "month": "2026-10-01",
    "value": 2381727.34,
    "one_off": 0.0
   },
   {
    "month": "2026-11-01",
    "value": 2368403.45,
    "one_off": 0.0
   }
  ],
  "forecast": [
   {
    "month": "2026-12-01",
    "value": 2544431,
    "low": 2499691,
    "high": 2589971
   },
   {
    "month": "2027-01-01",
    "value": 2622110,
    "low": 2576004,
    "high": 2669040
   },
   {
    "month": "2027-02-01",
    "value": 2440661,
    "low": 2397746,
    "high": 2484343
   },
   {
    "month": "2027-03-01",
    "value": 2784654,
    "low": 2735691,
    "high": 2834494
   },
   {
    "month": "2027-04-01",
    "value": 2777097,
    "low": 2728267,
    "high": 2826801
   },
   {
    "month": "2027-05-01",
    "value": 2957275,
    "low": 2905276,
    "high": 3010204
   }
  ],
  "growth_pct": 3.1,
  "test_error_pct": 1.2
 },
 "bridge": {
  "start": 1675704.43,
  "end": 2368403.4499999997,
  "usage": 633897.0724055899,
  "price": 56201.74759441011,
  "unused": 2600.199999999997,
  "unused_before": 54854.91,
  "unused_now": 57455.11
 },
 "savings": [
  {
   "title": "Reserve the database servers we always use",
   "usd": 789050,
   "owner": "Database team",
   "confidence": "High",
   "next": "Confirm no migration is planned, then buy reserved instances",
   "how": "80% of the quietest day's full-price RDS hours (Sep\u2013Nov), at the discount we already get."
  },
  {
   "title": "Commit to the base level of EC2 servers",
   "usd": 696783,
   "owner": "Platform team",
   "confidence": "High",
   "next": "Buy a Savings Plan in steps, starting with half",
   "how": "80% of the quietest day's full-price EC2 hours (Sep\u2013Nov), at the discount we already get."
  },
  {
   "title": "Use the Google commitment we already pay for",
   "usd": 594851,
   "owner": "Data team",
   "confidence": "Investigate",
   "next": "Find out why it stopped matching our servers in November 2025",
   "how": "The unused part of commitment 5 in November, times 12. It runs until June 2028."
  },
  {
   "title": "Cut software seats nobody uses",
   "usd": 474606,
   "owner": "Procurement",
   "confidence": "Medium",
   "next": "Reduce seats at each renewal",
   "how": "Paid seats minus active seats, times price. Only possible when each contract renews."
  },
  {
   "title": "Shut down an unused reporting database",
   "usd": 233600,
   "owner": "Data team",
   "confidence": "High",
   "next": "Check legal needs, take a backup, switch it off",
   "how": "No connections since 13 October 2025, at $640 a day."
  }
 ],
 "claims": [
  {
   "month": "2025-11-01",
   "provider": "AWS",
   "usage_usd": 1217483.25,
   "invoiced_usd": 2435105.94,
   "difference_usd": 1217622.69,
   "result": "duplicate invoice"
  },
  {
   "month": "2026-02-01",
   "provider": "GCP",
   "usage_usd": 289138.43,
   "invoiced_usd": 315112.86,
   "difference_usd": 25974.43,
   "result": "overbilled"
  },
  {
   "month": "2026-06-01",
   "provider": "Cloudflare",
   "usage_usd": 217307.83,
   "invoiced_usd": 0.0,
   "difference_usd": -217307.83,
   "result": "missing invoice"
  }
 ],
 "duplicate": 1217552.97,
 "renewals": [
  {
   "vendor": "Notion",
   "owner_team": "people",
   "annual_value_usd": 70560.0,
   "end_date": "2027-01-31",
   "cancel_by_date": "2026-12-02",
   "days_left_to_cancel": -24.0,
   "auto_renew": "t",
   "next_step": "Notice date missed: talk to the vendor now"
  },
  {
   "vendor": "Zendesk",
   "owner_team": "support",
   "annual_value_usd": 73440.0,
   "end_date": "2027-01-19",
   "cancel_by_date": "2026-12-20",
   "days_left_to_cancel": -6.0,
   "auto_renew": "f",
   "next_step": "Ends by itself: decide if we still need it"
  },
  {
   "vendor": "Okta",
   "owner_team": "security",
   "annual_value_usd": 55440.0,
   "end_date": "2027-02-28",
   "cancel_by_date": "2026-12-30",
   "days_left_to_cancel": 4.0,
   "auto_renew": "f",
   "next_step": "Ends by itself: decide if we still need it"
  },
  {
   "vendor": "Zoom",
   "owner_team": "people",
   "annual_value_usd": 78720.0,
   "end_date": "2027-02-14",
   "cancel_by_date": "2026-12-31",
   "days_left_to_cancel": 5.0,
   "auto_renew": "t",
   "next_step": "Auto-renews: decide before cancel_by_date"
  },
  {
   "vendor": "Miro",
   "owner_team": "growth",
   "annual_value_usd": 28800.0,
   "end_date": "2027-03-09",
   "cancel_by_date": "2027-02-07",
   "days_left_to_cancel": 43.0,
   "auto_renew": "f",
   "next_step": "Ends by itself: decide if we still need it"
  },
  {
   "vendor": "Figma",
   "owner_team": "growth",
   "annual_value_usd": 47880.0,
   "end_date": "2027-03-15",
   "cancel_by_date": "2027-02-13",
   "days_left_to_cancel": 49.0,
   "auto_renew": "t",
   "next_step": "Auto-renews: decide before cancel_by_date"
  }
 ],
 "unit": [
  {
   "month": "2025-07-01",
   "projects": 58000.0,
   "usd": 26.22,
   "pct": 40.2
  },
  {
   "month": "2025-08-01",
   "projects": 60668.0,
   "usd": 25.5,
   "pct": 39.4
  },
  {
   "month": "2025-09-01",
   "projects": 61760.0,
   "usd": 25.2,
   "pct": 39.2
  },
  {
   "month": "2025-10-01",
   "projects": 64972.0,
   "usd": 25.5,
   "pct": 38.8
  },
  {
   "month": "2025-11-01",
   "projects": 66336.0,
   "usd": 25.26,
   "pct": 37.7
  },
  {
   "month": "2025-12-01",
   "projects": 67132.0,
   "usd": 26.89,
   "pct": 41.0
  },
  {
   "month": "2026-01-01",
   "projects": 69750.0,
   "usd": 26.46,
   "pct": 41.1
  },
  {
   "month": "2026-02-01",
   "projects": 73098.0,
   "usd": 23.46,
   "pct": 36.2
  },
  {
   "month": "2026-03-01",
   "projects": 73829.0,
   "usd": 29.44,
   "pct": 44.0
  },
  {
   "month": "2026-04-01",
   "projects": 75749.0,
   "usd": 25.73,
   "pct": 39.8
  },
  {
   "month": "2026-05-01",
   "projects": 79915.0,
   "usd": 25.72,
   "pct": 39.4
  },
  {
   "month": "2026-06-01",
   "projects": 83191.0,
   "usd": 24.78,
   "pct": 38.2
  },
  {
   "month": "2026-07-01",
   "projects": 84439.0,
   "usd": 26.05,
   "pct": 40.6
  },
  {
   "month": "2026-08-01",
   "projects": 86466.0,
   "usd": 25.92,
   "pct": 39.9
  },
  {
   "month": "2026-09-01",
   "projects": 90789.0,
   "usd": 26.74,
   "pct": 40.0
  },
  {
   "month": "2026-10-01",
   "projects": 91788.0,
   "usd": 25.95,
   "pct": 38.8
  },
  {
   "month": "2026-11-01",
   "projects": 95826.0,
   "usd": 24.72,
   "pct": 38.5
  }
 ],
 "providers": [
  {
   "month": "2025-07-01",
   "provider": "AWS",
   "cost_usd": 1132320.32
  },
  {
   "month": "2025-07-01",
   "provider": "Cloudflare",
   "cost_usd": 162889.33
  },
  {
   "month": "2025-07-01",
   "provider": "GCP",
   "cost_usd": 225509.5
  },
  {
   "month": "2025-08-01",
   "provider": "AWS",
   "cost_usd": 1152277.9
  },
  {
   "month": "2025-08-01",
   "provider": "Cloudflare",
   "cost_usd": 166041.22
  },
  {
   "month": "2025-08-01",
   "provider": "GCP",
   "cost_usd": 228817.51
  },
  {
   "month": "2025-09-01",
   "provider": "AWS",
   "cost_usd": 1157978.52
  },
  {
   "month": "2025-09-01",
   "provider": "Cloudflare",
   "cost_usd": 167498.29
  },
  {
   "month": "2025-09-01",
   "provider": "GCP",
   "cost_usd": 230973.24
  },
  {
   "month": "2025-10-01",
   "provider": "AWS",
   "cost_usd": 1233270.84
  },
  {
   "month": "2025-10-01",
   "provider": "Cloudflare",
   "cost_usd": 177934.22
  },
  {
   "month": "2025-10-01",
   "provider": "GCP",
   "cost_usd": 245589.2
  },
  {
   "month": "2025-11-01",
   "provider": "AWS",
   "cost_usd": 1217483.25
  },
  {
   "month": "2025-11-01",
   "provider": "Cloudflare",
   "cost_usd": 175148.11
  },
  {
   "month": "2025-11-01",
   "provider": "GCP",
   "cost_usd": 283073.07
  },
  {
   "month": "2025-12-01",
   "provider": "AWS",
   "cost_usd": 1310569.06
  },
  {
   "month": "2025-12-01",
   "provider": "Cloudflare",
   "cost_usd": 189146.93
  },
  {
   "month": "2025-12-01",
   "provider": "GCP",
   "cost_usd": 305605.22
  },
  {
   "month": "2026-01-01",
   "provider": "AWS",
   "cost_usd": 1339186.8
  },
  {
   "month": "2026-01-01",
   "provider": "Cloudflare",
   "cost_usd": 193461.4
  },
  {
   "month": "2026-01-01",
   "provider": "GCP",
   "cost_usd": 312592.51
  },
  {
   "month": "2026-02-01",
   "provider": "AWS",
   "cost_usd": 1245972.53
  },
  {
   "month": "2026-02-01",
   "provider": "Cloudflare",
   "cost_usd": 180061.28
  },
  {
   "month": "2026-02-01",
   "provider": "GCP",
   "cost_usd": 289138.43
  },
  {
   "month": "2026-03-01",
   "provider": "AWS",
   "cost_usd": 1640374.18
  },
  {
   "month": "2026-03-01",
   "provider": "Cloudflare",
   "cost_usd": 205162.89
  },
  {
   "month": "2026-03-01",
   "provider": "GCP",
   "cost_usd": 327762.21
  },
  {
   "month": "2026-04-01",
   "provider": "AWS",
   "cost_usd": 1417830.46
  },
  {
   "month": "2026-04-01",
   "provider": "Cloudflare",
   "cost_usd": 205256.45
  },
  {
   "month": "2026-04-01",
   "provider": "GCP",
   "cost_usd": 326100.41
  },
  {
   "month": "2026-05-01",
   "provider": "AWS",
   "cost_usd": 1495359.74
  },
  {
   "month": "2026-05-01",
   "provider": "Cloudflare",
   "cost_usd": 216972.72
  },
  {
   "month": "2026-05-01",
   "provider": "GCP",
   "cost_usd": 342767.01
  },
  {
   "month": "2026-06-01",
   "provider": "AWS",
   "cost_usd": 1500823.58
  },
  {
   "month": "2026-06-01",
   "provider": "Cloudflare",
   "cost_usd": 217307.83
  },
  {
   "month": "2026-06-01",
   "provider": "GCP",
   "cost_usd": 343491.2
  },
  {
   "month": "2026-07-01",
   "provider": "AWS",
   "cost_usd": 1601919.78
  },
  {
   "month": "2026-07-01",
   "provider": "Cloudflare",
   "cost_usd": 232491.63
  },
  {
   "month": "2026-07-01",
   "provider": "GCP",
   "cost_usd": 365276.8
  },
  {
   "month": "2026-08-01",
   "provider": "AWS",
   "cost_usd": 1634456.52
  },
  {
   "month": "2026-08-01",
   "provider": "Cloudflare",
   "cost_usd": 236320.89
  },
  {
   "month": "2026-08-01",
   "provider": "GCP",
   "cost_usd": 370489.81
  },
  {
   "month": "2026-09-01",
   "provider": "AWS",
   "cost_usd": 1637562.17
  },
  {
   "month": "2026-09-01",
   "provider": "Cloudflare",
   "cost_usd": 238177.85
  },
  {
   "month": "2026-09-01",
   "provider": "GCP",
   "cost_usd": 551689.71
  },
  {
   "month": "2026-10-01",
   "provider": "AWS",
   "cost_usd": 1738969.57
  },
  {
   "month": "2026-10-01",
   "provider": "Cloudflare",
   "cost_usd": 252324.34
  },
  {
   "month": "2026-10-01",
   "provider": "GCP",
   "cost_usd": 390433.43
  },
  {
   "month": "2026-11-01",
   "provider": "AWS",
   "cost_usd": 1730392.16
  },
  {
   "month": "2026-11-01",
   "provider": "Cloudflare",
   "cost_usd": 250986.4
  },
  {
   "month": "2026-11-01",
   "provider": "GCP",
   "cost_usd": 387024.89
  }
 ],
 "teams": [
  {
   "team": "database",
   "cost_usd": 657210.59
  },
  {
   "team": "untagged",
   "cost_usd": 355007.42
  },
  {
   "team": "platform",
   "cost_usd": 327648.75
  },
  {
   "team": "storage",
   "cost_usd": 284052.71
  },
  {
   "team": "realtime",
   "cost_usd": 201171.76
  },
  {
   "team": "data",
   "cost_usd": 197192.67
  },
  {
   "team": "auth",
   "cost_usd": 158149.91
  },
  {
   "team": "growth",
   "cost_usd": 69886.6
  },
  {
   "team": "billing",
   "cost_usd": 65405.72
  },
  {
   "team": "security",
   "cost_usd": 38125.17
  },
  {
   "team": "support",
   "cost_usd": 14552.15
  }
 ],
 "coverage": [
  {
   "month": "2025-07-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 47.5,
   "utilization_pct": 98.0
  },
  {
   "month": "2025-07-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 55.4,
   "utilization_pct": 97.9
  },
  {
   "month": "2025-07-01",
   "name": "GCP CUD",
   "coverage_pct": 63.9,
   "utilization_pct": 92.9
  },
  {
   "month": "2025-08-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 46.8,
   "utilization_pct": 98.3
  },
  {
   "month": "2025-08-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 54.6,
   "utilization_pct": 97.9
  },
  {
   "month": "2025-08-01",
   "name": "GCP CUD",
   "coverage_pct": 62.7,
   "utilization_pct": 92.8
  },
  {
   "month": "2025-09-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 45.0,
   "utilization_pct": 98.0
  },
  {
   "month": "2025-09-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 52.5,
   "utilization_pct": 98.0
  },
  {
   "month": "2025-09-01",
   "name": "GCP CUD",
   "coverage_pct": 60.2,
   "utilization_pct": 92.9
  },
  {
   "month": "2025-10-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 36.3,
   "utilization_pct": 97.9
  },
  {
   "month": "2025-10-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 50.8,
   "utilization_pct": 98.0
  },
  {
   "month": "2025-10-01",
   "name": "GCP CUD",
   "coverage_pct": 58.5,
   "utilization_pct": 93.0
  },
  {
   "month": "2025-11-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 35.6,
   "utilization_pct": 97.8
  },
  {
   "month": "2025-11-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 50.0,
   "utilization_pct": 98.1
  },
  {
   "month": "2025-11-01",
   "name": "GCP CUD",
   "coverage_pct": 24.7,
   "utilization_pct": 40.1
  },
  {
   "month": "2025-12-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 34.3,
   "utilization_pct": 98.1
  },
  {
   "month": "2025-12-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 47.7,
   "utilization_pct": 97.9
  },
  {
   "month": "2025-12-01",
   "name": "GCP CUD",
   "coverage_pct": 22.1,
   "utilization_pct": 37.0
  },
  {
   "month": "2026-01-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 33.5,
   "utilization_pct": 97.6
  },
  {
   "month": "2026-01-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 46.9,
   "utilization_pct": 98.1
  },
  {
   "month": "2026-01-01",
   "name": "GCP CUD",
   "coverage_pct": 21.4,
   "utilization_pct": 37.0
  },
  {
   "month": "2026-02-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 32.7,
   "utilization_pct": 98.1
  },
  {
   "month": "2026-02-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 45.5,
   "utilization_pct": 98.3
  },
  {
   "month": "2026-02-01",
   "name": "GCP CUD",
   "coverage_pct": 20.7,
   "utilization_pct": 36.9
  },
  {
   "month": "2026-03-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 31.6,
   "utilization_pct": 97.7
  },
  {
   "month": "2026-03-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 44.2,
   "utilization_pct": 98.1
  },
  {
   "month": "2026-03-01",
   "name": "GCP CUD",
   "coverage_pct": 20.4,
   "utilization_pct": 37.4
  },
  {
   "month": "2026-04-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 30.8,
   "utilization_pct": 97.8
  },
  {
   "month": "2026-04-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 42.6,
   "utilization_pct": 98.0
  },
  {
   "month": "2026-04-01",
   "name": "GCP CUD",
   "coverage_pct": 19.8,
   "utilization_pct": 37.5
  },
  {
   "month": "2026-05-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 30.2,
   "utilization_pct": 98.0
  },
  {
   "month": "2026-05-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 24.8,
   "utilization_pct": 97.5
  },
  {
   "month": "2026-05-01",
   "name": "GCP CUD",
   "coverage_pct": 19.1,
   "utilization_pct": 36.9
  },
  {
   "month": "2026-06-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 29.2,
   "utilization_pct": 97.9
  },
  {
   "month": "2026-06-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 33.7,
   "utilization_pct": 98.1
  },
  {
   "month": "2026-06-01",
   "name": "GCP CUD",
   "coverage_pct": 18.4,
   "utilization_pct": 36.9
  },
  {
   "month": "2026-07-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 28.2,
   "utilization_pct": 97.7
  },
  {
   "month": "2026-07-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 41.0,
   "utilization_pct": 97.9
  },
  {
   "month": "2026-07-01",
   "name": "GCP CUD",
   "coverage_pct": 17.8,
   "utilization_pct": 37.1
  },
  {
   "month": "2026-08-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 27.8,
   "utilization_pct": 97.8
  },
  {
   "month": "2026-08-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 40.2,
   "utilization_pct": 98.0
  },
  {
   "month": "2026-08-01",
   "name": "GCP CUD",
   "coverage_pct": 17.1,
   "utilization_pct": 36.2
  },
  {
   "month": "2026-09-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 27.0,
   "utilization_pct": 98.1
  },
  {
   "month": "2026-09-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 38.8,
   "utilization_pct": 97.8
  },
  {
   "month": "2026-09-01",
   "name": "GCP CUD",
   "coverage_pct": 16.9,
   "utilization_pct": 37.3
  },
  {
   "month": "2026-10-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 26.2,
   "utilization_pct": 97.8
  },
  {
   "month": "2026-10-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 37.8,
   "utilization_pct": 98.1
  },
  {
   "month": "2026-10-01",
   "name": "GCP CUD",
   "coverage_pct": 16.4,
   "utilization_pct": 36.9
  },
  {
   "month": "2026-11-01",
   "name": "AWS RDS Reserved",
   "coverage_pct": 25.6,
   "utilization_pct": 98.3
  },
  {
   "month": "2026-11-01",
   "name": "AWS Savings Plans",
   "coverage_pct": 36.7,
   "utilization_pct": 97.9
  },
  {
   "month": "2026-11-01",
   "name": "GCP CUD",
   "coverage_pct": 16.1,
   "utilization_pct": 37.4
  }
 ],
 "untagged": {
  "usd": 355007.42,
  "pct": 14.989313581687275
 },
 "seats": [
  {
   "vendor": "Salesforce",
   "seats_paid": 90.0,
   "seats_active": 46.0,
   "usd": 79200.0,
   "renewal_date": "2027-10-01"
  },
  {
   "vendor": "Looker",
   "seats_paid": 140.0,
   "seats_active": 52.0,
   "usd": 58080.0,
   "renewal_date": "2027-06-20"
  },
  {
   "vendor": "Marlin AI Assistant",
   "seats_paid": 300.0,
   "seats_active": 191.0,
   "usd": 36624.0,
   "renewal_date": "2027-06-15"
  },
  {
   "vendor": "Zoom",
   "seats_paid": 410.0,
   "seats_active": 223.0,
   "usd": 35904.0,
   "renewal_date": "2027-02-15"
  },
  {
   "vendor": "Asana",
   "seats_paid": 180.0,
   "seats_active": 75.0,
   "usd": 30240.0,
   "renewal_date": "2027-07-12"
  },
  {
   "vendor": "Tidepool Catalog",
   "seats_paid": 75.0,
   "seats_active": 32.0,
   "usd": 23220.0,
   "renewal_date": "2027-08-10"
  },
  {
   "vendor": "Miro",
   "seats_paid": 160.0,
   "seats_active": 54.0,
   "usd": 19080.0,
   "renewal_date": "2027-03-10"
  },
  {
   "vendor": "Figma",
   "seats_paid": 95.0,
   "seats_active": 60.0,
   "usd": 17640.0,
   "renewal_date": "2027-03-16"
  },
  {
   "vendor": "Loom",
   "seats_paid": 150.0,
   "seats_active": 42.0,
   "usd": 15552.0,
   "renewal_date": "2027-09-10"
  },
  {
   "vendor": "Orchard LMS",
   "seats_paid": 400.0,
   "seats_active": 190.0,
   "usd": 15120.0,
   "renewal_date": "2027-04-28"
  }
 ],
 "questions": [
  {
   "q": "Which team spends the most on cloud?",
   "a": "The Database team, with 28% of November's bill. The second biggest line has no owner at all.",
   "sql": "select coalesce(t.name, 'No owner') as team, sum(c.cost_usd) as cost_usd\nfrom cloud_costs c\nleft join teams t on t.id = c.team_id\nwhere c.usage_date >= '2026-11-01' and c.usage_date < '2026-12-01'\ngroup by t.name\norder by cost_usd desc\nlimit 8",
   "result": {
    "columns": [
     "team",
     "cost_usd"
    ],
    "rows": [
     [
      "database",
      "657210.59"
     ],
     [
      "No owner",
      "355007.42"
     ],
     [
      "platform",
      "327648.75"
     ],
     [
      "storage",
      "284052.71"
     ],
     [
      "realtime",
      "201171.76"
     ],
     [
      "data",
      "197192.67"
     ],
     [
      "auth",
      "158149.91"
     ],
     [
      "growth",
      "69886.60"
     ]
    ]
   }
  },
  {
   "q": "Did we pay any invoice twice?",
   "a": "Yes. The AWS invoice for November 2025 was paid on two days in a row. That is $1.22M to claim back.",
   "sql": "select v.name as vendor, i.invoice_month, i.amount_usd,\n       count(*) as times_paid, min(i.paid_date) as first_paid, max(i.paid_date) as last_paid\nfrom invoices i\njoin vendors v on v.id = i.vendor_id\nwhere i.paid_date is not null\ngroup by v.name, i.invoice_month, i.amount_usd\nhaving count(*) > 1",
   "result": {
    "columns": [
     "vendor",
     "invoice_month",
     "amount_usd",
     "times_paid",
     "first_paid",
     "last_paid"
    ],
    "rows": [
     [
      "AWS",
      "2025-11-01",
      "1217552.97",
      "2",
      "2025-12-22",
      "2025-12-23"
     ]
    ]
   }
  },
  {
   "q": "Which contracts need a decision soon?",
   "a": "Zoom renews by itself unless we act by 31 December. Notion's notice date has already passed.",
   "sql": "select vendor, annual_value_usd, end_date, cancel_by_date, auto_renew\nfrom v_renewals_next_90_days\norder by cancel_by_date",
   "result": {
    "columns": [
     "vendor",
     "annual_value_usd",
     "end_date",
     "cancel_by_date",
     "auto_renew"
    ],
    "rows": [
     [
      "Notion",
      "70560.00",
      "2027-01-31",
      "2026-12-02",
      "t"
     ],
     [
      "Zendesk",
      "73440.00",
      "2027-01-19",
      "2026-12-20",
      "f"
     ],
     [
      "Okta",
      "55440.00",
      "2027-02-28",
      "2026-12-30",
      "f"
     ],
     [
      "Zoom",
      "78720.00",
      "2027-02-14",
      "2026-12-31",
      "t"
     ],
     [
      "Miro",
      "28800.00",
      "2027-03-09",
      "2027-02-07",
      "f"
     ],
     [
      "Figma",
      "47880.00",
      "2027-03-15",
      "2027-02-13",
      "t"
     ]
    ]
   }
  },
  {
   "q": "Are we getting more efficient as we grow?",
   "a": "Slightly. Cost per customer project fell from $25.26 to $24.72 in a year, while projects grew 44%.",
   "sql": "select month, active_customer_projects, cost_per_project_usd\nfrom v_unit_cost_per_project\nwhere month in ('2025-11-01', '2026-05-01', '2026-11-01')\norder by month",
   "result": {
    "columns": [
     "month",
     "active_customer_projects",
     "cost_per_project_usd"
    ],
    "rows": [
     [
      "2025-11-01",
      "66336",
      "25.26"
     ],
     [
      "2026-05-01",
      "79915",
      "25.72"
     ],
     [
      "2026-11-01",
      "95826",
      "24.72"
     ]
    ]
   }
  },
  {
   "q": "Are we paying for something nobody uses?",
   "a": "Yes. An old reporting database has had no connections since October 2025 and still costs $640 a day.",
   "sql": "with r as (\n  select * from cloud_costs where tags->>'resource' = 'rds-legacy-reporting-01'\n), l as (\n  select max(usage_date) as last_used from r where usage_quantity > 0\n)\nselect r.tags->>'resource' as resource, l.last_used,\n       count(*) as unused_days, sum(r.cost_usd) as cost_since_usd\nfrom r cross join l\nwhere r.usage_date > l.last_used\ngroup by 1, 2",
   "result": {
    "columns": [
     "resource",
     "last_used",
     "unused_days",
     "cost_since_usd"
    ],
    "rows": [
     [
      "rds-legacy-reporting-01",
      "2025-10-13",
      "439",
      "280960.00"
     ]
    ]
   }
  },
  {
   "q": "Which software seats can we cut?",
   "a": "Salesforce and Looker are the biggest. More than half of Looker's seats are not used.",
   "sql": "select vendor, seats_paid, seats_active, wasted_usd_per_year, renewal_date\nfrom v_saas_waste\norder by wasted_usd_per_year desc\nlimit 8",
   "result": {
    "columns": [
     "vendor",
     "seats_paid",
     "seats_active",
     "wasted_usd_per_year",
     "renewal_date"
    ],
    "rows": [
     [
      "Salesforce",
      "90",
      "46",
      "79200.00",
      "2027-10-01"
     ],
     [
      "Looker",
      "140",
      "52",
      "58080.00",
      "2027-06-20"
     ],
     [
      "Marlin AI Assistant",
      "300",
      "191",
      "36624.00",
      "2027-06-15"
     ],
     [
      "Zoom",
      "410",
      "223",
      "35904.00",
      "2027-02-15"
     ],
     [
      "Asana",
      "180",
      "75",
      "30240.00",
      "2027-07-12"
     ],
     [
      "Tidepool Catalog",
      "75",
      "32",
      "23220.00",
      "2027-08-10"
     ],
     [
      "Miro",
      "160",
      "54",
      "19080.00",
      "2027-03-10"
     ],
     [
      "Figma",
      "95",
      "60",
      "17640.00",
      "2027-03-16"
     ]
    ]
   }
  },
  {
   "q": "What caused the cost spikes in 2026?",
   "a": "Two one-off jobs: a storage backfill in March and a full BigQuery scan in September.",
   "sql": "select c.tags->>'job' as job, t.name as team, c.service,\n       min(c.usage_date) as first_day, max(c.usage_date) as last_day, sum(c.cost_usd) as cost_usd\nfrom cloud_costs c\nleft join teams t on t.id = c.team_id\nwhere c.tags ? 'job'\ngroup by 1, 2, 3\norder by first_day",
   "result": {
    "columns": [
     "job",
     "team",
     "service",
     "first_day",
     "last_day",
     "cost_usd"
    ],
    "rows": [
     [
      "cross-region-backfill",
      "storage",
      "Data Transfer",
      "2026-03-10",
      "2026-03-14",
      "222015.46"
     ],
     [
      "events-full-scan",
      "data",
      "BigQuery",
      "2026-09-15",
      "2026-09-17",
      "180089.77"
     ]
    ]
   }
  },
  {
   "q": "How much of our server cost gets a discount?",
   "a": "Only 37% of EC2 and Lambda cost in November, down from 50% a year earlier.",
   "sql": "select month, coverage_pct, utilization_pct\nfrom v_commitment_coverage\nwhere coverage_group = 'AWS Savings Plans'\n  and month in ('2025-11-01', '2026-05-01', '2026-11-01')\norder by month",
   "result": {
    "columns": [
     "month",
     "coverage_pct",
     "utilization_pct"
    ],
    "rows": [
     [
      "2025-11-01",
      "50.0",
      "98.1"
     ],
     [
      "2026-05-01",
      "24.8",
      "97.5"
     ],
     [
      "2026-11-01",
      "36.7",
      "97.9"
     ]
    ]
   }
  }
 ],
 "focus": {
  "rows": 3964,
  "total": 2368403.45,
  "validation": {
   "tool": "focus_validator 2.3.0",
   "rules": "1.2.0.1",
   "date": "2026-12-27",
   "passed": 323,
   "failed": 5,
   "skipped": 250
  }
 }
};
