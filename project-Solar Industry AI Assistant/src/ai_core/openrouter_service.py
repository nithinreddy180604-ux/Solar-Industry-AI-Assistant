import httpx
import os
import json
from typing import Union, Dict, Any, List # Added List for type hinting
# Updated import to include AdditionalMetrics and ensure all schema models are available
from ..api.schemas import (
    RooftopAnalysisRequest, 
    RooftopAnalysisResponse, 
    SolarPanelRecommendation, 
    ROIAnalysis, 
    AdditionalMetrics, # Added AdditionalMetrics
    ErrorDetail
)

# --- Configuration (User MUST review and update these) --- 
# Ensure OPENROUTER_API_KEY is set in your environment variables
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")

# Check your chosen model's specific API endpoint on OpenRouter.
# Defaulting to the common chat completions endpoint.
OPENROUTER_API_URL = os.getenv("OPENROUTER_API_URL", "https://openrouter.ai/api/v1/chat/completions") 

# CRITICAL: Choose a multimodal model from OpenRouter capable of image URL analysis.
# Examples: "google/gemini-pro-vision", "anthropic/claude-3-opus", "openai/gpt-4o"
# Replace "google/gemini-flash-1.5" with your actual chosen model ID.
MODEL_NAME = os.getenv("MODEL_NAME", "google/gemini-flash-1.5") 

# --- Development Toggle --- 
# Set to False to use the actual OpenRouter API. Keep True for initial testing.
MOCK_API_CALL = os.getenv("MOCK_API_CALL", "True").lower() == "true"

async def get_mock_analysis(image_url: str, request_id: str) -> RooftopAnalysisResponse:
    print(f"[Mock AI Service {request_id}] Analyzing image: {image_url}")
    # import asyncio
    # await asyncio.sleep(1) # Simulate network delay
    return RooftopAnalysisResponse(
        image_url=image_url, # request_id removed from schema
        usable_rooftop_area_sqm=150.5,
        solar_potential_kw=25.2,
        sunlight_exposure_hours_avg_daily=5.5,
        orientation_assessment="South-facing, Ideal",
        pitch_assessment="Optimal for solar (25 degrees)",
        shading_analysis="Minimal shading from a small chimney, negligible impact.",
        recommendations=[
            SolarPanelRecommendation(
                panel_type="Monocrystalline PERC", 
                capacity_kw=0.350, # New field
                estimated_count=40,  # New field
                efficiency=0.21, 
                estimated_cost_usd=250.00, # Updated field name
                reasoning="High efficiency, good for limited space." # New field, formerly notes
            ),
            SolarPanelRecommendation(
                panel_type="Polycrystalline", 
                capacity_kw=0.300, # New field
                estimated_count=45, # New field
                efficiency=0.18, 
                estimated_cost_usd=200.00, # Updated field name
                reasoning="Slightly lower efficiency, more cost-effective." # New field
            )
        ],
        roi_analysis=ROIAnalysis(
            payback_period_years=7.5, 
            estimated_savings_annual_usd=1200.00,
            total_investment_usd=9000.00 # New field
            # assumptions field removed from schema
        ),
        warnings=["Partial shading detected on the north-west corner.", "Verify local regulations for panel height."],
        additional_notes="Rooftop appears to be in good condition. Consider a structural check before installation.", # New field
        additional_metrics=AdditionalMetrics( # New field, as an object
            estimated_annual_energy_production_kwh=15000.0,
            co2_emissions_saved_kg_annually=7500.0
        )
        # confidence_score removed from schema
    )

async def get_rooftop_analysis_from_ai(image_url: str, request_id: str) -> Union[RooftopAnalysisResponse, ErrorDetail]:
    if MOCK_API_CALL:
        return await get_mock_analysis(image_url, request_id)

    if not OPENROUTER_API_KEY:
        print("ERROR: OPENROUTER_API_KEY environment variable not set.")
        return ErrorDetail(error_code="CONFIG_ERROR", message="OpenRouter API key is not configured.")
    if not OPENROUTER_API_URL or not MODEL_NAME:
        print("ERROR: OPENROUTER_API_URL or MODEL_NAME is not configured correctly (e.g., via environment variables or defaults).")
        return ErrorDetail(error_code="CONFIG_ERROR", message="OpenRouter API URL or Model Name is not configured.")

    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json",
        # Optional: Some models/routes might require these. Check OpenRouter docs.
        # "HTTP-Referer": os.getenv("YOUR_SITE_URL"), 
        # "X-Title": os.getenv("YOUR_SITE_NAME"),
    }

    # --- USER ACTION REQUIRED: Refine this prompt and payload structure --- 
    # This prompt explicitly asks for a JSON object matching your Pydantic schema.
    # You may need to adjust the wording or details for your chosen model.
    prompt_text = (
        f"Please analyze the satellite image of a rooftop found at the URL: {image_url}. "
        "Your goal is to assess its suitability for solar panel installation. "
        "Return your entire analysis STRICTLY as a single JSON object. Do not include any explanatory text before or after the JSON object. "
        "The JSON object should conform to the following structure: "
        "{"
        f"  \"image_url\": \"{image_url}\", "
        "  \"usable_rooftop_area_sqm\": <float_or_null>, "
        "  \"solar_potential_kw\": <float_or_null>, "
        "  \"sunlight_exposure_hours_avg_daily\": <float_or_null>, "
        "  \"orientation_assessment\": \"<string_or_null>\", "
        "  \"pitch_assessment\": \"<string_or_null>\", "
        "  \"shading_analysis\": \"<string_or_null>\", "
        "  \"recommendations\": [ { \"panel_type\": \"<string>\", \"capacity_kw\": <float>, \"estimated_count\": <integer>, \"efficiency\": <float_or_null>, \"estimated_cost_usd\": <float_or_null>, \"reasoning\": \"<string_or_null>\" } ], "
        "  \"warnings\": [\"<string_or_null>\"], "
        "  \"additional_notes\": \"<string_or_null>\", "
        "  \"roi_analysis\": { \"payback_period_years\": <float_or_null>, \"estimated_savings_annual_usd\": <float_or_null>, \"total_investment_usd\": <float_or_null> }, "
        "  \"additional_metrics\": { \"estimated_annual_energy_production_kwh\": <float_or_null>, \"co2_emissions_saved_kg_annually\": <float_or_null> } "
        "}"
    )

    payload = {
        "model": MODEL_NAME,
        "messages": [
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": prompt_text},
                    {
                        "type": "image_url",
                        "image_url": {
                            "url": image_url
                        }
                    }
                ]
            }
        ],
        "max_tokens": 3000, # Increased max_tokens for potentially larger JSON
        "temperature": 0.2   # Lower temperature for more deterministic, factual output
    }

    try:
        async with httpx.AsyncClient(timeout=90.0) as client: # Increased timeout for complex AI responses
            print(f"[AI Service {request_id}] Sending request to OpenRouter (Model: {MODEL_NAME}) for URL: {image_url}")
            response = await client.post(OPENROUTER_API_URL, headers=headers, json=payload)
            response.raise_for_status()  # Raises HTTPStatusError for 4xx/5xx responses
            
            ai_response_data = response.json()
            print(f"[AI Service {request_id}] Raw AI response data: {json.dumps(ai_response_data, indent=2)}")

            # --- USER ACTION REQUIRED: Adapt this response parsing logic --- 
            # This section is CRITICAL and depends heavily on your chosen model's actual output.
            # The following assumes the model returns the JSON directly in 'choices[0].message.content'.
            
            if not ai_response_data.get("choices") or not isinstance(ai_response_data["choices"], list) or len(ai_response_data["choices"]) == 0:
                return ErrorDetail(error_code="AI_RESPONSE_ERROR", message="Unexpected AI response format: 'choices' array is missing, not a list, or empty.")
            
            message = ai_response_data["choices"][0].get("message")
            if not message or not isinstance(message, dict):
                return ErrorDetail(error_code="AI_RESPONSE_ERROR", message="Unexpected AI response format: 'message' object is missing or not a dictionary.")

            content_str = message.get("content")
            if not content_str or not isinstance(content_str, str):
                return ErrorDetail(error_code="AI_RESPONSE_ERROR", message="AI response 'content' is missing or not a string.")

            try:
                # Attempt to parse the content string as JSON
                # The prompt asks for JSON, so this should ideally work.
                print(f"[AI Service {request_id}] Attempting to parse AI content as JSON: {content_str}")
                # Remove potential markdown ```json ... ``` wrapper if present
                if content_str.startswith("```json\n"):
                    content_str = content_str[len("```json\n"):]
                if content_str.endswith("\n```"):
                    content_str = content_str[:-len("\n```")]
                
                parsed_json_content = json.loads(content_str)
            except json.JSONDecodeError as e:
                print(f"[AI Service {request_id}] Failed to parse AI content string as JSON. Error: {e}. Content was: {content_str}")
                return ErrorDetail(error_code="AI_PARSING_ERROR", message=f"Failed to parse AI response content as JSON. Ensure the model returns valid JSON as requested by the prompt. Details: {e}")

            # Now, construct the RooftopAnalysisResponse using the parsed_json_content
            # This assumes parsed_json_content directly matches the RooftopAnalysisResponse structure.
            # Add default values or error checks for each field if necessary.
            try:
                return RooftopAnalysisResponse(**parsed_json_content)
            except Exception as e: # Catches Pydantic validation errors or missing keys
                print(f"[AI Service {request_id}] Error creating RooftopAnalysisResponse from parsed AI JSON. Error: {e}. Parsed JSON: {parsed_json_content}")
                return ErrorDetail(error_code="AI_MAPPING_ERROR", message=f"Could not map AI's JSON response to the expected data structure. Details: {e}. Check if AI output matches the prompt's JSON structure.")
            # --- END CRITICAL ADAPTATION SECTION ---

    except httpx.HTTPStatusError as e:
        error_body = e.response.text
        try:
            error_json = e.response.json()
            if isinstance(error_json, dict) and 'error' in error_json and isinstance(error_json['error'], dict):
                error_body = error_json['error'].get('message', error_body)
        except json.JSONDecodeError:
            pass # Use raw text if not JSON
        print(f"[AI Service {request_id}] HTTP error from OpenRouter: {e.response.status_code} - {error_body}")
        return ErrorDetail(error_code="AI_API_ERROR", message=f"OpenRouter API error ({e.response.status_code}): {error_body[:500]}") # Truncate long messages
    except httpx.RequestError as e:
        print(f"[AI Service {request_id}] Request error connecting to OpenRouter: {str(e)}")
        return ErrorDetail(error_code="NETWORK_ERROR", message=f"Could not connect to OpenRouter: {str(e)}")
    except Exception as e:
        import traceback
        print(f"[AI Service {request_id}] Unexpected error during AI call: {str(e)}\n{traceback.format_exc()}")
        return ErrorDetail(error_code="UNKNOWN_AI_ERROR", message=f"An unexpected error occurred: {str(e)}")
