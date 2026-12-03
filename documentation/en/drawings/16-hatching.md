# Hatching and Text on a Sheet

Hatching and text add explanations to the source geometry. Create them on separate layers if the drawing also serves as a CAM source.

## Choosing a Hatch Region {#boundary}

There are two ways. Select a suitable closed boundary and open **Annotations → Hatch**. Or invoke the command without a prior selection and click inside the required bounded region. Check the outer contour and the holes before creating the hatch.

## Material and Appearance {#patterns}

| Parameter | How to use it |
| --- | --- |
| Material | Choose a suitable pattern for metal, stone, concrete, glass, wood, ground or another supported sample. |
| Scale | Changes the pattern spacing. Check readability at the actual sheet scale. |
| Angle | Rotates the pattern relative to the axes. |
| Solid fill | Fills the selected region. Check that the fill has not covered other elements of the sheet. |

Ordinary patterns are represented by DXF hatching. Cross-section wood is built from circular arcs clipped to a supported boundary. Double-clicking an existing hatch opens its editor.

**Available material patterns**

The material list contains 15 patterns:

- **Metal** and **Non-metal**.
- **Natural stone**, **Artificial stone** and **Ceramics**.
- **Concrete**, **Reinforced concrete** and **Prestressed concrete**.
- **Glass**, **Liquid** and **Sand**.
- **Natural soil** and **Fill soil**.
- **Wood, longitudinal** for a longitudinal section and **Wood** for a cross-section with growth rings.

Choose a material, adjust **Scale** and **Angle**, and check the preview before confirming. **Fill with color** switches to a solid fill instead of a material pattern.

[![Hatch attributes dialog with the Metal pattern, scale, angle and preview](/assets/images/hatch_dialog.webp)](/assets/images/hatch_dialog.webp)

> [!WARNING]
> An open, self-intersecting or branching boundary may fail to define a region. Use end snapping and check the contour before inserting.

## Inserting Text {#text}

Choose **Draw → Text** and specify two opposite corners of the region. Enter the text, height, font, style and alignment. Check line wrapping and click **Apply**. To get started, set a two-line note and change the region width. Existing TEXT and MTEXT objects are edited by double-clicking.

See [adding symbols and dragging text](doc:cad/text) for the Text dialog and direct positioning on the drawing.
