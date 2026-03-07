"""
Hardcoded country cost-of-living data.
Source: Numbeo 2024 mid-range estimates for a single person (including rent).
These values can be updated at any time — they are the only change needed to
refresh the country comparison feature.
"""

from app.schemas.calculator import CountryCode

COUNTRY_DATA: dict[CountryCode, dict] = {
    CountryCode.usa: {
        "name": "United States",
        "annual_cost": 48000,
    },
    CountryCode.brazil: {
        "name": "Brazil",
        "annual_cost": 12000,
    },
    CountryCode.thailand: {
        "name": "Thailand",
        "annual_cost": 13200,
    },
    CountryCode.portugal: {
        "name": "Portugal",
        "annual_cost": 20400,
    },
    CountryCode.mexico: {
        "name": "Mexico",
        "annual_cost": 15600,
    },
}
