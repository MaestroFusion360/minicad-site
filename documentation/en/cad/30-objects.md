# Layers, Properties, Selection and Macro Elements

Organize the drawing so that working geometry, marking and annotations can be selected and checked independently.

## Layers {#layers}

Use the **Layers** panel to organize the drawing. Objects on different layers may occupy the same coordinates; the visible drawing combines all layers whose visibility is enabled.

- **Show** controls visibility. Clear it to hide all objects on that layer without deleting them; check it to display them again.
- **Status** identifies the current layer. Check it for the layer where you want to create new objects. Selecting a row alone does not change the current layer or isolate its objects.
- **Lock** prevents changes to the layer's geometry while leaving it visible. Use a visible locked layer for reference geometry and an unlocked layer for editing.

Click **Add layer** (`+`), enter a name and make the new layer current with **Status**. The table also shows color, linetype, lineweight and object count. Double-click the layer name to open its properties. Hiding one layer does not switch off other layers or erase their geometry. For overlapping imported projections, see [To CAD layer visibility](doc:modeling/exchange#layer-visibility).

[![The Layers panel with the Status, Show and Lock columns and the Layer properties dialog for layer 0](/assets/images/layers.webp)](/assets/images/layers.webp)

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

Move arbitrary geometry with the **Move** tool. You can [drag text directly on the drawing](doc:cad/text#drag) with the left mouse button. Editable vertex markers also support dragging.

## Selection and Draw Order {#selection}

Use single-object or window selection. For a bulk check, you can select objects by DXF type and run **View → Geometry duplicates**. Review the matches found before deleting them, especially on marking and machining layers.

The **Raise** and **Lower** commands change the draw order. They are useful when text is covered by other geometry, and they preserve its coordinates.

## Macro Elements {#macros}

Create a macro element from a selected group if it must be stored and selected together. In edit mode, check the individual components and finish editing before switching documents. Destroying a macro element returns the components to separate editing. For standard annotations, threads, fasteners and tables, use their own editors so that the parameters for rebuilding are preserved.
