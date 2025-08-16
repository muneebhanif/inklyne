# Inklyne Backend

This is the backend server for the Inklyne project, a subscription-based service with a blog and admin management area. It's built with Node.js, Express, MongoDB (Mongoose), and integrates with Stripe for payments.

## Features

-   **Authentication**: JWT-based (access + refresh tokens) user registration and login.
-   **Stripe Subscriptions**: Create checkout sessions and manage subscriptions via the Customer Portal.
-   **Webhook Handling**: Securely processes Stripe webhooks to keep subscription data in sync.
-   **Blog**: Public API for fetching blog posts.
-   **Admin Area**: A secret, protected area for administrators to manage users, subscriptions, payments, and blog content.
-   **Security**: Includes rate limiting, CORS, Helmet for security headers, and robust validation.

## Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or higher recommended)
-   [MongoDB](https://www.mongodb.com/try/download/community) instance (local or Atlas)
-   A [Stripe](https://stripe.com/) account
-   [Stripe CLI](https://stripe.com/docs/stripe-cli) (for testing webhooks locally)

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd <repository-folder>/backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the `backend` directory by copying the example file:

```bash
cp .env.example .env
```

Now, open the `.env` file and fill in the required values:

-   `PORT`: The port for the server to run on (e.g., 5000).
-   `MONGO_URI`: Your MongoDB connection string.
-   `JWT_SECRET` & `JWT_REFRESH_SECRET`: Strong, unique secret keys for signing tokens.
-   `STRIPE_SECRET_KEY`: Your Stripe secret key (looks like `sk_test_...`).
-   `STRIPE_WEBHOOK_SECRET`: The secret for verifying Stripe webhooks (see step 5).
-   `STARTER_PRICE_ID`, `PRO_PRICE_ID`, `EXECUTIVE_PRICE_ID`: Create products and prices in your Stripe dashboard and paste the Price IDs here.
-   `CLIENT_URL`: The URL of your frontend application (e.g., `http://localhost:3000`).
-   `ADMIN_SECRET_PATH`: A unique, hard-to-guess string for your secret admin URL.

### 4. Run the server

You can run the server in development mode, which uses `nodemon` to automatically restart on file changes.

```bash
npm run dev
```

The server should now be running on the port you specified in your `.env` file.

### 5. Set up Stripe Webhooks for Local Development

To test the full subscription flow, you need to forward Stripe webhook events to your local server.

1.  Log in to the Stripe CLI:
    ```bash
    stripe login
    ```

2.  Forward events to your local webhook endpoint. This command will also reveal your webhook signing secret (`whsec_...`) needed for the `STRIPE_WEBHOOK_SECRET` environment variable.

    ```bash
    # Replace 5000 with your server's port if it's different
    stripe listen --forward-to http://localhost:5000/webhooks/stripe
    ```

3.  Copy the webhook signing secret provided by the command and add it to your `.env` file. You will need to restart your backend server after updating the secret.

## API Structure

-   **/api/auth**: User registration and authentication.
-   **/api/user**: Fetching authenticated user data.
-   **/api/billing**: Creating Stripe Checkout and Portal sessions.
-   **/api/blog**: Public endpoints for viewing blog posts.
-   **/webhooks**: Handles incoming webhooks (e.g., from Stripe).
-   **/api/\${ADMIN_SECRET_PATH}/admin**: Protected administrative endpoints.
