# Solar Rooftop Analysis Tool

This project is an AI-powered rooftop analysis tool that uses satellite imagery to assess solar installation potential. It aims to provide accurate solar potential assessments, installation recommendations, and ROI estimates.

## Project Structure

- `src/`: Contains all the source code for the application.
  - `ai_core/`: Modules related to AI, vision processing, and OpenRouter API integration.
  - `data_processing/`: Scripts and modules for handling solar data, calculations, and rooftop feature extraction.
  - `api/`: Backend API implementation (e.g., using FastAPI or Flask).
- `data/`: Stores sample images, datasets (e.g., solar panel specifications, local incentive data).
- `notebooks/`: Jupyter notebooks for experimentation, data exploration, and model prototyping.
- `tests/`: Contains unit tests and integration tests for the project.
- `docs/`: Project documentation, including setup, API usage, and design decisions.

## Setup

To set up and run this project, follow these steps:

1.  **Install Dependencies**:
    Navigate to the project root directory (`d:\solar`) and install the required Python packages using pip:
    ```bash
    pip install -r requirements.txt
    ```

2.  **Run the FastAPI Application**:
    From the project root directory, run the FastAPI application using Uvicorn. The main application file is located at `src/api/main.py`.
    ```bash
    uvicorn src.api.main:app --host 0.0.0.0 --port 8000
    ```
    This will start the server, typically accessible at `http://localhost:8000`.

## Usage

Once the FastAPI application is running, you can interact with the API:

1.  **Access API Documentation**:
    Open your web browser and go to `http://localhost:8000/docs` to view the interactive API documentation (Swagger UI). Here you can explore available endpoints and test them directly.

2.  **Analyze Rooftop Potential**:
    Use the `/analyze_rooftop/` endpoint to submit an image URL for analysis. For example, using `curl` or a tool like Postman/Insomnia:

    ```bash
    curl -X POST "http://localhost:8000/analyze_rooftop/" \
         -H "Content-Type: application/json" \
         -d "{\"image_url\": \"https://example.com/path/to/rooftop_image.jpg\", \"is_mock\": true}"
    ```
    Replace `https://example.com/path/to/rooftop_image.jpg` with the actual URL of the satellite image you want to analyze. Set `is_mock` to `true` for mock responses or `false` to use the actual AI service.

3.  **Review Results**:
    The API will return a `SolarAnalysisResult` object containing details such as estimated solar panel count, energy production, CO2 savings, and ROI.