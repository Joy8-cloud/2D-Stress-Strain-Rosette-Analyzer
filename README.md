
# 2D Stress and Strain Rosette Analyzer

## 1. How to Use the Application

The application is used to perform two-dimensional stress analysis and strain rosette calculations. It has different sections where the user can enter values and obtain the required results.

### 1.1 Two-Dimensional Stress Analysis

The user enters the normal stresses in the x and y directions (σx and σy), the shear stress (τxy), and the angle of the plane (θ).

After entering the values and clicking the calculate button, the application displays:

- Average normal stress.
- Major and minor principal stresses.
- Principal stress direction.
- Maximum in-plane shear stress.
- Normal and shear stresses on the selected plane.
- Mohr's circle.

### 1.2 Strain Rosette Analysis

The application supports two types of strain rosettes:

- Rectangular rosette (0°, 45°, 90°).
- Delta rosette (0°, 60°, 120°).

The user selects the rosette type and enters the three gauge readings, Young's modulus (E), and Poisson's ratio (ν).

The application then calculates:

- Strain components (εx, εy and γxy).
- Principal strains.
- Principal strain direction.
- Normal stresses (σx and σy).
- Shear stress (τxy).
- Principal stresses.
- Mohr's strain circle.

### 1.3 Validation Cases

The validation section contains sample cases for 2D stress analysis and both types of strain rosettes. The cases can be loaded into the application to check the calculated results.

### 1.4 Equations and Assumptions

This section provides the equations used in the calculations and the assumptions considered when developing the application.

## 2. Technologies Used

The application was developed using the following technologies:

- **HTML5:** Used to create the structure and different sections of the application.
- **CSS3:** Used for styling and arranging the application interface.
- **JavaScript:** Used to perform the engineering calculations and handle user inputs.
- **Plotly.js:** Used to display Mohr's circles and graphical representations.

## 3. Calculations Used

### 3.1 Two-Dimensional Stress Analysis

Average normal stress:

σavg = (σx + σy)/2

Radius of Mohr's circle:

R = √[((σx − σy)/2)² + τxy²]

Principal stresses:

σ1 = σavg + R

σ2 = σavg − R

Maximum in-plane shear stress:

τmax = R

Normal stress on an inclined plane:

σθ = σavg + [(σx − σy)/2]cos(2θ) + τxy sin(2θ)

Shear stress on an inclined plane:

τθ = −[(σx − σy)/2]sin(2θ) + τxy cos(2θ)

Principal stress direction:

θp = ½ atan2(2τxy, σx − σy)

### 3.2 Strain Rosette Analysis

The strain measured by a gauge positioned at an angle θ is given by:

εθ = εx cos²θ + εy sin²θ + γxy sinθ cosθ

The three gauge readings are used to determine the strain components εx, εy and γxy.

Principal strains:

ε1, ε2 = (εx + εy)/2 ± √[((εx − εy)/2)² + (γxy/2)²]

Principal strain direction:

θp = ½ atan2(γxy, εx − εy)

### 3.3 Conversion of Strain to Stress

The application uses the following equations for converting the calculated strain components into stresses under plane stress conditions:

σx = E/(1 − ν²)(εx + νεy)

σy = E/(1 − ν²)(εy + νεx)

τxy = E/[2(1 + ν)]γxy

Where:

- E = Young's modulus.
- ν = Poisson's ratio.
- εx and εy = Normal strain components.
- γxy = Engineering shear strain.

The strain readings are entered in microstrain (με) and converted into dimensionless strain during the calculations.

## 4. Sample Calculations

The following examples were used to check the calculations performed by the application.

### 4.1 Two-Dimensional Stress Analysis

Given:

- σx = 80 MPa
- σy = 20 MPa
- τxy = 30 MPa
- θ = 30°

Expected results:

| Parameter | Result |
|---|---:|
| Average normal stress | 50 MPa |
| Major principal stress | 92.426 MPa |
| Minor principal stress | 7.574 MPa |
| Principal direction | 22.5° |
| Maximum in-plane shear stress | 42.426 MPa |
| Normal stress at 30° | 90.981 MPa |
| Shear stress at 30° | −10.981 MPa |

### 4.2 Rectangular Rosette

Given:

- Gauge A = 100 με
- Gauge B = 300 με
- Gauge C = 200 με
- E = 200 GPa
- ν = 0.3

Expected results:

| Parameter | Result |
|---|---:|
| εx | 100 με |
| εy | 200 με |
| γxy | 300 με |
| Major principal strain | 308.114 με |
| Minor principal strain | −8.114 με |
| Principal direction | 54.217° |
| σx | 35.165 MPa |
| σy | 50.549 MPa |
| τxy | 23.077 MPa |

### 4.3 Delta Rosette

Given:

- Gauge A = 100 με
- Gauge B = 200 με
- Gauge C = 50 με
- E = 200 GPa
- ν = 0.3

Expected results:

| Parameter | Result |
|---|---:|
| εx | 100 με |
| εy | 133.333 με |
| γxy | 173.205 με |
| Major principal strain | 204.859 με |
| Minor principal strain | 28.475 με |
| Principal direction | 50.447° |
| σx | 30.769 MPa |
| σy | 35.897 MPa |
| τxy | 13.323 MPa |

## 5. Project Files

The project consists of the following files:

| File | Description |
|---|---|
| `index.html` | Contains the structure and input sections of the application. |
| `style.css` | Contains the styling and layout of the application. |
| `script.js` | Contains the JavaScript functions used for calculations, input validation and graphical representations. |
| `README.md` | Provides information about the application, equations, sample calculations and assumptions. |

## 6. Validation

The application was tested using different stress and strain values. The calculated results were compared with independently performed hand calculations.

The following validation tests were carried out:

### 6.1 Two-Dimensional Stress Analysis

Two different stress cases were used to check the principal stresses, principal directions, maximum shear stress and stresses on selected planes.

The first case used σx = 100 MPa, σy = 40 MPa, τxy = 30 MPa and θ = 30°.

The second case used σx = 80 MPa, σy = 20 MPa, τxy = −15 MPa and θ = 45°.

The results obtained from the application agreed with the reference calculations.

### 6.2 Rectangular Rosette Validation

The rectangular rosette was tested using gauge readings of 100 με, 200 με and 50 με at 0°, 45° and 90°, respectively.

The calculated strain components, principal strains and stresses were compared with hand calculations. The results matched the expected values.

### 6.3 Delta Rosette Validation

The delta rosette was tested using gauge readings of 100 με, 200 με and 50 με at 0°, 60° and 120°, respectively.

The calculated strain components, principal strains and stresses were also compared with hand calculations. The results matched the expected values.

### 6.4 Input Validation

The application was tested using invalid and boundary input values, including:

- Zero and negative Young's modulus.
- Invalid Poisson's ratio values.
- Missing gauge readings.
- Non-numeric gauge readings.
- Missing and non-numeric stress components.
- Zero stress components.
- Positive and negative plane angles.

The application displayed error messages for the tested invalid inputs and produced the expected results for the tested valid inputs.

## 7. Assumptions

The following assumptions were considered during the development of the application:

1. The material is homogeneous and isotropic.
2. The material behaves in a linear-elastic manner.
3. Plane stress conditions are assumed when converting strain into stress.
4. Tensile stresses and strains are considered positive, while compressive stresses and strains are negative.
5. Angles are measured counterclockwise from the positive x-axis.
6. Engineering shear strain (γxy) is used in the calculations.
7. Young's modulus and Poisson's ratio entered by the user are assumed to be correct.
8. The three strain gauges are assumed to measure strain at the same point on the material.
9. The stress element diagram is a schematic representation of the calculated stress state.

