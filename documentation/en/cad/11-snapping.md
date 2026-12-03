# Object and Grid Snapping

Use the **Snap** menu or toolbar in CAD to place a point on existing geometry or at a grid intersection. Each snap type can be enabled separately. The menu also has **Enable All Snap Types** and **Disable All Snap Types**.

[![The Snap toolbar with a button for each snap type and the Enable All Snap Types action](/assets/images/snap.webp)](/assets/images/snap.webp)

## Snap Types {#snap-types}

| Snap menu item | Target |
| --- | --- |
| **Snap to Grid** | The nearest grid intersection, relative to the active coordinate system's origin. |
| **Snap to Points** | DXF `POINT` objects, construction-line base points and spline control points. |
| **Snap to Center Points** | Centers of circles, arcs and ellipses. |
| **Snap to Mid Points** | Midpoints of line and arc segments. For a circle, this mode also offers its center and four quadrant points. |
| **Snap to End Points** | Ends of lines, arcs and open curves, including segment ends in polylines. |
| **Snap to Intersections** | Intersections of supported drawing geometry, such as two lines or a line and an arc. |
| **Snap to Entity** | The closest point on supported geometry near the pointer, even between endpoints and midpoints. |

## Picking a Point {#pick-point}

1. Enable the snap types you need and start a command that asks for a point, such as **Draw → Line** or **Measure** in two-point distance mode.
2. Move the pointer near the target. A small circle marks the position MiniCAD will use. Click when the marker is on the intended point.
3. If the marker lands on a nearby feature, turn off unrelated snap types or zoom in. MiniCAD checks enabled point targets and intersections first, then the closest point on an entity, then the grid.

For example, to start a new line exactly where an arc ends, enable **Snap to End Points**, start **Line**, and hover near the arc end. Click when the circle marks the endpoint, then specify the second point.

## Grid and Numeric Input {#grid-input}

`F9` toggles grid snapping. `F7` or `Ctrl+G` shows or hides the grid. Hiding the grid turns off grid snapping. Change the spacing in the **Grid** field. To place a point by its coordinates, use [numeric input](doc:basics/units#units).
