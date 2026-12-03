# Limitations and Verifying Results

Check the geometry, the process and the export result separately. Below are the main implementation boundaries for engineering work.

## CAD, Drawings and 3D {#geometry}

- Drawing frames currently follow GOST only. Frames based on other standards are not supported.
- The **Thread** drawing command supports metric threads only; other thread types are not supported.
- DWG is imported through conversion. Important dimensions and object types must be checked after opening.
- MiniCAD saves a vector DXF drawing and editable annotations. The display of inactive sheets depends on whether another editor supports MiniCAD's sheet organization.
- STL provides a mesh. For exact boolean operations and projections, use a STEP body or a B-Rep primitive.
- The 3D scene belongs to the session of the active document. To preserve geometry for the future, export the bodies separately.

## CAM and the Machine {#machining}

- Milling strategies work with supported 2.5D geometry. Inaccessible narrow zones, open chains or incorrect islands require a check of the boundary and the tool.
- Turning operations are designed for two-axis machining with supported orientations. A toolpath map does not prove the absence of a holder or chuck collision.
- Cutting follows source lines and arcs. The calculation does not confirm the kerf or the piercing mode.
- The stock remainder can be partial for unsupported cutting geometry. Compare the source stock, the real tool and the calculated result.

## Before Transferring an NC Program {#checklist}

1. Check the units, the work origin, and the stock shape and dimensions.
2. Recalculate outdated operations and check the order.
3. Review the toolpaths and the postprocessor output. Check the controller limits and the setup conditions.

The details of verification are described in [playback](doc:simulation/playback), [simulation](doc:simulation/egp) and [NC export](doc:postprocessors/nc-export).
