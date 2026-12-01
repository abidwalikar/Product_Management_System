# Product Management System – Advanced Dashboard

A Spring Boot 3 + Java 17 + MySQL product inventory application with a multi-section responsive dashboard.

## Features
- Dashboard KPI cards: product count, total units, inventory value and low-stock count
- Product catalogue with add, edit and delete
- Search by product name/category and filters by category/stock status
- Inventory register with low-stock and out-of-stock indicators
- Reports: minimum price, category and top-stock products
- Category and stock charts
- CSV export for catalogue, inventory and report results
- Responsive sidebar navigation

## Technology
- Java 17, Spring Boot 3.3.5
- Spring Web, Spring Data JPA, Bean Validation
- MySQL Connector/J
- Bootstrap 5, Vanilla JavaScript, Chart.js

## Database setup
Create the database in MySQL Workbench:

```sql
CREATE DATABASE product_management_db;
```

Open `src/main/resources/application.properties` and set your local MySQL username and password:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

Replace the placeholder locally with your own MySQL password. Do not commit a real password to GitHub.

## Run in Spring Tools / Eclipse
1. Extract the ZIP.
2. Open Spring Tools.
3. Choose **File → Import → Maven → Existing Maven Projects**.
4. Browse to the extracted `ProductManagementSystem` folder and select `pom.xml`.
5. Update `application.properties` with your local MySQL credentials.
6. Right-click `ProductManagementApplication.java` → **Run As → Spring Boot App**.
7. Open `http://localhost:8080/`.

## API endpoints
Base URL: `/api/v1/products`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/products` | List all products |
| GET | `/api/v1/products/{id}` | Get one product |
| POST | `/api/v1/products` | Add product |
| PUT | `/api/v1/products/{id}` | Update product |
| DELETE | `/api/v1/products/{id}` | Delete product |
| GET | `/api/v1/products/reports/price?minPrice=100` | Minimum price report |
| GET | `/api/v1/products/reports/category?category=Electronics` | Category report |
| GET | `/api/v1/products/reports/top-stock?limit=5` | Top stock report |

## Notes
- Low-stock threshold is 10 units.
- Dashboard metrics and charts are calculated from the product records returned by the API.
- Charts and Bootstrap assets use CDN links, so an internet connection is required for those external libraries.
- The advanced dashboard uses the existing API and database schema; no database migration is required.
