# Measuring Distances, Diameters and Areas

The **View → Measure** command is available in CAD and CAM. In the command parameter panel, choose the mode that matches the geometry you are measuring.

## Distance Between Points {#distance}

Choose **Distance (two points)** mode. Pick the first and second ends of the measurement. For a test rectangle, enable end snapping and select two adjacent vertices. The result remains fixed after the measurement is finished.

## Length, Radius and Diameter {#diameter}

| Mode | What to select | How to read the result |
| --- | --- | --- |
| **Object (length / diameter)** | A supported line or circular object. | The output depends on the selected geometry type. |
| **Diameter (circle / arc)** | A circle or arc. | The diameter of the source circle is displayed. For example, with a radius of `2.5 mm` the diameter is `5 mm`. |
| **Area (closed object)** | A closed object of a supported type. | The area of the region in square current units. |

## Checking the Source Geometry {#verification}

If the result is unexpected, check the [units](doc:basics/units#units), the selected layer and closure. Measurement inspects the source object; a dimension on the drawing is added by a separate [dimension command](doc:drawings/dimensions).
