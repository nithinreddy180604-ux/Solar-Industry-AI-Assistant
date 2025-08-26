from fastapi import FastAPI, HTTPException, Body
from .schemas import RooftopAnalysisRequest, RooftopAnalysisResponse, ErrorDetail
from ..ai_core.openrouter_service import get_rooftop_analysis_from_ai # Relative import
from ..data_processing.calculator import enhance_analysis_with_calculations # Added import
import uuid
import os

app = FastAPI(
    title="Solar Rooftop Analysis API",
    description="API for assessing solar installation potential using satellite imagery. \n\n**Note:** Set the `OPENROUTER_API_KEY` environment variable for actual AI analysis.",
    version="0.3.0", # Incremented version
    # You can add more OpenAPI metadata here
    # docs_url="/documentation", redoc_url=None # To customize docs URLs
)

# Example of how to load API key if you were to use it directly in main.py
# OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")

@app.get("/", tags=["General"])
async def read_root():
    """
    Root endpoint to check if the API is running.
    """
    return {"message": "Welcome to the Solar Rooftop Analysis API! Version 0.3.0"}

@app.post(
    "/analyze_rooftop/", 
    response_model=RooftopAnalysisResponse, 
    tags=["Analysis"],
    summary="Analyze a rooftop image for solar potential",
    description="Upload a satellite image URL to receive an analysis of its solar potential, including estimated usable area, recommendations, ROI, and calculated metrics like energy production and CO2 savings.", # Updated description
    responses={
        200: {"description": "Analysis successful"},
        400: {"model": ErrorDetail, "description": "Invalid input or AI processing error"}, # Updated description
        422: {"model": ErrorDetail, "description": "Validation Error"},
        500: {"model": ErrorDetail, "description": "Internal server error"} # Added 500
    }
)
async def analyze_rooftop(request: RooftopAnalysisRequest = Body(...)):
    """
    Receives a satellite image URL and returns a solar potential analysis.

    - **image_url**: URL of the satellite image to analyze.
    """
    request_id = uuid.uuid4()
    print(f"Received analysis request {request_id} for URL: {request.image_url}")

    try:
        # Step 1: Get analysis from AI service
        ai_analysis_result = await get_rooftop_analysis_from_ai(request.image_url, str(request_id))
        
        if isinstance(ai_analysis_result, ErrorDetail):
            # If the AI service returns an ErrorDetail, raise an HTTPException
            # Mapping specific error codes to HTTP status codes can be more granular
            status_code = 400 # Default for AI errors
            if ai_analysis_result.error_code == "CONFIG_ERROR":
                status_code = 500 # Configuration issues are server-side
            elif ai_analysis_result.error_code == "NETWORK_ERROR":
                status_code = 503 # Service unavailable
            
            print(f"[API Error {request_id}] AI service returned error: {ai_analysis_result.json()}")
            raise HTTPException(status_code=status_code, detail=ai_analysis_result.dict())
        
        # Step 2: Enhance the AI response with additional calculations
        print(f"[API Info {request_id}] Enhancing AI response with calculations.")
        enhanced_result = enhance_analysis_with_calculations(ai_analysis_result)
            
        return enhanced_result
    
    except HTTPException as e:
        # Re-raise HTTPExceptions to let FastAPI handle them
        print(f"[API Error {request_id}] HTTPException: {e.detail}")
        raise e
    except Exception as e:
        # Catch any other unexpected errors during the process
        import traceback
        print(f"[API Error {request_id}] Unexpected error during analysis: {str(e)}\n{traceback.format_exc()}")
        raise HTTPException(
            status_code=500, 
            detail=ErrorDetail(error_code="UNEXPECTED_SERVER_ERROR", message=f"An unexpected server error occurred. Please try again later. Request ID: {request_id}").dict()
        )

# Placeholder for future development: Additional endpoints or startup/shutdown events
# @app.on_event("startup")
# async def startup_event():
#     print("API Startup")

# @app.on_event("shutdown")
# async def shutdown_event():
#     print("API Shutdown")
