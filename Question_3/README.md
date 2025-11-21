# Question 3 - Blockchain Transaction API

A RESTful API service built with Express.js for fetching and analyzing blockchain transaction data from DappLooker.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Testing with Postman](#testing-with-postman)
- [Technologies Used](#technologies-used)

## 🎯 Project Overview

This API service provides endpoints to:

- Fetch blockchain schema tables
- Calculate average gas prices
- Get transaction counts per block
- Transform transaction data
- Retrieve detailed block information

## ✨ Features

- **Professional Structure**: Organized with MVC pattern (Controllers, Routes, Services, Utils)
- **Error Handling**: Comprehensive error handling for all endpoints
- **Clean Code**: Modular and maintainable codebase
- **RESTful Design**: Following REST API best practices
- **Easy Testing**: Includes Postman collection for immediate testing

## 📁 Project Structure

```
Question_3/
├── src/
│   ├── controllers/
│   │   ├── schemaController.js      # Schema-related logic
│   │   └── transactionController.js # Transaction-related logic
│   ├── routes/
│   │   └── apiRoutes.js             # API route definitions
│   ├── services/
│   │   └── dataService.js           # Data fetching service
│   ├── utils/
│   │   └── constants.js             # Application constants
│   └── app.js                       # Main application entry point
├── package.json                     # Project dependencies
├── README.md                        # Project documentation
└── postman_collection.json          # Postman API collection
```

## 🚀 Installation

### Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

### Steps

1. **Navigate to the project directory**

   ```bash
   cd "d:\Personal Project\Company Assignment\Dapplooker - Full Strack Devloper\Question_3"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## ▶️ Running the Application

### Start the server

```bash
node src/app.js
```

Or add a start script to package.json and use:

```bash
npm start
```

The server will start on `http://localhost:3000`

You should see:

```
Server is running on http://localhost:3000
API endpoints available at http://localhost:3000/api
```

## 🌐 API Endpoints

### 1. Health Check

- **URL**: `/health`
- **Method**: `GET`
- **Description**: Check if the service is running
- **Response**:
  ```json
  {
    "status": "OK",
    "message": "Service is running"
  }
  ```

### 2. Get All Tables

- **URL**: `/api/tables`
- **Method**: `GET`
- **Description**: Fetch all valid tables from the JSON schema
- **Response**: Array of table objects with fields

### 3. Get Average Gas Price

- **URL**: `/api/average-gas-price`
- **Method**: `GET`
- **Description**: Calculate the average gas price from all transactions
- **Response**:
  ```json
  {
    "averageGasPrice": 12345.67
  }
  ```

### 4. Get Transactions Per Block

- **URL**: `/api/transactions-per-block`
- **Method**: `GET`
- **Description**: Get the count of transactions for each block
- **Response**:
  ```json
  {
    "21543895": 5,
    "21543896": 3,
    "21543897": 7
  }
  ```

### 5. Transform Data

- **URL**: `/api/transform`
- **Method**: `PUT`
- **Description**: Get the 10 most recent transactions with specific fields removed
- **Response**: Array of transformed transaction objects

### 6. Get All Block Details

- **URL**: `/api/block-details`
- **Method**: `GET`
- **Description**: Get detailed information for all blocks
- **Response**: Array of block objects with timestamp, average gas price, and transaction count

### 7. Get Block by Number

- **URL**: `/api/block/:blockNumber`
- **Method**: `GET`
- **Description**: Get details for a specific block number
- **Parameters**:
  - `blockNumber` (path parameter) - The block number to query
- **Example**: `/api/block/21543895`
- **Response**:
  ```json
  {
    "blockNumber": 21543895,
    "timestamp": "2025-11-19T00:07:47",
    "transactionCount": 5
  }
  ```

## 🧪 Testing with Postman

### Import the Postman Collection

1. **Open Postman**
2. **Click on "Import"** button in the top-left corner
3. **Select "Upload Files"**
4. **Navigate to the project directory** and select `postman_collection.json`
5. **Click "Import"**

### Using the Collection

The collection includes pre-configured requests for all endpoints:

- All requests are set to `http://localhost:3000`
- Simply click on any request and hit **Send**
- Test different scenarios by modifying parameters

### Example Requests in Collection:

1. Health Check
2. Get All Tables
3. Get Average Gas Price
4. Get Transactions Per Block
5. Transform Data (10 Recent Transactions)
6. Get All Block Details
7. Get Block by Number (with variable block number)

## 🛠️ Technologies Used

- **Node.js**: JavaScript runtime
- **Express.js**: Web framework for Node.js
- **Axios**: HTTP client for making API requests
- **Body-Parser**: Middleware for parsing request bodies

## 📝 Notes

- The API fetches data from external DappLooker endpoints
- Ensure you have an active internet connection for the API to work
- All timestamps are in ISO 8601 format
- Block numbers are integers

## 🔧 Troubleshooting

### Dependencies Not Installing

Try clearing the npm cache and reinstalling:

```bash
npm cache clean --force
npm install
```
