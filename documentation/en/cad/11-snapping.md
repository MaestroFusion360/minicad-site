# Object and Grid Snapping

Use the **Snap** menu or toolbar in CAD to place a point on existing geometry, in a direction set by Ortho or Polar tracking, or at a grid intersection. Each snap type can be enabled separately. The menu also has **Enable All Snap Types**, **Disable All Snap Types**, **Ortho** and **Polar tracking**.

[![The Snap toolbar with buttons for each snap type, including quadrant, tangent and perpendicular snaps, and the Enable All Snap Types and Disable All Snap Types actions](/assets/images/snap.webp)](/assets/images/snap.webp)

## Snap Types {#snap-types}

| Snap menu item | Target |
| --- | --- |
| ![](/assets/icons/snap_grid.svg) **Snap to Grid** | The nearest grid intersection, relative to the active coordinate system's origin. |
| ![](/assets/icons/points.svg) **Snap to Points** | DXF `POINT` objects, construction-line base points and spline control points. |
| ![](/assets/icons/snap_center.svg) **Snap to Center Points** | Centers of circles, arcs and ellipses. |
| ![](/assets/icons/snap_middle.svg) **Snap to Mid Points** | Midpoints of line and arc segments. For a circle, this mode also offers its center and four quadrant points. |
| ![](/assets/icons/snap_endpoints.svg) **Snap to End Points** | Ends of lines, arcs and open curves, including segment ends in polylines. |
| ![](/assets/icons/snap_intersection.svg) **Snap to Intersections** | Intersections of supported drawing geometry, such as two lines or a line and an arc. |
| ![](/assets/icons/snap_entity.svg) **Snap to Entity** | The closest point on supported geometry near the pointer, even between endpoints and midpoints. |
| ![](/assets/icons/snap_quadrant.svg) **Snap to Quadrants** | The points of circles and arcs at `0°`, `90°`, `180°` and `270°` from the center. For an arc, only quadrant points that lie on the arc are offered. |
| ![](/assets/icons/snap_tangent.svg) **Snap to Tangents** | Tangent points on a circle or arc from the last picked point, when that point lies on or outside the circle or arc. |
| ![](/assets/icons/snap_perpendicular.svg) **Snap to Perpendicular** | The perpendicular from the last picked point: its foot on a line (within the segment, or anywhere on an infinite construction line), or where the line through the center and the last picked point meets a circle or arc. For an arc, only points on the arc are offered. |

## Picking a Point {#pick-point}

1. Enable the snap types you need and start a command that asks for a point, such as **Draw → Line** or **Measure** in two-point distance mode.
2. Move the pointer near the target. A small circle marks the position MiniCAD will use. Click when the marker is on the intended point.
3. If the marker lands on a nearby feature, turn off unrelated snap types or zoom in. MiniCAD checks enabled point targets and intersections first, then tangent and perpendicular targets from the previous point, then the closest point on an entity, then Ortho/Polar tracking, then the grid.

For example, to start a new line exactly where an arc ends, enable **Snap to End Points**, start **Line**, and hover near the arc end. Click when the circle marks the endpoint, then specify the second point.

For tangent and perpendicular snaps, MiniCAD uses the previous picked point as the reference. For example, after you set the start point of a line, enable **Snap to Tangents** and hover near a circle: the marker offers the tangent points on that circle from the start point.

## Ortho and Polar Tracking {#tracking}

Use the **Ortho** and **Polar tracking** checkboxes in the status bar, or the same items in the **Snap** menu. The status bar also has a **Polar angle step** field: set it from `1°` to `180°` (the default is `45°`). The checkbox and menu item show the same state.

With **Ortho** on, the next point is restricted to the horizontal or vertical direction from the previous point. With **Polar tracking** on, MiniCAD rounds the direction to the nearest multiple of the polar angle step and places the point on that ray from the previous point. For example, a `45°` step offers `0°`, `45°`, `90°` and the other multiples.

Tracking applies when you specify the next point of a line, polyline or spline and when you set the displacement for **Move** or **Mirror**. An enabled object snap has priority: if a snap target is in range, MiniCAD uses it even when it is off the tracked direction. Tracking applies when no object snap is found and before grid snapping. If both modes are on, Ortho takes precedence over Polar tracking.

The **Ortho** and **Polar tracking** states and the **Polar angle step** value are saved in the application settings and restored the next time MiniCAD starts.

## Grid and Numeric Input {#grid-input}

`F9` toggles grid snapping. `F7` or `Ctrl+G` shows or hides the grid. Hiding the grid turns off grid snapping. Change the spacing in the **Grid** field. To place a point by its coordinates, use [numeric input](doc:basics/units#units).
