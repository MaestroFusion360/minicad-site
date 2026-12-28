# Editing, Layers and Arrays

Select objects in CAD and use the **Modify** menu. The result is written to the drawing after you confirm the command.

## Transformations {#transform}

| Action | What to specify |
| --- | --- |
| ![](/assets/icons/move_copy.svg) Move | A base point and a target point, or an exact displacement |
| ![](/assets/icons/rotate.svg) Rotate | The center of rotation and an angle |
| ![](/assets/icons/scale.svg) Scale | A base point and a factor |
| ![](/assets/icons/mirror.svg) Mirror | The mirror axis and whether to keep the source |
| ![](/assets/icons/offset.svg) Offset | The source geometry, distance and side |
| ![](/assets/icons/trim.svg)![](/assets/icons/break_out_trim.svg) Trim or Break | The object and the part to change |

Double-clicking opens the object properties. A locked layer lets you view properties, but you cannot change geometry on it. You can edit 2D polyline vertices and spline control points with selection markers.

## 2D Fillet and Chamfer {#corners}

Specify the fillet radius or the chamfer size. For a rectangle, click near the required corner. For two separate lines, pick the side of each edge that you want to keep. For several pairs, review the result and apply it once. If the setbacks on a shared edge overlap, change the parameters.

## Copying and Repeating {#repeat}

An array repeats the selected objects along two directions or around a center. For a row of four holes, select the source circle, then specify the number of items and the rectangular array step along the required direction. Check the centers and keep a separate layer for later selection in CAM. Copying between documents is available through the **Edit** menu.

| Array | Parameters |
| --- | --- |
| ![](/assets/icons/array-rectangular.svg) Rectangular | Number of rows and columns, `dX` and `dY` steps. |
| ![](/assets/icons/array-circular.svg) Circular | Center, number of positions, angle and rotation of the copies. |

The number of positions includes the source item. For mirroring you can use a horizontal or vertical axis, or an axis defined by two points. For rotation and scaling, check the selection center, the coordinate origin or an explicitly specified reference point.

## Stretching a Drawing Area {#stretch}

In CAD, finish the active command. Holding `Shift`, drag a left-button window around the required vertices. Release the button, move the area, check the `dX` and `dY` displacement, then click to apply. `Esc` cancels the preview. For example, a window around the right edge of a rectangular contour can move one side while leaving the opposite side in place.
