# Creating Geometry

Commands in the **Draw** menu create precise DXF objects. Pick points in the drawing with [snapping](doc:cad/snapping) or enter numbers in the command parameter panel.

## Choosing a Command {#commands}

| Element | Input | Result |
| --- | --- | --- |
| ![](/assets/icons/points.svg)![](/assets/icons/line_2p.svg) Point, Line | A position or two end points | A point or a straight segment |
| ![](/assets/icons/polylines_polyline.svg) Polyline | A sequence of vertices, straight segments and arcs, and the closed flag | A single contour suitable for selection in CAM |
| ![](/assets/icons/line_rectangle.svg)![](/assets/icons/line_polygon_cen_cor.svg) Rectangle, Polygon | Corners and dimensions, or the number of sides and geometric parameters | A closed contour |
| ![](/assets/icons/circle_center_radius.svg)![](/assets/icons/arc_3_points.svg) Circle, Arc | Center, radius, angles or points in the selected command mode | Precise circular geometry |
| ![](/assets/icons/ellipse_center_3_points.svg)![](/assets/icons/spline_points.svg) Ellipse, Spline | Axis parameters or control points | A curved object |
| ![](/assets/icons/line_parallel_p.svg)![](/assets/icons/line_perpendicular.svg)![](/assets/icons/line_tangent_pc.svg) Construction lines | Direction and reference points or objects | Construction geometry for marking parallels, perpendiculars and tangents |

## Point, Line and Polyline {#linear}

| Command | Input order | What appears in the DXF |
| --- | --- | --- |
| ![](/assets/icons/points.svg) **Point** | Specify the X/Y of one point. | A `POINT` object for marking or later snapping. |
| ![](/assets/icons/line_2p.svg) **Line** | Set the start and end. With numeric input you can specify a length and angle from the first point. | A finite `LINE` segment. A zero-length segment is rejected. |
| ![](/assets/icons/line_horizontal.svg) **Horizontal** | Start point, length and direction along X. | A line with constant Y. |
| ![](/assets/icons/line_vertical.svg) **Vertical** | Start point, length and direction along Y. | A line with constant X. |
| ![](/assets/icons/polylines_polyline.svg) **Polyline** | Add vertices one after another. Enable **Closed** if the last segment must connect to the first. | One `LWPOLYLINE` object. In properties you can change the selected vertex and the segment `bulge`. |

Where the **Infinite** checkbox is available in the panel, it creates a construction `XLINE`. Make sure you select a finite part contour in CAM. For circles, arcs and ellipses, see the [curve reference](doc:cad/curves).

## Rectangle and Polygon {#polygons}

- **Rectangle** is built from two opposite corners. Entering width and height is useful when manufacturing a part with a specified overall size.
- **Rectangle from center** is built symmetrically about the first point. With center `(0, 0)` and corner `(50, 30)` you get a `100 × 60 mm` contour.
- **Regular polygon** is built from a center and one vertex. Enter the number of sides from `3` to `1000`. The direction to the specified vertex sets the rotation; the distance is the radius of the circumscribed circle.

Rectangle dimensions must be non-zero along both coordinates. To control layer, line, color and lineweight, see [object properties](doc:cad/objects).

## Example: a Contour with Holes {#example}

1. Draw the outer rectangle on the contour layer.
2. Make the holes layer current. Draw a circle at center `(20, 15)` with a radius of `2.5 mm`. If needed, repeat the object with an [array or copy](doc:cad/editing#repeat).
3. In **Measure → Object** mode, check the circle diameter. Save the drawing.

For a pocket or an extrusion, the boundary must be closed. If the lines and arcs were drawn separately, make sure their end points really coincide.
