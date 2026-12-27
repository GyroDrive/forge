# FORGE — Personal Fitness

## Application Feature Checklist

- Version: 6.0 — Mobile Edition
- Updated: December 27, 2026
- Base application: Workout-updated (5).html
- Deployment target: GitHub Pages
- Application type: Progressive Web App
- Storage: Browser Local Storage
- Offline support: Service Worker and Cache Storage
- Primary platforms: iPhone Safari and desktop browsers

## Status Key

- ✅ Implemented in supplied source
- 🟡 Partial implementation or limitations
- 🔵 Implemented or requested, pending verification
- ⬜ Future development
- 🐛 Known issue or potential defect
- 🔒 Requires approval before implementation

Implementation does not represent independent device testing.

---

# 1. Version 6 Architecture

- ✅ Main application launcher: index.html
- ✅ Existing Version 5 application: forge.html
- ✅ Application manifest: manifest.json
- ✅ Service worker: sw.js
- ✅ PNG icon generation utility
- ✅ Mobile compatibility stylesheet
- ✅ Existing Version 5 storage key compatibility
- ✅ Runtime application source validation
- ✅ Application version indicator
- 🔵 Verify deployment on GitHub Pages
- 🔵 Verify loading on iPhone Safari
- 🔵 Verify standalone application launch
- 🔵 Verify desktop browser operation
- 🟡 Launcher requires the matching Version 5 source
- ⬜ Consolidate application into maintainable source modules

# 2. First-Time Setup

- ✅ Personalization preference
- ✅ Primary fitness goal
- ✅ Workout frequency
- ✅ Workout location
- ✅ Automatic starter plan
- ✅ Local preference storage
- ✅ Edit preferences in Settings
- ✅ Restore navigation after setup
- ✅ Backup import during first-time setup
- 🟡 Exercise selection personalization
- ⬜ Experience level
- ⬜ Available equipment
- ⬜ Preferred workout duration
- ⬜ Injury and exercise restrictions
- ⬜ Preferred training days

# 3. Dashboard

- ✅ Dashboard landing page
- ✅ Today's body-weight entry
- ✅ Total saved workouts
- ✅ Weekly saved workout count
- ✅ Total completed sets
- ✅ Nutrition profile status
- ✅ Today's planned workout
- ✅ Start planned workout
- ✅ Workout logging shortcut
- ✅ Workout plan shortcut
- ✅ Nutrition diary shortcut
- ⬜ Today's calories consumed
- ⬜ Remaining daily calories
- ⬜ Macro progress
- ⬜ Water progress
- ⬜ Workout streak
- ⬜ Recent personal records
- ⬜ Weekly completion percentage
- ⬜ Body-weight trend summary

# 4. Workout Plan

## Automatic Generation

- ✅ Three-day full-body split
- ✅ Four-day upper/lower split
- ✅ Five-day upper/lower and push/pull/legs
- ✅ Six-day push/pull/legs
- ✅ Variable-week fallback plan
- ✅ Generate fresh workout plan
- ✅ Muscle-group assignments
- ✅ Store generated plans
- ✅ Refresh after relevant preference changes
- 🟡 Generic muscle-group exercise placeholders
- ⬜ Actual exercise library
- ⬜ Goal-specific exercise selection
- ⬜ Equipment-specific exercise selection
- ⬜ Recommended sets and repetitions
- ⬜ Recommended starting weights
- ⬜ Exercise rotation
- ⬜ Progressive overload
- ⬜ Recovery-based recommendations

## Customization

- ⬜ Replace exercises permanently
- ⬜ Reorder exercises
- ⬜ Add permanent custom exercises
- ⬜ Remove permanent exercises
- ⬜ Customize prescribed sets and reps
- ⬜ Customize rest periods
- ⬜ Reschedule workout days
- ⬜ Multiple saved plans
- ⬜ Preferred workout split selection

# 5. Workout Calendar

- ✅ Monday-start weekly calendar
- ✅ Seven-day display
- ✅ Planned workouts
- ✅ Rest days
- ✅ Muscle groups
- ✅ Planned exercise labels
- ✅ Previous and next week
- ✅ Start workout from calendar
- ✅ Three initial sets per planned exercise
- ✅ Saved workout indicators
- ✅ Reopen saved workouts
- ✅ Individual calendar-date weight entries
- ✅ Prevent duplicate planned workout starts
- ✅ Prevent duplicate planned workout saves
- 🟡 Saved versus fully completed status
- ⬜ Monthly calendar
- ⬜ Reschedule workouts
- ⬜ Skip workouts
- ⬜ Move missed workouts
- ⬜ Calendar completion percentages
- ⬜ Highlight personal-record days

# 6. Workout Logging

- ✅ Custom workout creation
- ✅ Workout name
- ✅ Workout date
- ✅ Optional body weight
- ✅ Add and remove exercises
- ✅ Add and remove sets
- ✅ Weight in pounds
- ✅ Repetitions
- ✅ Completed set checkboxes
- ✅ Save workouts
- ✅ Edit workouts
- ✅ Delete workouts
- ✅ Repeat previous workouts
- ✅ Correct set numbering
- ✅ Recalculate numbering after removal
- ✅ Change body-weight value when workout date changes
- ✅ Validate completed set repetitions
- ✅ Preserve original workout creation timestamp
- ✅ Record workout modification timestamp
- ✅ Unsaved change navigation confirmation
- 🟡 Browser-close confirmation depends on browser behavior
- ⬜ Automatic draft saving
- ⬜ Start workout timer
- ⬜ Finish workout button
- ⬜ Pause and resume
- ⬜ Exercise notes
- ⬜ Workout notes
- ⬜ Previous performance during logging
- ⬜ Suggested working weights
- ⬜ Warm-up sets
- ⬜ Drop sets
- ⬜ Supersets
- ⬜ Rest timer
- ⬜ Rest timer notifications
- ⬜ Workout duration
- ⬜ Total training volume

# 7. Workout History

- ✅ Saved workout list
- ✅ Date sorting
- ✅ Exercise count
- ✅ Completed set display
- ✅ Edit previous workouts
- ✅ Delete confirmation
- ✅ Repeat workout structure
- ✅ Preserve history during plan regeneration
- ⬜ Search workout history
- ⬜ Date filters
- ⬜ Exercise filters
- ⬜ Muscle-group filters
- ⬜ Total training volume
- ⬜ Workout comparisons
- ⬜ Weekly reports
- ⬜ Monthly reports
- ⬜ Yearly reports

# 8. Body-Weight Tracking

- ✅ Dashboard weight entry
- ✅ Calendar weight entry
- ✅ Workout log weight entry
- ✅ Date-based storage
- ✅ Edit existing entries
- ✅ Prevent duplicate dates
- ✅ Line chart
- ✅ Individual weigh-in points
- ✅ Correct inclusive chart ranges
- ✅ Date-proportional point spacing
- ✅ Seven-day range
- ✅ Thirty-day range
- ✅ Ninety-day range
- ✅ One-hundred-eighty-day range
- ✅ Three-hundred-sixty-five-day range
- ⬜ All-time range
- ⬜ Custom dates
- ⬜ Delete individual weigh-ins
- ⬜ Starting weight
- ⬜ Goal line
- ⬜ Total weight change
- ⬜ Weekly average change
- ⬜ Seven-day moving average
- ⬜ Highest and lowest weight
- ⬜ Goal progress
- ⬜ Body-fat percentage
- ⬜ Body measurements
- ⬜ Progress pictures

# 9. Personal Records

- ✅ Personal records page
- ✅ Heaviest completed weighted set
- ✅ Exercise name grouping
- ✅ Record date
- ✅ Ignore incomplete sets
- ✅ Ignore invalid weight or repetition values
- ⬜ Personal-record notifications
- ⬜ Estimated one-repetition maximum
- ⬜ Maximum repetition record
- ⬜ Exercise volume record
- ⬜ Workout volume record
- ⬜ Exercise progress charts
- ⬜ Strength progress percentages
- ⬜ Personal-record history

# 10. Nutrition Profile

- ✅ Separate nutrition setup
- ✅ Adult age entry
- ✅ Formula setting
- ✅ Height in feet and inches
- ✅ Current weight
- ✅ Goal weight
- ✅ Weekly weight-change goal
- ✅ Activity level
- ✅ Estimated BMR
- ✅ Estimated TDEE
- ✅ Estimated calorie target
- ✅ Estimated protein target
- ✅ Estimated carbohydrate target
- ✅ Estimated fat target
- ✅ Editable calorie and macro targets
- ✅ Profile storage
- ✅ Profile editing
- ✅ Profile target recalculation
- ✅ Optional preservation of custom targets
- ✅ Preserve zero macro targets
- 🟡 Estimates are not individualized medical recommendations
- ⬜ Synchronize body-weight history
- ⬜ Custom macro percentage distribution
- ⬜ Personalized micronutrient targets
- ⬜ Training-day and rest-day targets

# 11. Nutrition Energy Summary

- ✅ Consumed energy ring
- ✅ Expenditure energy ring
- ✅ Remaining energy ring
- ✅ Energy progress bar
- ✅ Protein progress bar
- ✅ Net carbohydrate progress bar
- ✅ Fat progress bar
- ✅ Consumed and target amounts
- ✅ Completion percentages
- ✅ Update after adding foods
- ✅ Update after deleting foods
- ✅ Incomplete calorie data warnings
- ✅ Partial nutrient total indicators
- 🟡 Expenditure uses baseline estimates
- ⬜ Exercise energy expenditure
- ⬜ Additional activity calories
- ⬜ Optional exercise-calorie adjustments
- ⬜ Target overage warning

# 12. Nutrition Diary

- ✅ Daily food diary
- ✅ Previous and next date
- ✅ Return to today
- ✅ Local food storage
- ✅ Delete foods with confirmation
- ✅ Daily nutrition totals
- ✅ Meal calorie totals
- ✅ Individual food macro display
- ✅ Food source
- ✅ Serving amounts
- ✅ Serving count
- ✅ Barcode display when available
- ✅ Uncategorized
- ✅ Breakfast
- ✅ Lunch
- ✅ Dinner
- ✅ Snacks
- ⬜ Custom meals
- ⬜ Reorder meals
- ⬜ Move foods between meals
- ⬜ Edit diary foods
- ⬜ Copy food to another date
- ⬜ Copy complete meals
- ⬜ Copy an entire day
- ⬜ Save meals
- ⬜ Recent foods
- ⬜ Favorite foods
- ⬜ Recipe builder

# 13. Food Database Search

- ✅ Search by food name
- ✅ Search by brand
- ✅ Open Food Facts integration
- ✅ USDA FoodData Central integration
- ✅ Combined database searching
- ✅ Product name
- ✅ Product brand
- ✅ Data source
- ✅ Barcode display
- ✅ Missing barcode label
- ✅ Restore leading zero in 11-digit barcode display
- ✅ Serving-size display when available
- ✅ Calories per serving or per 100 g
- ✅ Product selection
- ✅ Live nutrition preview
- ✅ Search using Enter
- ✅ Request timeouts
- ✅ Stale search response protection
- ✅ Basic exact-name prioritization
- 🟡 Duplicate removal within each database
- 🟡 Product coverage varies
- 🟡 Third-party nutrition data requires verification
- ⬜ Product images
- ⬜ Cross-database duplicate removal
- ⬜ Search history
- ⬜ Recently selected products
- ⬜ Personal food database

# 14. Barcode Scanning

- ✅ ZXing browser integration
- ✅ Manual barcode entry
- ✅ Barcode digit cleaning
- ✅ Check-digit validation for supported GTIN lengths
- ✅ Open Food Facts barcode lookup
- ✅ USDA barcode lookup
- ✅ Exact normalized barcode comparison
- ✅ Alternative leading-zero formats
- ✅ USDA lookup limit of 50 results
- ✅ Barcode display in search results
- ✅ Barcode display in selected-food preview
- ✅ Barcode display in diary
- ✅ Camera stop control
- ✅ Camera permission error messages
- ✅ Manual fallback
- ✅ Camera cleanup on navigation
- ✅ Camera cleanup when page is hidden
- ✅ Version 6 on-demand scanner loading
- ✅ Version 6 rear-camera preference
- 🔵 Verify camera permission on iPhone
- 🔵 Verify scanner dependency availability
- 🔵 Verify physical barcode scanning
- 🟡 Online database availability required
- ⬜ Saved barcode products
- ⬜ Remember corrected product matches
- ⬜ Personal barcode database
- ⬜ Manual barcode assignment
- ⬜ Highlight exact barcode matches

## Barcode Regression Test

Product: Quaker Caramel Rice Cakes

Reported barcode: 030000169100

- 🐛 Previously reported unsuccessful barcode lookup
- ✅ Previously found by product name
- ✅ Barcode display implemented
- ✅ USDA search result limit increased
- ✅ Alternative barcode formats implemented
- 🔵 Verify barcode directly against the package
- 🔵 Confirm check digit
- 🔵 Retest lookup on iPhone
- 🔵 Confirm matching product
- 🔵 Verify serving information
- 🔵 Verify package nutrition values

# 15. Automatic Serving Sizes

- ✅ Read USDA serving-size information
- ✅ Read Open Food Facts serving-size information
- ✅ Display serving description
- ✅ Automatically populate known serving grams
- ✅ Serving count input
- ✅ Default serving count of one
- ✅ Fractional serving counts
- ✅ Multiple servings
- ✅ Manual serving-size correction
- ✅ Automatic total grams
- ✅ Automatic energy scaling
- ✅ Automatic protein scaling
- ✅ Automatic carbohydrate scaling
- ✅ Automatic fat scaling
- ✅ Automatic micronutrient scaling
- ✅ Live nutritional preview
- ✅ Display serving count in diary
- ✅ Identify unknown serving sizes
- ✅ Manual gram fallback
- ✅ Avoid treating unknown serving sizes as 100 g
- ✅ Avoid unsupported automatic volume conversions
- 🔵 Verify calculations against physical nutrition labels
- 🟡 Database serving-size coverage varies

## Calculation Regression Example

Illustrative values only:

- Product serving: 15 g
- Energy per 100 g: 400 kcal
- Servings consumed: 3
- Expected total weight: 45 g
- Expected total energy: 180 kcal

# 16. Manual Food Entry

- ✅ Food name
- ✅ Meal category
- ✅ Serving amount
- ✅ Serving unit
- ✅ Separate serving count
- ✅ Fractional servings
- ✅ Calories per serving
- ✅ Protein per serving
- ✅ Carbohydrates per serving
- ✅ Fat per serving
- ✅ Optional detailed nutrition
- ✅ Collapsible nutrient inputs
- ✅ Preserve missing values
- ✅ Automatic net carbohydrate calculation
- ✅ Live manual nutrition preview
- ✅ Save manual food entries

## Supported Units

- ✅ Grams
- ✅ Kilograms
- ✅ Ounces
- ✅ Pounds
- ✅ Teaspoons
- ✅ Tablespoons
- ✅ Cups
- ✅ Milliliters
- ✅ Fluid ounces
- ✅ Pieces
- ✅ Servings

## Future Features

- ⬜ Save reusable custom foods
- ⬜ Edit custom foods
- ⬜ Delete custom foods
- ⬜ Custom food barcodes
- ⬜ Custom food brands
- ⬜ Automatic measurement conversions
- ⬜ Food-specific density conversions
- ⬜ Nutrition label image recognition

# 17. Detailed Nutrient Tracking

- ✅ Daily totals
- ✅ Reference targets where available
- ✅ Progress percentages
- ✅ Progress bars
- ✅ Missing nutrient identification
- ✅ Partial total indicators
- ✅ Collapsible categories
- ✅ Categories collapsed by default
- ✅ Manual nutrient inputs
- 🟡 Database nutrient availability varies

## General

- ✅ Energy
- ✅ Alcohol
- ✅ Caffeine
- ✅ Oxalate
- ✅ Phytate
- ✅ Water

## Carbohydrates

- ✅ Total carbohydrates
- ✅ Net carbohydrates
- ✅ Fiber
- ✅ Insoluble fiber
- ✅ Soluble fiber
- ✅ Starch
- ✅ Total sugars
- ✅ Added sugars

## Lipids

- ✅ Total fat
- ✅ Monounsaturated fat
- ✅ Polyunsaturated fat
- ✅ Omega-3
- ✅ ALA
- ✅ DHA
- ✅ EPA
- ✅ Omega-6
- ✅ AA
- ✅ LA
- ✅ Saturated fat
- ✅ Trans fat
- ✅ Cholesterol

## Protein and Amino Acids

- ✅ Protein
- ✅ Cystine
- ✅ Histidine
- ✅ Isoleucine
- ✅ Leucine
- ✅ Lysine
- ✅ Methionine
- ✅ Phenylalanine
- ✅ Threonine
- ✅ Tryptophan
- ✅ Tyrosine
- ✅ Valine

## Vitamins

- ✅ B1 — Thiamine
- ✅ B2 — Riboflavin
- ✅ B3 — Niacin
- ✅ B5 — Pantothenic acid
- ✅ B6 — Pyridoxine
- ✅ B12 — Cobalamin
- ✅ Folate
- ✅ Vitamin A
- ✅ Vitamin C
- ✅ Vitamin D
- ✅ Vitamin E
- ✅ Vitamin K

## Minerals

- ✅ Calcium
- ✅ Copper
- ✅ Iron
- ✅ Magnesium
- ✅ Manganese
- ✅ Phosphorus
- ✅ Potassium
- ✅ Selenium
- ✅ Sodium
- ✅ Zinc

# 18. Water Tracking

- ✅ Daily water tracking
- ✅ Fluid-ounce display
- ✅ Default 64 fl oz target
- ✅ Custom water target
- ✅ Add 8 fl oz
- ✅ Add 16 fl oz
- ✅ Reset daily water
- ✅ Progress bar
- ✅ Date-based storage
- ⬜ Custom water amounts
- ⬜ Remove individual entries
- ⬜ Water history
- ⬜ Progress graph
- ⬜ Reminders
- ⬜ Metric measurement support

# 19. Nutrition Reports

- ⬜ Weekly calorie averages
- ⬜ Monthly calorie averages
- ⬜ Calorie history
- ⬜ Protein history
- ⬜ Carbohydrate history
- ⬜ Fat history
- ⬜ Micronutrient history
- ⬜ Goal completion history
- ⬜ Calories compared with weight changes
- ⬜ Weekly reports
- ⬜ Monthly reports
- ⬜ Nutrition consistency

# 20. Settings

- ✅ Edit workout preferences
- ✅ Edit nutrition profile
- ✅ Optional USDA API key
- ✅ Revert to USDA demo key
- ✅ Local storage information
- ✅ Application version
- ✅ Network status
- ✅ Offline cache status
- ✅ Export backup
- ✅ Import backup
- ✅ Check for updates
- ⬜ Measurement preferences
- ⬜ Theme customization
- ⬜ Notification preferences
- ⬜ Reset workout preferences
- ⬜ Reset nutrition preferences
- ⬜ Delete all data with confirmation

# 21. Mobile Interface

- ✅ Dark theme
- ✅ FORGE branding
- ✅ Responsive desktop layout
- ✅ Responsive mobile layout
- ✅ Desktop sidebar
- ✅ Mobile navigation
- ✅ Seven primary navigation pages
- ✅ Circular energy indicators
- ✅ Collapsible nutrition categories
- ✅ Notification messages
- ✅ Confirmation prompts
- ✅ Larger mobile controls
- ✅ Minimum 16px mobile form text
- ✅ Safe-area adjustments
- ✅ Narrow-screen nutrition improvements
- ✅ Mobile workout set layout improvements
- ✅ Version 6 startup screen
- ✅ Startup error display
- ✅ Retry button
- 🔵 Verify small iPhone layout
- 🔵 Verify larger iPhone layout
- 🔵 Verify landscape orientation
- 🔵 Verify keyboard overlap

# 22. Progressive Web Application

- ✅ Web application manifest
- ✅ Standalone display preference
- ✅ iPhone web application metadata
- ✅ Home Screen icon configuration
- ✅ Core application offline caching
- ✅ Version-specific cache name
- ✅ Old cache cleanup
- ✅ Update detection
- ✅ Update notification
- ✅ User-controlled update activation
- ✅ Manual update check
- ✅ Offline fallback message
- ✅ Relative paths for GitHub Pages
- 🔵 Verify hosted installation
- 🔵 Verify offline reopening
- 🔵 Verify update notification
- 🔵 Verify iPhone Home Screen icon
- 🟡 Offline cache requires successful first installation
- 🟡 Online food databases require internet access
- ⬜ Local offline food database
- ⬜ Offline barcode product history

# 23. Data Protection

- ✅ Browser storage availability test
- ✅ Existing application storage key names
- ✅ Local storage failure notifications
- ✅ JSON data export
- ✅ JSON backup import
- ✅ Backup structure validation
- ✅ Restore confirmation
- ✅ Workout count before restoration
- ✅ Food count before restoration
- ✅ Weight count before restoration
- ✅ Attempt rollback on restoration failure
- ✅ Exclude USDA API key from backup
- ✅ Import from first-time setup
- 🟡 Restore replaces existing records rather than merging
- 🟡 Data remains local to browser storage
- 🟡 Backups are not encrypted
- 🟡 Existing local-file records do not transfer automatically
- 🔵 Verify export and import on iPhone
- 🔵 Verify backup restoration on a second device
- ⬜ Automated backup reminders
- ⬜ Encrypted backups
- ⬜ Merge imported records
- 🔒 Cloud storage
- 🔒 Account authentication
- 🔒 Cross-device synchronization

# 24. Version 5 Bug Fixes Retained

- ✅ USDA 100 g nutrition scaling
- ✅ Open Food Facts nutrient unit conversion
- ✅ Barcode response handling
- ✅ Barcode normalization
- ✅ Barcode check-digit validation
- ✅ Preserve missing nutrient information
- ✅ Manual serving multiplication
- ✅ Live serving preview
- ✅ Product calorie basis labels
- ✅ Nutrition estimate recalculation
- ✅ Navigation restoration after setup
- ✅ Set numbering
- ✅ Date-specific workout body weight
- ✅ Duplicate planned workout prevention
- ✅ Body-weight chart boundaries
- ✅ Date-based chart spacing
- ✅ Workout preference plan regeneration
- ✅ Scanner cleanup
- ✅ Additional unsaved workout protection
- ✅ Mobile nutrient layout
- ✅ Storage write error reporting
- ✅ Preserve zero macro targets
- ✅ Diary barcode display

# 25. Version 6 Known Issues and Limitations

- 🐛 Teams attachment preview is not a supported application launch method
- 🟡 GitHub Pages hosting required for intended deployment
- 🟡 Camera permission and HTTPS required
- 🟡 Remote barcode scanner library requires connectivity
- 🟡 Browser data may be cleared or evicted
- 🟡 Different devices have separate local storage
- 🟡 Existing local HTML storage is separate from hosted storage
- 🟡 Automatic updates require a service worker version increment
- 🟡 Browser compatibility requires modern JavaScript support
- 🟡 No independent physical iPhone testing completed
- 🟡 No cloud synchronization
- 🟡 No authentication
- 🟡 No application-level encryption
- 🟡 Backup files must be stored privately
- 🟡 Third-party script access must be considered before production use

# 26. Version 6 Acceptance Testing

## Installation

- 🔵 Open published address in Safari
- 🔵 Confirm startup screen
- 🔵 Complete first-time setup
- 🔵 Confirm dashboard opens
- 🔵 Add to Home Screen
- 🔵 Launch from icon
- 🔵 Confirm all navigation buttons respond

## Workouts

- 🔵 Start a planned workout
- 🔵 Enter weights and repetitions
- 🔵 Complete individual sets
- 🔵 Save workout
- 🔵 Reopen saved workout
- 🔵 Edit workout
- 🔵 Confirm personal record
- 🔵 Confirm calendar indicator

## Nutrition

- 🔵 Complete nutrition profile
- 🔵 Search by food name
- 🔵 Search by barcode
- 🔵 Allow camera permission
- 🔵 Scan a physical product
- 🔵 Verify manufacturer serving
- 🔵 Test half a serving
- 🔵 Test multiple servings
- 🔵 Verify manual food addition
- 🔵 Verify nutrient totals
- 🔵 Verify water tracking

## Data and Offline

- 🔵 Export a test backup
- 🔵 Confirm JSON file exists
- 🔵 Restore test backup
- 🔵 Confirm saved data after reload
- 🔵 Confirm offline cache ready
- 🔵 Enable airplane mode
- 🔵 Reopen installed application
- 🔵 Save a test workout offline
- 🔵 Reconnect to internet
- 🔵 Confirm offline records remain
- 🔵 Test an application update

# 27. Suggested Development Roadmap

## Version 6.1 — Stabilization

- ⬜ Resolve physical iPhone testing issues
- ⬜ Improve startup recovery
- ⬜ Validate nutrition calculations
- ⬜ Validate barcode scanning
- ⬜ Add automatic workout draft saving
- ⬜ Improve backup reminders
- ⬜ Reduce dependence on third-party scripts

## Version 6.2 — Workout Intelligence

- ⬜ Exercise library
- ⬜ Personalized exercise generation
- ⬜ Workout customization
- ⬜ Rest timers
- ⬜ Previous exercise performance
- ⬜ Progressive overload suggestions
- ⬜ Training volume

## Version 6.3 — Nutrition Improvements

- ⬜ Favorite foods
- ⬜ Recently eaten foods
- ⬜ Custom foods
- ⬜ Food editing
- ⬜ Meal copying
- ⬜ Recipe builder
- ⬜ Nutrition history graphs

## Version 7.0 — Optional Cloud Features

- 🔒 Secure user accounts
- 🔒 Cross-device synchronization
- 🔒 Cloud backup
- 🔒 Automatic restoration
- 🔒 Privacy and access controls
- 🔒 Database architecture
- 🔒 Account deletion and data export

Cloud features require separate architectural review and approval.
