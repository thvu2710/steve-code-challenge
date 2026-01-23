## Setup
cd into problem5
- npm install
- npm run dev

## API LIST

| Method | Endpoint        | DESC              | Filter Example                 |
| ------ | --------------- | ----------------- | ------------------------------ |
| POST   | `/products`     | Create product    | N/A                            |
| GET    | `/products`     | Product list      | `?category=tech&minPrice=100`  |
| GET    | `/products/:id` | Product detail    | N/A                            |
| PUT    | `/products/:id` | Product update    | N/A                            |
| DELETE | `/products/:id` | Product delete    | N/A                            |

Sample body POST product request
POST
{
    "name":"product a",
    "description":"desc product a",
    "price": 10,
    "category": "a"
}

Sample body PUT product request
PUT
products/{id}
{
    "name":"product a",
    "description":"desc product a",
    "price": 10,
    "category": "a"
}

Sample body DELETE product request
DELETE
products/{id}