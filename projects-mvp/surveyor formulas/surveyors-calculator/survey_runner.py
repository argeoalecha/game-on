"""
Survey Calculator Runner - Main Entry Point
Compares Shoelace and DMD calculation methods for survey area computation
"""

import json
import logging
from typing import Dict, List
from shoelace_calculator import ShoelaceCalculator, ShoelaceVisualizer, calculate_lot_area_shoelace
from dmd_calculator import DMDCalculator, DMDVisualizer, calculate_lot_area_dmd
from shared_utilities import ValidationError, logger

# ============================================================================
# SURVEY RUNNER
# ============================================================================

class SurveyRunner:
    """Execute and compare survey calculations using multiple methods"""

    def __init__(self, bearings: List[str], distances: List[float], lot_name: str = "Unnamed Lot"):
        """
        Initialize the survey runner

        Args:
            bearings: List of bearing strings
            distances: List of distances in meters
            lot_name: Name/identifier for the lot
        """
        self.bearings = bearings
        self.distances = distances
        self.lot_name = lot_name
        self.shoelace_result = None
        self.dmd_result = None

    def run_all_methods(self) -> None:
        """Execute calculations using all available methods"""
        logger.info(f"Starting survey calculations for: {self.lot_name}")

        try:
            self.run_shoelace()
            self.run_dmd()
        except ValidationError as e:
            logger.error(f"Validation error: {e}")
            raise

    def run_shoelace(self) -> Dict:
        """
        Run Shoelace method calculation

        Returns:
            Dictionary with calculation results
        """
        logger.info("=" * 80)
        logger.info("EXECUTING SHOELACE METHOD")
        logger.info("=" * 80)

        self.shoelace_result = calculate_lot_area_shoelace(self.bearings, self.distances)
        return self.shoelace_result

    def run_dmd(self) -> Dict:
        """
        Run DMD method calculation

        Returns:
            Dictionary with calculation results
        """
        logger.info("=" * 80)
        logger.info("EXECUTING DMD METHOD")
        logger.info("=" * 80)

        self.dmd_result = calculate_lot_area_dmd(self.bearings, self.distances)
        return self.dmd_result

    def create_visualizations(self, output_dir: str = ".") -> None:
        """
        Create visualizations for both methods

        Args:
            output_dir: Directory to save visualizations
        """
        if not self.shoelace_result:
            raise ValidationError("Must run shoelace method first")
        if not self.dmd_result:
            raise ValidationError("Must run dmd method first")

        # Create Shoelace visualization
        shoelace_calc = ShoelaceCalculator()
        for bearing, distance in zip(self.bearings, self.distances):
            shoelace_calc.add_line(bearing, distance)
        shoelace_calc.calculate_coordinates()

        shoelace_viz = ShoelaceVisualizer(shoelace_calc)
        shoelace_file = f"{output_dir}/shoelace_{self.lot_name}.png"
        shoelace_viz.create_visualization(shoelace_file)

        # Create DMD visualization
        dmd_calc = DMDCalculator()
        for bearing, distance in zip(self.bearings, self.distances):
            dmd_calc.add_line(bearing, distance)
        dmd_calc.calculate_coordinates()

        dmd_viz = DMDVisualizer(dmd_calc)
        dmd_file = f"{output_dir}/dmd_{self.lot_name}.png"
        dmd_viz.create_visualization(dmd_file)

        logger.info(f"Visualizations created successfully")

    def print_summary(self) -> None:
        """Print comparison summary of both methods"""
        if not self.shoelace_result or not self.dmd_result:
            raise ValidationError("Must run all methods first")

        print("\n" + "=" * 100)
        print(f"SURVEY ANALYSIS SUMMARY - {self.lot_name}")
        print("=" * 100)

        print("\n" + "─" * 100)
        print("SHOELACE METHOD")
        print("─" * 100)
        self._print_results(self.shoelace_result)

        print("\n" + "─" * 100)
        print("DMD METHOD")
        print("─" * 100)
        self._print_results(self.dmd_result)

        print("\n" + "─" * 100)
        print("COMPARISON & VERIFICATION")
        print("─" * 100)
        self._print_comparison()

    def _print_results(self, result: Dict) -> None:
        """Print detailed results for a method"""
        print(f"\nMethod: {result['method']}")
        print(f"\n  AREA CALCULATIONS:")
        print(f"    • {result['area_m2']:>12,.2f} m²")
        print(f"    • {result['area_hectares']:>12.6f} hectares")
        print(f"    • {result['area_acres']:>12.6f} acres")
        print(f"    • {result['area_sqft']:>12,.2f} ft²")

        print(f"\n  POLYGON PROPERTIES:")
        print(f"    • Perimeter: {result['perimeter_m']:.2f} m")
        print(f"    • Sides: {result['num_sides']}")
        print(f"    • Vertices: {result['num_vertices']}")

        print(f"\n  CLOSURE ANALYSIS:")
        print(f"    • Linear Error: {result['closure_error_m']:.4f} m")
        print(f"    • Error X: {result['closure_error_x']:+.4f} m")
        print(f"    • Error Y: {result['closure_error_y']:+.4f} m")
        print(f"    • Precision: {result['relative_precision']}")
        print(f"    • Grade: {result['precision_grade']}")
        print(f"    • Status: {result['closure_status']}")

        print(f"\n  QUALITY METRICS:")
        print(f"    • General Survey: {'✓ Acceptable' if result['acceptable_general'] else '✗ Not Acceptable'}")
        print(f"    • Property Survey: {'✓ Acceptable' if result['acceptable_property'] else '✗ Not Acceptable'}")

    def _print_comparison(self) -> None:
        """Print comparison between methods"""
        area_diff = abs(self.shoelace_result['area_m2'] - self.dmd_result['area_m2'])
        area_diff_pct = (area_diff / self.shoelace_result['area_m2']) * 100 if self.shoelace_result['area_m2'] > 0 else 0

        print(f"\nArea Difference: {area_diff:.4f} m² ({area_diff_pct:.4f}%)")
        print(f"  • Shoelace: {self.shoelace_result['area_m2']:.2f} m²")
        print(f"  • DMD: {self.dmd_result['area_m2']:.2f} m²")

        if area_diff < 0.01:
            print("\n✓ Methods produce identical results (excellent verification)")
        elif area_diff < 0.1:
            print("\n✓ Methods produce nearly identical results (good verification)")
        elif area_diff < 1.0:
            print("\n⚠ Methods produce similar results (acceptable verification)")
        else:
            print("\n✗ Significant difference between methods (review calculations)")

    def export_results_json(self, output_file: str = "survey_results.json") -> None:
        """
        Export results to JSON file

        Args:
            output_file: Output filename
        """
        if not self.shoelace_result or not self.dmd_result:
            raise ValidationError("Must run all methods first")

        results = {
            'lot_name': self.lot_name,
            'input_data': {
                'bearings': self.bearings,
                'distances': self.distances
            },
            'shoelace_method': self.shoelace_result,
            'dmd_method': self.dmd_result,
            'comparison': {
                'area_difference_m2': abs(self.shoelace_result['area_m2'] - self.dmd_result['area_m2']),
                'area_difference_pct': (abs(self.shoelace_result['area_m2'] - self.dmd_result['area_m2']) /
                                       self.shoelace_result['area_m2'] * 100) if self.shoelace_result['area_m2'] > 0 else 0
            }
        }

        with open(output_file, 'w') as f:
            json.dump(results, f, indent=2)

        logger.info(f"Results exported to: {output_file}")


# ============================================================================
# EXAMPLE USAGE
# ============================================================================

def main():
    """Main entry point with example survey data"""

    # LOT 715s-C-1 data (from original survey documents)
    bearings = [
        "S 45°05' E",   # Line 1-2
        "S 38°41' W",   # Line 2-3
        "N 58°17' W",   # Line 3-4
        "N 48°53' W",   # Line 4-5
        "N 48°29' E"    # Line 5-1
    ]

    distances = [
        41.10,   # m
        30.88,   # m
        17.51,   # m
        28.47,   # m
        36.60    # m
    ]

    # Create and run survey
    runner = SurveyRunner(bearings, distances, lot_name="LOT_715s-C-1")
    runner.run_all_methods()

    # Print summary
    runner.print_summary()

    # Export results
    runner.export_results_json("LOT_715s-C-1_results.json")

    # Create visualizations
    runner.create_visualizations()


if __name__ == "__main__":
    main()
