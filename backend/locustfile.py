from locust import HttpUser, task, between


class CoffeeShopUser(HttpUser):
    wait_time = between(1, 3)

    @task
    def browse_coffee_shop(self):
        # Відкриття головної сторінки frontend
        self.client.get("/", name="Головна сторінка")

        # Отримання списку товарів через backend API
        self.client.get(
            "http://127.0.0.1:3000/api/products",
            name="GET /api/products"
        )