# Units, Coordinates and Snapping

DXF coordinates are stored in millimetres. In CAD you can switch input and display between millimetres and inches without scaling the geometry you have drawn.

## Precise Input {#units}

Enter a length or angle in the command parameter panel. The unit is shown next to the field. Numeric fields accept both a period and a comma. A value you enter explicitly takes precedence over the pointer position in the current command. Enter coordinates separately for each successive vertex.

CAM calculates geometry in millimetres and produces metric output. For a DXF with unknown units, confirm the units on import. In the CLI, `--units 4` can be specified for a unitless file.

## World and Local Coordinate Systems {#origins}

The world coordinate system (WCS) has a fixed origin `(0, 0)`. A local coordinate system (LCS) lets you enter and display coordinates relative to a selected point in the drawing, for example a part corner. Create and select an LCS in the coordinate systems panel. The drawing geometry keeps its world coordinates. In CAM, the selected coordinate system can affect NC program coordinates. Check it in the [Setup](doc:milling/setup#wcs).

## Choosing Snaps {#snapping}

For precise drawing, enable only the snaps you need. Grid, points, centers, midpoints, ends, intersections and nearest points are available. For example, ends are useful for a dimension between faces, and centers are useful for marking a hole axis. The grid step is specified in world millimetres and is preserved when you zoom.

> [!TIP]
> To temporarily remove grid snapping, turn off the grid. Object snaps remain available.

See [object and grid snapping](doc:cad/snapping) for the Snap menu options and a drawing example.
