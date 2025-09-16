# Server Setup Instructions

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Database Configuration
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password_here
DB_DATABASE=nhatro_dev
DB_DIALECT=mysql

# JWT Configuration
TOKEN_SECRET_KEY=your_jwt_secret_key_here

# Email Configuration
EMAIL_NAME=your_email@gmail.com
EMAIL_APP_PASSWORD=your_app_password_here

# Server Configuration
PORT=8888
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# Generate Code Secret
SECRET_GENERATE=your_secret_for_generate_code
```

## Database Setup

1. Install MySQL and create a database named `nhatro_dev`
2. Update the database credentials in your `.env` file
3. Run the migrations to create tables:
   ```bash
   npx sequelize-cli db:migrate
   ```

## Running the Server

```bash
npm start
```

The server will run on port 8888 by default.

