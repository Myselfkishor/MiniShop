# MiniShop – Full Stack E-Commerce Application

MiniShop is a full-stack e-commerce web application built using React.js and Django REST Framework. It allows users to browse products, view product details, manage shopping carts, and place orders through a simple and responsive interface.

## Features

- User registration and login
- JWT-based authentication
- Automatic access-token refresh
- Product listing and product details
- Add products to cart
- Update product quantities
- Remove products from cart
- Checkout and order creation
- Order history
- Protected routes
- Responsive user interface
- REST API integration

## Tech Stack

**Frontend**
- React.js
- JavaScript
- Bootstrap
- Axios
- React Router
- Redux Toolkit (Cart page integration)

**Backend**
- Python
- Django
- Django REST Framework
- SimpleJWT

**Database**
- SQLite

**Tools**
- VS Code
- Git and GitHub
- Postman

## Project Structure

```text
MiniShop/
├── backend1/
│   ├── config/
│   ├── products/
│   ├── accounts/
│   ├── cart/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend1/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── package-lock.json
│
├── screenshots/
├── .gitignore
└── README.md
```


## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd MiniShop
```

### 2. Backend setup

```bash
cd backend1

python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Apply migrations:

```bash
python manage.py migrate
```

Start the Django server:

```bash
python manage.py runserver
```

Backend runs at:

`http://127.0.0.1:8000/`

### 3. Frontend setup

Open another terminal:

```bash
cd frontend1
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173/`

## API Endpoints

| Method |         Endpoint               | Description      |
|--------|--------------------------------|------------------|
| GET    |   `/api/products/`             | Get all products |
| GET    |   `/api/products/<id>/`        | Get product details |
| POST   |   `/api/token/`                | Obtain JWT tokens |
| POST   |   `/api/token/refresh/`        | Refresh access token |
| GET    |   `/api/cart/`                 | Get user cart |
| POST   |   `/api/cart/add/`             | Add product to cart |
| PATCH  |   `/api/cart/update/<id>/`     | Update cart quantity |
| DELETE |   `/api/cart/remove/<id>/`     | Remove cart item |
| POST   |   `/api/cart/checkout/`        | Place an order |
| GET    |   `/api/cart/orders/`          | Get order history |

## Application Workflow

1. Users register and log in.
2. React communicates with Django REST APIs using Axios.
3. Django authenticates users using JWT.
4. Users browse products and manage their carts.
5. Checkout creates an order and clears the cart.
6. Users can view their previous orders.

## Future Enhancements

- Online payment gateway integration
- Product search and filtering
- Product reviews and ratings
- Admin product management improvements


## Screenshots

### Home / Products Page
![Home Page](screenshots/home.png)

### Product Details Page
![Product Details](screenshots/product-detail.png)

### Login Page
![Login](screenshots/login.png)

### Register Page
![Register](screenshots/register.png)

### Shopping Cart
![Shopping Cart](screenshots/cart.png)

### Checkout Page
![Checkout](screenshots/checkout.png)


## Author

**Kishor Kumar**

[LinkedIn](https://linkedin.com/in/kishor-kumar-erigila-468b78294/) | [GitHub](https://github.com/Myselfkishor)