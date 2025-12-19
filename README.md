# Aplicación de Análisis de Campañas Publicitarias

## Backend Set Up Instructions

### Locally

1. Place your terminal in backend folder:
    ```bash
    cd backend
    ```
2. Create and activate a virtual environment:
    ```bash
    python -m venv venv
    ```
    ```bash
    source venv/bin/activate
    ```
    ***Note: On MacOs
3. Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
    ```bash
    pip install "fastapi[standard]"
    ```
4. Run script to populate the DB:
    ```bash
    python3 seed.py
    ```
5. Run the development server:
    ```bash
    fastapi dev app/main.py
    ```

## Frontend Set Up Instructions

### Locally

1. Place your terminal in frontend folder:
    ```bash
    cd frontend
    ```
2. Install dependencies:
    ```bash
    npm install
    ```
3. Run development server:
    ```bash
    npm run dev
    ```