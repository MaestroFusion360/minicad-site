# Trim, Break, Join and Corner Editing

These commands change the contour geometry itself. In CAD, check which part is selected and which part will remain before confirming.

## Trim {#trim}

**Modify → Trim** has three modes.

| Mode | How it works |
| --- | --- |
| **Remove segment** | Click the part you want to remove. Check the adjacent connections. |
| **Trim one** | Specify the parts of two segments to keep. The command changes one selected element using the second. |
| **Trim both** | Specify the parts of two intersecting segments to keep. Check both resulting boundaries. |

The command finds supported lines, arcs and 2D polyline segments, including arcs with `bulge`. Trimming preserves the properties of supported segments, including their width.

## Break and Join {#join}

**Break element** splits a supported segment at the specified point. Choose the command and click inside the segment. Breaking at its end point does not create a full second part. When working with a polyline, check the source segment and the new end points.

**Join** assembles compatible parts into one continuous chain. Select at least two connected elements, choose the command and confirm. For example, four lines with coincident corners can be joined for selecting the contour as a whole. If the result is rejected, check for gaps, duplicates and branches.

## Fillet and Chamfer {#corners}

A fillet creates an arc transition of the specified radius. A chamfer cuts the corner with the specified setback. For edges drawn separately, click the side of each edge that you want to keep. For the added pairs, review the preview and confirm the transformation. On a suitable rectangle, clicking near the required corner is enough.

> [!TIP]
> When preparing a pocket, recheck closure and internal radii after changing corners. A radius or setback that is too large may not fit on adjacent edges.
