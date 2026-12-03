# Product Management System

A web-based **Product Management System** developed using Spring Boot, MySQL, HTML, CSS, Bootstrap, and JavaScript. The application helps users manage product details, monitor inventory, track stock levels, and generate reports through a modern and user-friendly dashboard.

## Features

- Add new products.
- View all available products.
- Update existing product details.
- Delete products.
- Search products by name.
- Filter products by category.
- Monitor product stock and inventory.
- Display total number of products.
- Display total available stock units.
- Calculate total inventory value.
- Identify low-stock products.
- Display product stock status.
- Generate minimum price reports.
- Generate category-wise product reports.
- Generate top-stock product reports.
- Export product data to CSV.
- Interactive dashboard with graphical analytics.
- Responsive and user-friendly interface.
- Store and manage product information using MySQL.

## Technologies Used

### Frontend
- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Fetch API
- Chart.js

### Backend
- Java
- Spring Boot 3.3.5
- Spring Data JPA
- Hibernate
- REST API
- Maven

### Database
- MySQL

### Tools
- Eclipse / Spring Tools Suite
- MySQL Workbench
- Postman
- Git and GitHub

## Project Architecture

The project follows a layered architecture:

1. **Controller Layer:** Handles HTTP requests and REST API endpoints.
2. **Service Layer:** Contains business logic and product management operations.
3. **Repository Layer:** Communicates with the MySQL database using Spring Data JPA.
4. **Entity Layer:** Represents the product database table.
5. **DTO Layer:** Transfers product data between different application layers.
6. **Frontend Layer:** Provides the user interface using HTML, CSS, Bootstrap, and JavaScript.

## REST API Endpoints

**Base URL:**

```text
http://localhost:8080/api/v1/products
```

| Operation | HTTP Method | Endpoint |
|---|---|---|
| Add Product | POST | `/` |
| Get All Products | GET | `/` |
| Get Product by ID | GET | `/{id}` |
| Update Product | PUT | `/{id}` |
| Delete Product | DELETE | `/{id}` |
| Minimum Price Report | GET | `/reports/price?minPrice={amount}` |
| Category Report | GET | `/reports/category?category={category}` |
| Top Stock Report | GET | `/reports/top-stock?limit={number}` |

## Database Configuration

The application uses **MySQL** as its relational database.

To configure the database locally:

1. Install MySQL Server.
2. Create a database named `product_management_db`.
3. Configure the database connection in `application.properties`.
4. Enter your local MySQL username and password.
5. Run the Spring Boot application.

**Note:** Do not commit actual database passwords or other sensitive credentials to GitHub.

## How to Run the Project Locally

### Prerequisites

- Java JDK 17 or later
- Maven
- MySQL Server
- Eclipse IDE / Spring Tools Suite

### Steps

**1. Clone the repository**

```bash
git clone https://github.com/abidwalikar/Product_Management_System.git
```

**2. Open the project**

Open Eclipse or Spring Tools Suite and import the project as an Existing Maven Project.

**3. Create the MySQL database**

```sql
CREATE DATABASE product_management_db;
```

**4. Configure database connection**

Open `src/main/resources/application.properties` and configure your local MySQL credentials.

**5. Run the application**

Run the main Spring Boot application class from Eclipse or Spring Tools Suite.

**6. Open the application**

```text
http://localhost:8080
```

## Screenshots

### Application UI

#### 1. Dashboard

The dashboard provides an overview of total products, available stock units, inventory value, low-stock products, and graphical analytics.

<img src="https://raw.githubusercontent.com/abidwalikar/Product_Management_System/main/ProductManagementSystem_Advanced_Dashboard_Style_Fix/ProductManagementSystem/dashboard.png" alt="Product Management System Dashboard" width="100%">

---

#### 2. Product Catalogue

The product catalogue allows users to add, view, update, delete, search, and filter products.

<img src="https://raw.githubusercontent.com/abidwalikar/Product_Management_System/main/ProductManagementSystem_Advanced_Dashboard_Style_Fix/ProductManagementSystem/Product%20catalogue.png" alt="Product Catalogue" width="100%">

---

#### 3. Inventory Control

The inventory control section helps users monitor product quantities and identify low-stock items.

<img src="https://raw.githubusercontent.com/abidwalikar/Product_Management_System/main/ProductManagementSystem_Advanced_Dashboard_Style_Fix/ProductManagementSystem/Inventory%20control.png" alt="Inventory Control" width="100%">

---

#### 4. Reports & Analytics

The reports and analytics section provides minimum price reports, category-wise reports, and top-stock product reports.

<img src="https://raw.githubusercontent.com/abidwalikar/Product_Management_System/main/ProductManagementSystem_Advanced_Dashboard_Style_Fix/ProductManagementSystem/Reports%20%26%20analytics.png" alt="Reports and Analytics" width="100%">

## Reports & Analytics

The application provides different reports to help users understand and manage product inventory.

- **Minimum Price Report:** Displays products based on a specified minimum price.
- **Category Report:** Displays products belonging to a selected category.
- **Top Stock Report:** Displays products with the highest available stock.
- **CSV Export:** Allows users to export product information for further analysis.

## GitHub Repository

**Source Code:**

https://github.com/abidwalikar/Product_Management_System

## Author

**Abid Walikar**

- GitHub: https://github.com/abidwalikar

---

*This project was developed as an academic mini project to demonstrate full-stack web development, REST API development, database integration, product inventory management, reporting, and CRUD operations using Spring Boot and MySQL.*
