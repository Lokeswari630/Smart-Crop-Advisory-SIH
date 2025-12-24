# Smart Crop Advisory - Database Data

## Users Table

| ID | Name | Mobile | Email | Location | Role | Experience | Organization | Buyer Type | Created At |
|----|------|--------|-------|----------|------|------------|--------------|------------|------------|
| 1 | Test User | 1234567890 | null | Test Location | farmer | 0-2 | null | null | 2025-12-22 17:53:16 |
| 2 | Test Officer | 9999999999 | null | Test Location | officer | 2-5 | Test Org | null | 2025-12-22 17:53:26 |
| 3 | Test Buyer | 7777777777 | null | Test Location | buyer | null | srkrec | mart | 2025-12-22 17:53:33 |
| 4 | Test Farmer1 | 6666666666 | null | Test Location | farmer | 0-2 | null | null | 2025-12-22 18:29:37 |
| 5 | Test Farmer2 | 9876543210 | null | Test Location | farmer | 0-2 | null | null | 2025-12-22 18:29:37 |
| 6 | Test Farmer3 | 5555555555 | null | Test Location | farmer | 0-2 | null | null | 2025-12-23 01:00:48 |
| 7 | software | 9999999999 | null | chinaamiram | farmer | 3-5 | null | null | 2025-12-23 01:02:21 |
| 8 | harika | 1111111111 | null | Hyderabad | buyer | null | srkrec | mart | 2025-12-23 01:04:15 |
| 9 | New Test User | 8888888888 | null | New Test Location | farmer | 0-2 | null | null | 2025-12-23 01:26:26 |
| 10 | hi | 5555745555 | null | chinaamiram | farmer | 6-10 | null | null | 2025-12-23 04:27:40 |

## Crops Table

| ID | User ID | Crop Type | Quantity | Price/Quintal | Quality | Harvest Date | Description | Organic | Status | Created At |
|----|---------|-----------|----------|---------------|---------|--------------|-------------|---------|--------|------------|
| 1 | 1 | cotton | 80 | 5 | grade-b | 2025-12-19 | dsgdfgdgg | Yes | available | 2025-12-22 17:53:45 |
| 2 | 1 | wheat | 56 | 4 | grade-a | 2025-12-13 | nkvjbscuovjhnds;ovld | Yes | available | 2025-12-22 18:06:52 |
| 3 | 3 | corn | 78 | 10 | grade-b | 2026-01-02 | good croop | Yes | available | 2025-12-22 18:46:19 |
| 4 | 3 | onions | 79 | 6666 | grade-b | 2025-12-06 | nmcbwdkfnkldwfe | Yes | available | 2025-12-22 18:47:12 |
| 5 | 8 | tomatoes | 78 | 55555 | grade-a | 2025-12-03 | sdjghdofjgpkjjgkd bkmdnbjdf k | Yes | available | 2025-12-23 01:23:05 |

## Weather Cache Table

| ID | Location | Temperature | Humidity | Description | Fetched At |
|----|----------|-------------|----------|-------------|------------|
| 1 | 16.54, 81.50 | 28°C | 65% | Partly cloudy | 2025-12-22 17:30:26 |
| 2 | bhimavaram | 28°C | 65% | Partly cloudy | 2025-12-22 18:45:34 |
| 3 | Hyderabad | 28°C | 65% | Partly cloudy | 2025-12-23 04:14:55 |
| 4 | chinaamiram | 28°C | 65% | Partly cloudy | 2025-12-23 04:35:32 |

## Summary Statistics

- **Total Users**: 11
  - Farmers: 8
  - Officers: 1  
  - Buyers: 2
- **Total Crops Listed**: 5
  - All crops are currently available
  - All marked as organic
- **Weather Data**: 4 cached locations
- **Database Size**: ~28KB

## Recent Activity

- Latest user: "hi" (farmer from chinaamiram) - 2025-12-23 04:27:40
- Latest crop: tomatoes listed by harika - 2025-12-23 01:23:05
- Latest weather cache: chinaamiram - 2025-12-23 04:35:32
