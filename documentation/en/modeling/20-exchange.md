# STEP, STL and Handing a Model to CAD or CAM

Open STEP or STL through the **File** menu. The model is added to the 3D scene of the active document.

## Choosing a Format {#formats}

| Format | Purpose |
| --- | --- |
| STEP | Exact bodies and assemblies. MiniCAD reads components and uses B-Rep geometry for solid operations and exact projections. |
| STL | A triangle mesh for viewing and auxiliary use in CAM. The mesh resolution is already defined by the source file. |

## Body from a DXF Profile {#profiles}

Select a closed planar profile in CAD and use **File → Export STEP/STL**. For extrusion, specify the work plane and height. For revolution, choose the plane, the local X or Y axis and the angle. The rectangle from the [first project](doc:basics/first-project) can be extruded by `10 mm`. Check open, self-intersecting or degenerate profiles before export.

## Projections and Machining Geometry {#handoff}

To transfer views, select the exact body and use the **To CAD** command. Check the scale and orientation of the created views on the drawing layers. For STEP profile sections, see [getting contours in DXF](doc:modeling/sections#dxf).

The handoff command to CAM uses an oriented auxiliary mesh. For exact bodies you can also get a top-view outline on the `CAM_REFERENCE` layer. Check the work origin and orientation before selecting the contour. The dimensions of the [Setup](doc:milling/setup) are specified separately.

## Saving the Result {#save}

Ordinary saving of the active document writes DXF or CNC. The 3D scene itself lives in the session. Export the required bodies or the assembly to STEP if the geometry must be preserved outside the session. STEP preserves shapes and placement, but MiniCAD's own operation history is not transferred into it.
