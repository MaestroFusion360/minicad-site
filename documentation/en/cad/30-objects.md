# Layers, Properties, Selection and Macro Elements

Organize the drawing so that working geometry, marking and annotations can be selected and checked independently.

## Layers {#layers}

In the **Layers** panel, add a layer and make it current. The table shows the name, visibility, lock, freeze, color, linetype, lineweight and object count. A visible locked layer is suitable for reference geometry. For drawing and moving objects, choose an available unlocked layer.

In the layer context menu you can open properties, rename, copy or paste a layer, and move the selection to that layer. When deleting a layer, consider its objects. The `0` and `Defpoints` layers are protected from deletion, and CAM service layers have limited renaming and unlocking.

## Object Properties {#properties}

Double-click to open the properties of the selected object. The fields depend on its type.

| Object or property group | What you can check or change |
| --- | --- |
| Line | Position and dimensions in the available line fields. |
| Circle and arc | Center, radius or diameter, and angular parameters for an arc. |
| Polyline | A vertex, its coordinates, `bulge`, closure and available dimensions. |
| Spline | A control point and its coordinates. |
| TEXT / MTEXT | Text, height, font, style and alignment. The dialog shows a preview. |
| Display | Layer, color, linetype and lineweight. Configure inheritance properties where they are available. |

When changing position by ordinary dragging, consider the available commands. Move arbitrary geometry with the **Move** tool. Text and permitted vertex markers have their own editing.

## Selection and Draw Order {#selection}

Use single-object or window selection. For a bulk check, you can select objects by DXF type and run **View → Geometry duplicates**. Review the matches found before deleting them, especially on marking and machining layers.

The **Raise** and **Lower** commands change the draw order. They are useful when text is covered by other geometry, and they preserve its coordinates.

## Macro Elements {#macros}

Create a macro element from a selected group if it must be stored and selected together. In edit mode, check the individual components and finish editing before switching documents. Destroying a macro element returns the components to separate editing. For standard annotations, threads, fasteners and tables, use their own editors so that the parameters for rebuilding are preserved.
