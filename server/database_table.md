# Smart Crop Advisory - Database Data

## Users Table

| ID | Name | Mobile | Email | Location | Role | Experience | Organization | Buyer Type | Created At | Updated At |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | S HARIKA | 9963405834 |  | Hyderabad | farmer | 3-5 |  |  | 2025-12-22 17:30:17 | 2025-12-22 17:30:17 |
| 2 | pandu | 1234567890 |  | Hyderabad | officer | 10+ |  |  | 2025-12-22 17:39:32 | 2025-12-22 17:39:32 |
| 3 | pravallika | 9966734645 |  | bhimavaram | farmer | 6-10 |  |  | 2025-12-22 17:57:22 | 2025-12-22 17:57:22 |
| 4 | gvvhbj | 6665588888 |  | Hyderabad | officer | 6-10 |  |  | 2025-12-22 18:01:21 | 2025-12-22 18:01:21 |
| 5 | S HARIKA | 3333333333 |  | Hyderabad | officer | 10+ |  |  | 2025-12-22 18:29:37 | 2025-12-22 18:29:37 |
| 6 | Test Farmer2 | 9876543210 |  | Test Location | farmer | 0-2 |  |  | 2025-12-23 01:00:48 | 2025-12-23 01:00:48 |
| 7 | Test Farmer3 | 5555555555 |  | Test Location | farmer | 0-2 |  |  | 2025-12-23 01:02:21 | 2025-12-23 01:02:21 |
| 8 | software | 9999999999 |  | chinaamiram | farmer | 3-5 |  |  | 2025-12-23 01:04:15 | 2025-12-23 01:04:15 |
| 9 | harika | 1111111111 |  | Hyderabad | buyer |  | srkrec | mart | 2025-12-23 01:26:26 | 2025-12-23 01:26:26 |
| 10 | New Test User | 8888888888 |  | New Test Location | farmer | 0-2 |  |  | 2025-12-23 04:27:40 | 2025-12-23 04:27:40 |
| 11 | hi | 5555745555 |  | chinaamiram | farmer | 6-10 |  |  | 2025-12-23 04:35:31 | 2025-12-23 04:35:31 |

## Crops Table

| ID | User ID | Crop Type | Quantity | Price Per Quintal | Quality | Harvest Date | Description | Is Organic | Status | Created At |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | cotton | 80 | 5 | grade-b | 2025-12-19 | dsgdfgdgg | 1 | available | 2025-12-22 17:53:45 |
| 2 | 1 | wheat | 56 | 4 | grade-a | 2025-12-13 | nkvjbscuovjhnds;ovld | 1 | available | 2025-12-22 18:06:52 |
| 3 | 3 | corn | 78 | 10 | grade-b | 2026-01-02 | good croop | 1 | available | 2025-12-22 18:46:19 |
| 4 | 3 | onions | 79 | 6666 | grade-b | 2025-12-06 | nmcbwdkfnkldwfe | 1 | available | 2025-12-22 18:47:12 |
| 5 | 8 | tomatoes | 78 | 55555 | grade-a | 2025-12-03 | sdkjghdofjgpkjjgkd bkmdnbjdf k | 1 | available | 2025-12-23 01:23:05 |

## Weather Cache Table

| ID | Location | Temperature | Humidity | Description | Fetched At |
|---|---|---|---|---|---|
| 1 | 16.54, 81.50 | 28 | 65 | Partly cloudy | 2025-12-22 17:30:26 |
| 3 | bhimavaram | 28 | 65 | Partly cloudy | 2025-12-22 18:45:34 |
| 7 | Hyderabad | 28 | 65 | Partly cloudy | 2025-12-23 04:14:55 |
| 8 | chinaamiram | 28 | 65 | Partly cloudy | 2025-12-23 04:35:32 |

## Summary Statistics

- **Total Users**: 11
- **Total Crops Listed**: 5
- **Weather Data**: 4 cached locations

