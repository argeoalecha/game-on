# Surveyor's Calculator - Integrated Notebook

## Overview

The **Surveyor's Calculator** is a comprehensive Python-based tool for calculating land survey areas using two independent mathematical methods: the **Shoelace Formula** and the **DMD (Double Meridian Distance) Method**. This integrated system allows surveyors and engineers to verify area calculations and assess survey precision.

## Features

- ✅ **Dual Calculation Methods** - Shoelace and DMD methods for independent verification
- ✅ **Multiple Data Input Formats** - CSV, Excel, manual entry, or data pasting
- ✅ **Comprehensive Analysis** - Closure errors, precision grades, and quality metrics
- ✅ **Area Unit Conversions** - Calculate in m², hectares, acres, and square feet
- ✅ **Visual Comparisons** - Charts comparing both calculation methods
- ✅ **Export Capabilities** - Results in JSON and CSV formats
- ✅ **Batch Processing** - Process multiple survey files simultaneously
- ✅ **Professional Documentation** - Detailed bearing format guide and examples

## Quick Start

1. **Open the notebook:**
   ```bash
   jupyter notebook Surveyors_Calculator_Notebook.ipynb
   ```

2. **Run Section 1 & 2:** Install dependencies and import libraries

3. **Load your data (Section 3):** Choose from CSV, Excel, paste, or manual entry

4. **Run calculations (Section 5):** Execute both Shoelace and DMD methods

5. **View results (Sections 6-8):** Comprehensive analysis, comparisons, and visualizations

6. **Export results (Section 9):** Save results as JSON and CSV files

## Data Format

Your survey data must follow this structure:

### CSV Format
```
Lines,Bearings,Distances
1-2,S 45°05' E,33.28
2-3,S 46°29' W,36.60
3-4,S 48°53' E,28.47
4-5,S 58°17' E,17.51
```

### Required Columns
- **Lines:** Line segment identifier (e.g., "1-2", "2-3")
- **Bearings:** Survey bearing in format: `[Direction] [Degrees]°[Minutes]' [Direction]`
- **Distances:** Distance in meters (numeric)

### Bearing Format Requirements
Bearings must follow the quadrant bearing system:
- **N xxx° E** → Northeast (0° to 90°)
- **S xxx° E** → Southeast (0° to 90°)
- **S xxx° W** → Southwest (0° to 90°)
- **N xxx° W** → Northwest (0° to 90°)

**Examples:**
- `S 45°05' E` → Southeast, 45 degrees 5 minutes from South
- `N 54°11' W` → Northwest, 54 degrees 11 minutes from North

## Notebook Sections

### Section 1: Install Dependencies
Checks and installs required packages (pandas, matplotlib, numpy, openpyxl)

### Section 2: Import Libraries
Loads all necessary Python libraries and the SurveyRunner class

### Section 3: Data Input Options
Four methods to load survey data:
- CSV file import
- Excel file import
- Paste CSV-formatted data
- Manual DataFrame creation

### Section 4: Data Validation
Validates data structure before processing

### Section 5: Run Calculations
Executes both survey methods using integrated SurveyRunner

### Section 6: Results Summary
Displays comprehensive output from both calculation methods

### Section 7: Comparison Table
Creates structured comparison of Shoelace vs DMD results

### Section 8: Visualizations
Generates 2x2 chart grid with area comparison, unit conversion, closure errors, and statistics

### Section 9: Export Results
Saves results in JSON and CSV formats

### Section 10-12: Advanced Features
- Input data reference
- Bearing format guide
- Batch processing examples

## Calculation Methods

### Shoelace Formula
Mathematical formula for polygon area calculation based on vertex coordinates.

**Advantages:**
- Well-established surveying method
- Mathematically proven
- Fast computation

### DMD Method (Double Meridian Distance)
Calculates area using meridian distances as independent verification.

**Advantages:**
- Independent verification approach
- Different mathematical methodology
- Useful for validation

## Output Files

### JSON Export
Contains complete calculation results including all areas, vertices, and closure analysis.
**Filename pattern:** `{lot_name}_results.json`

### CSV Export
Summary of key metrics for both methods.
**Filename pattern:** `{lot_name}_results.csv`

### Visualizations
PNG images automatically generated:
- Shoelace method visualization
- DMD method visualization

**Filename pattern:** `shoelace_{lot_name}.png`, `dmd_{lot_name}.png`

## Sample Data

The included `LOT_sample.csv` contains an 8-sided polygon survey:

| Line | Bearing | Distance |
|------|---------|----------|
| 1-2 | S 45°05' E | 33.28 m |
| 2-3 | S 46°29' W | 36.60 m |
| 3-4 | S 48°53' E | 28.47 m |
| 4-5 | S 58°17' E | 17.51 m |
| 5-6 | S 38°41' W | 36.79 m |
| 6-7 | N 54°11' W | 20.00 m |
| 7-8 | N 46°20' W | 63.99 m |
| 8-1 | N 46°30' E | 71.86 m |

**Expected Results:**
- Area: ~4,091.6 m²
- Closure Error: 0.0088 m
- Precision Grade: Engineering Grade (Excellent)

## Project Files

```
surveyor formulas/
├── Surveyors_Calculator_Notebook.ipynb    # Main interactive notebook
├── LOT_sample.csv                         # Sample survey data
├── shoelace_LOT_sample.png               # Shoelace visualization
├── dmd_LOT_sample.png                    # DMD visualization
├── SURVEYOR_CALCULATOR_README.md         # This documentation
└── surveyors-calculator/
    ├── survey_runner.py                  # Core orchestration class
    └── [supporting modules]
```

## Troubleshooting

### FileNotFoundError
- **Issue:** "No such file or directory"
- **Solution:** Ensure CSV file is in the current working directory

### ValueError: could not convert string to float
- **Issue:** Distances contain non-numeric values
- **Solution:** Verify distances are numbers only

### Missing column error
- **Issue:** Required columns not found
- **Solution:** Check CSV column headers match exactly (case-sensitive)

### Invalid bearing format
- **Issue:** Bearing parsing fails
- **Solution:** Ensure format is exactly: `[Dir] [Degrees]°[Minutes]' [Dir]`

## Performance

- **Survey size:** Handles polygons up to 1000+ sides efficiently
- **Calculation time:** < 1 second for typical surveys
- **Batch processing:** Can process 100+ survey files in < 30 seconds

## Version History

### Version 1.0 (Current)
- ✅ Integrated Shoelace and DMD methods
- ✅ Complete data validation
- ✅ Multi-format export (JSON, CSV)
- ✅ Batch processing capability
- ✅ Comprehensive visualization
- ✅ Professional documentation

---

**Last Updated:** December 2, 2025
