# Rosette Analyzer — EMT 5203

A browser-based educational tool for 2D stress transformation and strain-rosette analysis.

## Run locally
1. Extract the ZIP file.
2. Open the extracted folder in Visual Studio Code.
3. Open `index.html` in Chrome or Edge. Alternatively, use the VS Code Live Server extension.
4. Internet access is required to load Plotly.js from its CDN.

## Files
- `index.html`: page structure and input fields.
- `style.css`: layout and visual styling.
- `script.js`: stress/strain equations, numerical solver, plots and interactions.

## Features
- 2D stress transformation at a selected plane angle.
- Principal stresses, principal direction and maximum in-plane shear.
- Interactive Plotly Mohr circle of stress.
- Schematic rotated stress element.
- Rectangular and delta strain rosette support.
- General 3-gauge calculation using a 3x3 linear system.
- Principal strains and directions.
- Plane-stress conversion to stress using isotropic linear elasticity.
- Mohr circle of strain.
- Built-in example cases for validation.

## Equations and assumptions
Angles are entered in degrees and measured counterclockwise from +x. Tension and tensile strain are positive; compression is negative. Stress inputs/outputs are MPa, Young's modulus is entered in GPa, and rosette readings are entered in microstrain.

For stress transformation:
- sigma_avg = (sigma_x + sigma_y)/2
- R = sqrt(((sigma_x - sigma_y)/2)^2 + tau_xy^2)
- sigma_1, sigma_2 = sigma_avg +/- R
- sigma_theta = sigma_avg + ((sigma_x - sigma_y)/2)cos(2theta) + tau_xy sin(2theta)
- tau_theta = -((sigma_x - sigma_y)/2)sin(2theta) + tau_xy cos(2theta)

For strain transformation:
- epsilon_theta = epsilon_x cos^2(theta) + epsilon_y sin^2(theta) + (gamma_xy/2)sin(2theta)
- gamma_xy is engineering shear strain. The vertical coordinate of the strain Mohr circle is gamma_xy/2.

For isotropic linear elasticity under plane stress:
- sigma_x = E(epsilon_x + nu epsilon_y)/(1 - nu^2)
- sigma_y = E(epsilon_y + nu epsilon_x)/(1 - nu^2)
- tau_xy = E gamma_xy/[2(1 + nu)]
- sigma_1 = E(epsilon_1 + nu epsilon_2)/(1 - nu^2)
- sigma_2 = E(epsilon_2 + nu epsilon_1)/(1 - nu^2)

Assumptions: homogeneous, isotropic, linearly elastic material; plane-stress state for strain-to-stress conversion; -1 < nu < 0.5. The tool is for educational analysis and results must be checked independently.

## Validation
The Validation Cases tab contains two 2D stress examples and one example for each rosette type. Independently hand-calculate all outputs and record inputs, expected values and application values for the coursework report. The values shown in the app are not a substitute for your own verification.

## Deployment to GitHub Pages
1. Create a public GitHub repository.
2. Upload `index.html`, `style.css`, and `script.js` to the repository root.
3. In the repository, open Settings → Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site. The Pages URL will appear in the same settings page.

Do not upload passwords, access tokens, personal data or private information.


Delta rosette sample check (A=100 με at 0°, B=200 με at 60°, C=50 με at 120°): epsilon_x = 100 με, epsilon_y = 133.3333 με, gamma_xy = 173.2051 με. Recalculate independently before reporting.
