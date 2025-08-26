from ..api.schemas import RooftopAnalysisResponse, ROIAnalysis
from typing import Optional, Dict, Any # Added for more flexible additional_metrics

# Constants (can be refined or made configurable later)
# Average Peak Sun Hours per day (conservative estimate, varies by location)
# For more accuracy, this could come from a location-specific database or user input.
AVG_PEAK_SUN_HOURS_PER_DAY = 4.5 
# System efficiency losses (inverter, wiring, dirt, temperature, etc.) - as a decimal
SYSTEM_LOSS_FACTOR = 0.85 # (i.e., 15% loss)
# CO2 emissions factor (kg CO2 per kWh from grid electricity)
# This varies significantly by region. Using a general US average.
# Source: EPA (e.g., eGRID data). This should be updated for specific regions.
KG_CO2_PER_KWH_GRID = 0.4 

def calculate_estimated_annual_energy_production_kwh(
    solar_potential_kw: float,
    sunlight_exposure_hours_avg_daily: Optional[float] = None
) -> float:
    """Calculates estimated annual energy production in kWh."""
    if solar_potential_kw <= 0:
        return 0.0
    
    # Use AI's sunlight exposure if available and valid, otherwise use a default
    daily_sun_hours = AVG_PEAK_SUN_HOURS_PER_DAY
    if sunlight_exposure_hours_avg_daily and sunlight_exposure_hours_avg_daily > 0:
        daily_sun_hours = sunlight_exposure_hours_avg_daily
        
    daily_energy_production_kwh = solar_potential_kw * daily_sun_hours
    annual_energy_production_kwh = daily_energy_production_kwh * 365 * SYSTEM_LOSS_FACTOR
    return round(annual_energy_production_kwh, 2)

def calculate_co2_emissions_saved_kg_annually(
    annual_energy_production_kwh: float
) -> float:
    """Calculates estimated CO2 emissions saved annually in kg."""
    if annual_energy_production_kwh <= 0:
        return 0.0
    co2_saved_kg = annual_energy_production_kwh * KG_CO2_PER_KWH_GRID
    return round(co2_saved_kg, 2)

def enhance_analysis_with_calculations(
    ai_response: RooftopAnalysisResponse
) -> RooftopAnalysisResponse:
    """
    Enhances the AI response with additional calculations.
    Modifies the ai_response object in place or returns a new one with enhancements.
    For now, let's add to a new field for additional metrics.
    """
    if not ai_response.additional_metrics:
        ai_response.additional_metrics = {}

    annual_energy_kwh = calculate_estimated_annual_energy_production_kwh(
        ai_response.solar_potential_kw,
        ai_response.sunlight_exposure_hours_avg_daily
    )
    ai_response.additional_metrics["estimated_annual_energy_production_kwh"] = annual_energy_kwh

    co2_saved_kg = calculate_co2_emissions_saved_kg_annually(annual_energy_kwh)
    ai_response.additional_metrics["estimated_co2_emissions_saved_kg_annually"] = co2_saved_kg
    
    # Potentially update ROI analysis if more detailed inputs become available
    # For example, if user provides local electricity rate:
    # if ai_response.roi_analysis and 'local_electricity_rate_usd_per_kwh' in ai_response.additional_metrics:
    #     new_savings = annual_energy_kwh * ai_response.additional_metrics['local_electricity_rate_usd_per_kwh']
    #     ai_response.roi_analysis.estimated_annual_savings_usd = round(new_savings, 2)
    #     # Recalculate payback period if cost is known and savings change

    return ai_response
