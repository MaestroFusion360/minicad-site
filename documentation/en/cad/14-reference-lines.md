# Construction, Tangent and Center Lines

Construction geometry helps you define the direction and position of working elements. It is available in the line submenu. Modes that depend on a source require you to select the source geometry.

## Lines from Reference Geometry {#reference}

| Command | What to select and enter | Result |
| --- | --- | --- |
| ![](/assets/icons/line_tangent_pc.svg) **Tangent at circle point** | A circle, the point of tangency and the length. | The direction is perpendicular to the radius at the point of tangency. Specifying the center does not define the tangent. |
| ![](/assets/icons/line_parallel_p.svg) **Parallel line** | The source line, the position of the new line and the length. Use the distance field when you need an exact offset. | A separate line in the direction of the source. |
| ![](/assets/icons/line_perpendicular.svg) **Perpendicular line** | The source line, the start position and the length. | A separate line at `90°` to the source. |

If you need an axis for marking, enable an infinite line in a supported mode. It is useful to keep construction geometry on a separate layer from part contours and exclude it from CAM calculation.

## Rectangle Center Lines {#centerlines}

When drawing a rectangle, enable **Center lines** if you need center lines together with the contour. For example, for a `100 × 60 mm` rectangle from `(0, 0)` to `(100, 60)` they pass through `(50, 30)`. Check the direction and display of the lines on the selected layer.

The color of axes and related center lines is configured in [Options → Colors](doc:settings/display#colors). To position other geometry precisely, use [snapping](doc:basics/units#snapping).
