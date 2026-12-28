# Circles, Arcs, Ellipses and Splines

Choose the construction variant that matches the data you have. The **Draw** menu groups circles and arcs separately. Numeric fields let you specify a radius, diameter or angles when the selected command uses them.

## Circles {#circles}

| Variant | What to specify | When it is convenient |
| --- | --- | --- |
| ![](/assets/icons/circle_center_radius.svg) **Circle** | A center and a point on the circle, or a numeric radius or diameter. | The center and diameter are known from the drawing. |
| ![](/assets/icons/circle_2_points.svg) **Circle 2 points** | The ends of a diameter. | The drawing has two diametrically opposite points. |
| ![](/assets/icons/circle_3_points.svg) **Circle 3 points** | Three distinct, non-collinear points on the circle. | The center is unknown but points on the circle are given. |

To create a `⌀10 mm` hole, use diameter mode and enter `10`. The command creates a `CIRCLE`. You can verify it with [diameter measurement](doc:cad/measure#diameter).

## Arcs {#arcs}

| Variant | What to specify | Limitation |
| --- | --- | --- |
| ![](/assets/icons/arc_3_points.svg) **Arc 3 points** | Start, an intermediate point and end. | The three points must define a circle. |
| ![](/assets/icons/arc_3_points.svg) **Arc 2 points + R** | Start, end, radius and side. | The chord must not exceed the diameter of the specified circle. |
| ![](/assets/icons/arc_center_point_angle.svg) **Arc angles** | Center, radius, start angle and sweep angle. | The radius is positive and the sweep is non-zero and less than `360°` in magnitude. Use a circle for a full circle. |

The result is a circular `ARC`. When joining it to an adjacent line, use end snapping so that no gap is left.

## Ellipse and Cubic Spline {#freeform}

**Ellipse** is built from three points. The first is the center. The second defines one semi-axis. The third defines the width of the second semi-axis through its perpendicular projection. Zero semi-axes are not allowed.

**Spline** is built from control points. Add at least four points and finish the command. A cubic curve does not have to pass through the intermediate control points. To adjust the shape, select the spline and move the required marker. `Esc` cancels a change that has not been confirmed yet.

> [!NOTE]
> CAD commands store ellipses and splines as separate DXF types. For CAM, check the source types supported by the specific strategy.
