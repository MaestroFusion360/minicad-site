# Body Properties: Mass, Volume and Bounding Box

In **3D View**, select a body and open its properties dialog to read the exact summary of the geometry: volume, surface area, mass, center of mass and bounding box. Only the material is editable; the measurements are read-only.

[![The Body properties dialog for a 100 × 100 × 20 mm box with the material, mass, volume and bounding box](/assets/images/body_properties.webp)](/assets/images/body_properties.webp)

## What the Dialog Shows {#summary}

| Row | What it reports |
| --- | --- |
| Name | The body name, `Box` in the example. |
| Triangles | The triangle count of the mesh that displays the body. |
| Material | The assigned material and the density used for the mass. |
| Mass | The mass calculated from the volume and the material density. |
| Surface area | The total area of the body surfaces. |
| Volume | The volume of the body. |
| Center of mass | The world X, Y and Z of the centroid. |
| Bounding box | The minimum and maximum X, Y and Z of the body. |

The example body is a `100 × 100 × 20 mm` box: volume `200000 mm³`, surface area `28000 mm²`, center of mass `(50, 50, 10) mm`, and bounds `0–100 mm` along X and Y and `0–20 mm` along Z.

## Material and Mass {#material}

Choose the material in the list at the top of the dialog; it supplies the density. The same body in ASTM A29/A29M 1010 shows `1.570 kg` for `200000 mm³`, which corresponds to a density of about `7850 kg/m³`. Changing the material changes the mass only: the volume, area and bounds stay the same.

## Statistics Units {#units}

Length, area, volume and mass are shown in the **Statistics units** set in [Display settings](doc:settings/display#view3d). The units change the representation of the result, not the scale of the geometry.

## Checking a Body {#check}

- After a boolean, scale or mirror, compare the new dimensions with the expected ones. Halving the [50 mm cube](doc:modeling/solids#primitives) divides its volume by eight: `125000 mm³` becomes `15625 mm³`.
- Compare the bounding box and the center of mass with the [base point and position](doc:modeling/transforms#base-point) to confirm where the body actually sits.
- Before [exporting to STEP or STL](doc:modeling/exchange#save), confirm the volume, the material and the triangle count. The triangle count describes the displayed mesh, so it does not replace a check of the exact B-Rep.
