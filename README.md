
# README

## 1. Introduction

This document explains the engineering principles and mathematical equations used in the 2D Stress and Strain Rosette Analyzer. It also describes the assumptions and sign conventions applied in the calculations.

The application covers two main areas:

1. Two-dimensional stress transformation.
2. Strain rosette analysis using rectangular and delta rosettes.

The calculated results are compared with independent hand calculations to check the accuracy of the application.

## 2. Two-Dimensional Stress Analysis

### 2.1 Stress Transformation

When a material is subjected to normal and shear stresses, the stress components acting on a plane change depending on the orientation of that plane.

The stress transformation equations are used to determine the normal and shear stresses acting on an inclined plane.

The input stress components are:

- σx: Normal stress in the x-direction.
- σy: Normal stress in the y-direction.
- τxy: Shear stress acting on the xy plane.
- θ: Angle of the selected plane, measured from the positive x-axis.

### 2.2 Average Normal Stress

The average normal stress is calculated using:

σavg = (σx + σy)/2

This represents the centre of Mohr's stress circle.

### 2.3 Radius of Mohr's Circle

The radius is calculated using:

R = √[((σx − σy)/2)² + τxy²]

The radius represents the maximum in-plane shear stress.

### 2.4 Principal Stresses

Principal stresses are the maximum and minimum normal stresses acting on planes where the shear stress is zero.

They are calculated using:

σ1 = σavg + R

σ2 = σavg − R

Where:

- σ1 = Major principal stress.
- σ2 = Minor principal stress.

### 2.5 Maximum In-Plane Shear Stress

The maximum in-plane shear stress is equal to the radius of Mohr's circle:

τmax = R

The corresponding normal stress on these planes is equal to the average normal stress.

### 2.6 Stress Transformation on an Inclined Plane

The normal stress acting on an inclined plane is:

σθ = σavg + [(σx − σy)/2]cos(2θ) + τxy sin(2θ)

The shear stress acting on the same plane is:

τθ = −[(σx − σy)/2]sin(2θ) + τxy cos(2θ)

These equations are used by the application to calculate the stress components at any selected plane angle.

### 2.7 Principal Stress Direction

The principal stress direction is determined using:

θp = ½ atan2(2τxy, σx − σy)

The atan2 function is used to determine the correct angular quadrant.

The second principal direction is perpendicular to the first and is separated by 90°.

## 3. Strain Rosette Analysis

A strain rosette consists of three strain gauges positioned at different angles. The readings from the gauges are used to determine the strain components at a particular point on a material.

The application supports rectangular and delta strain rosettes.

### 3.1 General Strain Transformation Equation

The strain measured by a gauge positioned at an angle θ is:

εθ = εx cos²θ + εy sin²θ + γxy sinθ cosθ

Where:

- εθ = Strain measured by the gauge.
- εx = Normal strain in the x-direction.
- εy = Normal strain in the y-direction.
- γxy = Engineering shear strain.
- θ = Gauge orientation.

The three gauge readings are substituted into the equation to obtain three simultaneous equations. These equations are solved to determine εx, εy and γxy.

### 3.2 Rectangular Strain Rosette

The rectangular rosette consists of three gauges positioned at:

- Gauge A: 0°
- Gauge B: 45°
- Gauge C: 90°

The corresponding strain equations are:

εA = εx

εB = (εx + εy)/2 + γxy/2

εC = εy

Therefore, the strain components are calculated as:

εx = εA

εy = εC

γxy = 2εB − εA − εC

### 3.3 Delta Strain Rosette

The delta rosette consists of three gauges positioned at:

- Gauge A: 0°
- Gauge B: 60°
- Gauge C: 120°

The corresponding strain equations are:

εA = εx

εB = εx/4 + 3εy/4 + √3γxy/4

εC = εx/4 + 3εy/4 − √3γxy/4

The strain components are calculated as:

εx = εA

εy = (2/3)(εB + εC) − εA/3

γxy = 2(εB − εC)/√3

### 3.4 Principal Strains

Principal strains are the maximum and minimum normal strains at a particular point.

They are calculated using:

ε1, ε2 = (εx + εy)/2 ± √[((εx − εy)/2)² + (γxy/2)²]

Where:

- ε1 = Major principal strain.
- ε2 = Minor principal strain.

### 3.5 Principal Strain Direction

The principal strain direction is calculated using:

θp = ½ atan2(γxy, εx − εy)

The second principal strain direction is perpendicular to the first.

## 4. Conversion of Strain to Stress

After determining the strain components, the application calculates the corresponding stresses using the equations of linear elasticity for an isotropic material under plane stress conditions.

The equations are:

σx = E/(1 − ν²)(εx + νεy)

σy = E/(1 − ν²)(εy + νεx)

τxy = E/[2(1 + ν)]γxy

Where:

- E = Young's modulus.
- ν = Poisson's ratio.
- εx and εy = Normal strain components.
- γxy = Engineering shear strain.

The calculated stress components are then used to determine the principal stresses and other stress parameters.

**Note:** Strain values are initially entered in microstrain (με). They are converted into dimensionless strain before being used in the stress calculations.

## 5. Assumptions

The following assumptions were considered during the development of the application:

1. The material is homogeneous and isotropic.
2. The material behaves in a linear-elastic manner.
3. Plane stress conditions are assumed when converting strain into stress.
4. The strain gauges measure strain at the same point on the material.
5. The material properties entered by the user are assumed to be correct.
6. The strain gauge orientations are assumed to be accurately positioned at their specified angles.
7. The strain measurements are assumed to be accurate.
8. Small strain theory is assumed.
9. The application uses engineering shear strain rather than tensor shear strain.
10. The graphical stress element is a schematic representation of the stress state.

## 6. Sign Conventions

The following sign conventions are used throughout the application:

### 6.1 Normal Stress

- Tensile normal stress is considered positive.
- Compressive normal stress is considered negative.

### 6.2 Shear Stress

The positive shear stress convention follows the stress transformation equations used in the application. Positive τxy is the shear component acting on the positive x-face in the positive y-direction, together with its complementary components.

### 6.3 Strain

- Tensile strain is considered positive.
- Compressive strain is considered negative.
- Positive engineering shear strain is represented by positive γxy.

### 6.4 Angular Convention

- Angles are measured counterclockwise from the positive x-axis.
- The angle entered for stress transformation represents the orientation of the plane normal.
- Principal directions are measured using the same angular reference.

### 6.5 Units

The application uses:

- Stress: MPa.
- Young's modulus: GPa.
- Strain: Microstrain (με).
- Angles: Degrees.

## 7. Validation

Validation was carried out by comparing the results produced by the application with independently performed hand calculations.

The application was tested using two stress analysis cases, one rectangular rosette case and one delta rosette case.

### 7.1 Two-Dimensional Stress Validation – Case 1

Given:

- σx = 100 MPa
- σy = 40 MPa
- τxy = 30 MPa
- θ = 30°

Expected results:

| Parameter | Expected result |
|---|---:|
| Average normal stress | 70 MPa |
| Major principal stress | 112.426 MPa |
| Minor principal stress | 27.574 MPa |
| Principal direction | 22.5° |
| Maximum in-plane shear | 42.426 MPa |
| Normal stress at 30° | 110.981 MPa |
| Shear stress at 30° | −10.981 MPa |

### 7.2 Two-Dimensional Stress Validation – Case 2

Given:

- σx = 80 MPa
- σy = 20 MPa
- τxy = −15 MPa
- θ = 45°

Expected results:

| Parameter | Expected result |
|---|---:|
| Average normal stress | 50 MPa |
| Major principal stress | 83.541 MPa |
| Minor principal stress | 16.459 MPa |
| Principal direction | −13.283° |
| Maximum in-plane shear | 33.541 MPa |
| Normal stress at 45° | 35 MPa |
| Shear stress at 45° | −30 MPa |

### 7.3 Rectangular Rosette Validation

Given:

- Gauge A = 100 με
- Gauge B = 200 με
- Gauge C = 50 με
- E = 200 GPa
- ν = 0.3

Expected results:

| Parameter | Expected result |
|---|---:|
| εx | 100 με |
| εy | 50 με |
| γxy | 250 με |
| Major principal strain | 202.475 με |
| Minor principal strain | −52.475 με |
| Principal direction | 39.345° |
| σx | 25.275 MPa |
| σy | 17.582 MPa |
| τxy | 19.231 MPa |
| Major principal stress | 41.040 MPa |
| Minor principal stress | 1.817 MPa |

### 7.4 Delta Rosette Validation

Given:

- Gauge A = 100 με
- Gauge B = 200 με
- Gauge C = 50 με
- E = 200 GPa
- ν = 0.3

Expected results:

| Parameter | Expected result |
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
| Major principal stress | 46.901 MPa |
| Minor principal stress | 19.765 MPa |

### 7.5 Input Validation Tests

Additional tests were performed to check how the application responds to invalid inputs.

The following tests were carried out:

- Zero and negative Young's modulus.
- Invalid Poisson's ratio values.
- Missing strain gauge readings.
- Non-numeric strain gauge readings.
- Missing stress components.
- Non-numeric stress components.
- Zero stress components.
- Positive and negative plane angles.

The application displayed error messages for the tested invalid inputs and returned the expected results for valid inputs.

## 8. Validation Conclusion

The calculated results from the application were compared with independent hand calculations for the two-dimensional stress cases and both strain rosette configurations.

The results agreed for all the tested cases. The application also responded correctly to the invalid inputs tested.

This validation gave confidence that the equations and calculation methods used in the application were implemented correctly for the tested examples.
