from pydantic import BaseModel, HttpUrl, Field, validator
from typing import List, Optional, Dict, Any

class RooftopAnalysisRequest(BaseModel):
    image_url: HttpUrl = Field(..., description="URL of the rooftop image to be analyzed.")
    # Future enhancement: Add user-specific context, e.g., average electricity bill, location for precise ROI
    # user_context: Optional[Dict[str, Any]] = Field(None, description="Optional user-specific context for more tailored analysis.")

class ROIAnalysis(BaseModel):
    payback_period_years: Optional[float] = Field(None, description="Estimated payback period in years.")
    estimated_savings_annual_usd: Optional[float] = Field(None, description="Estimated annual savings in USD.")
    total_investment_usd: Optional[float] = Field(None, description="Estimated total investment in USD for the solar installation.")

class AdditionalMetrics(BaseModel):
    estimated_annual_energy_production_kwh: Optional[float] = Field(None, description="Estimated annual energy production in kWh.")
    co2_emissions_saved_kg_annually: Optional[float] = Field(None, description="Estimated CO2 emissions saved annually in kg.")
    # Add other relevant metrics as needed

class SolarPanelRecommendation(BaseModel):
    panel_type: str = Field(..., description="Recommended type of solar panel (e.g., Monocrystalline, Polycrystalline).")
    capacity_kw: float = Field(..., description="Capacity of a single recommended panel in kW.")
    estimated_count: int = Field(..., description="Estimated number of panels that can be installed.")
    efficiency: Optional[float] = Field(None, description="Efficiency of the recommended solar panel type (e.g., 0.20 for 20%).")
    estimated_cost_usd: Optional[float] = Field(None, description="Estimated cost per panel in USD.")
    reasoning: Optional[str] = Field(None, description="Brief reasoning for this specific panel recommendation.")

class RooftopAnalysisResponse(BaseModel):
    image_url: HttpUrl = Field(..., description="The URL of the image that was analyzed.")
    usable_rooftop_area_sqm: Optional[float] = Field(None, description="Estimated usable rooftop area in square meters suitable for solar panel installation.")
    solar_potential_kw: Optional[float] = Field(None, description="Estimated solar potential of the rooftop in kilowatts (kW).")
    sunlight_exposure_hours_avg_daily: Optional[float] = Field(None, description="Average daily sunlight exposure hours for the location.")
    orientation_assessment: Optional[str] = Field(None, description="Assessment of the rooftop's orientation (e.g., South-facing, Ideal, Suboptimal).")
    pitch_assessment: Optional[str] = Field(None, description="Assessment of the rooftop's pitch (e.g., Optimal for solar, Too steep).")
    shading_analysis: Optional[str] = Field(None, description="Analysis of potential shading issues from nearby objects (e.g., No significant shading, Partial shading from trees).")
    recommendations: List[SolarPanelRecommendation] = Field([], description="List of solar panel recommendations.")
    warnings: Optional[List[str]] = Field(None, description="Potential issues or warnings identified during the analysis (e.g., Obstructions, Structural concerns).")
    additional_notes: Optional[str] = Field(None, description="Any other relevant notes or observations from the AI analysis.")
    roi_analysis: Optional[ROIAnalysis] = Field(None, description="Return on Investment analysis details.")
    additional_metrics: Optional[AdditionalMetrics] = Field(None, description="Additional calculated metrics like energy production and CO2 savings.")

    @validator('recommendations', pre=True, always=True)
    def ensure_recommendations_is_list(cls, v):
        if v is None:
            return []
        return v

class ErrorDetail(BaseModel):
    error_code: str = Field(..., description="A unique code for the error.")
    message: str = Field(..., description="A human-readable message describing the error.")
    details: Optional[Dict[str, Any]] = Field(None, description="Optional detailed information about the error.")

# Example usage (for testing or documentation)
if __name__ == "__main__":
    # Example of a request
    sample_request = RooftopAnalysisRequest(image_url="http://example.com/rooftop.jpg")
    print(f"Sample Request: {sample_request.json(indent=2)}")

    # Example of a successful response
    sample_response = RooftopAnalysisResponse(
        image_url="http://example.com/rooftop.jpg",
        usable_rooftop_area_sqm=150.5,
        solar_potential_kw=25.0,
        sunlight_exposure_hours_avg_daily=5.5,
        orientation_assessment="South-facing, Ideal",
        pitch_assessment="Optimal for solar (25 degrees)",
        shading_analysis="Minimal shading from a small chimney, negligible impact.",
        recommendations=[
            SolarPanelRecommendation(
                panel_type="Monocrystalline PERC",
                capacity_kw=0.350, # 350W panel
                estimated_count=40,
                efficiency=0.21, # 21% efficiency
                estimated_cost_usd=250.00,
                reasoning="High efficiency and good performance in various conditions."
            )
        ],
        warnings=["Ensure local regulations permit this scale of installation."],
        additional_notes="Rooftop appears to be in good condition. Consider a structural check before installation.",
        roi_analysis=ROIAnalysis(
            payback_period_years=7.5,
            estimated_savings_annual_usd=1200.00,
            total_investment_usd=9000.00
        ),
        additional_metrics=AdditionalMetrics(
            estimated_annual_energy_production_kwh=15000.0,
            co2_emissions_saved_kg_annually=7500.0
        )
    )
    print(f"\nSample Response: {sample_response.json(indent=2)}")

    # Example of an error response
    sample_error = ErrorDetail(
        error_code="IMAGE_ANALYSIS_FAILED",
        message="Failed to analyze the provided image.",
        details={"reason": "Image resolution too low"}
    )
    print(f"\nSample Error: {sample_error.json(indent=2)}")