# Trim, Extend, Break, Join and Corner Editing

These commands change the contour geometry itself. In CAD, check which part is selected and which part will remain. **Extend** applies as soon as you pick the boundary.

| Command | What it does |
| --- | --- |
| ![](/assets/icons/trim.svg) **Trim** | Removes the selected parts of lines, arcs and 2D polyline segments. |
| ![](/assets/icons/extend.svg) **Extend** | Lengthens an open line or arc to a selected boundary. |
| ![](/assets/icons/break_out_trim.svg) **Break element** | Splits a supported segment at the specified point. |
| ![](/assets/icons/create_polyline_from_existing_segments.svg) **Join** | Assembles compatible parts into one continuous chain. |
| ![](/assets/icons/fillet.svg) **Fillet** | Creates an arc transition of the specified radius. |
| ![](/assets/icons/bevel.svg) **Chamfer** | Cuts the corner with the specified setback. |

## Trim {#trim}

**Modify → Trim** has three modes.

| Mode | How it works |
| --- | --- |
| **Remove segment** | Click the part you want to remove. Check the adjacent connections. |
| **Trim one** | Specify the parts of two segments to keep. The command changes one selected element using the second. |
| **Trim both** | Specify the parts of two intersecting segments to keep. Check both resulting boundaries. |

The command finds supported lines, arcs and 2D polyline segments, including arcs with `bulge`. Trimming preserves the properties of supported segments, including their width.

## Extend {#extend}

**Modify → Extend** lengthens an open line or arc to a selected boundary. Click the line or arc near the end you want to extend, then click the boundary. MiniCAD extends the nearer end along the line or along the arc's supporting circle to the nearest boundary intersection in that direction. The command applies immediately after you click the boundary and stays active for the next object; press `Esc` to finish.

The boundary can be a visible line, arc, circle, polyline or infinite construction line. A circle cannot be extended itself; it can only serve as a boundary. The extended object keeps its layer and other properties. If the boundary does not meet the extension in the chosen direction, MiniCAD reports an error and leaves the object unchanged. Use `Ctrl+Z` to undo the extension.

## Break and Join {#join}

**Break element** splits a supported segment at the specified point. Choose the command and click inside the segment. Breaking at its end point does not create a full second part. When working with a polyline, check the source segment and the new end points.

**Join** assembles compatible parts into one continuous chain. Select at least two connected elements, choose the command and confirm. For example, four lines with coincident corners can be joined for selecting the contour as a whole. If the result is rejected, check for gaps, duplicates and branches.

## Fillet and Chamfer {#corners}

A fillet creates an arc transition of the specified radius. A chamfer cuts the corner with the specified setback. For edges drawn separately, click the side of each edge that you want to keep. For the added pairs, review the preview and confirm the transformation. On a suitable rectangle, clicking near the required corner is enough.

> [!TIP]
> When preparing a pocket, recheck closure and internal radii after changing corners. A radius or setback that is too large may not fit on adjacent edges.
