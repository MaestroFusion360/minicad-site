# Dimensions and Annotations

Add dimensions to the source geometry and add technical annotations. The commands work with DXF points and edges, including arc segments of polylines.

![A MiniCAD drawing with dimensions and annotations](/assets/images/drawing.webp)

## Adding a Dimension {#dimension}

1. In **Draw**, choose **Dimension**. Specify two reference points, a straight edge, a circle or an arc. For an angular dimension between two edges, specify the lines of the required angle.
2. Choose the dimension type for the task. For a hole use diameter, for an arc use radius, and for two directions use angle.
3. Move the text and confirm its placement. Double-click to open the dimension properties and change the text, tolerance or leader.

| Dimension type | References and result |
| --- | --- |
| Linear | Points or an edge. The dimension view sets the direction of the dimension line, for example horizontal or parallel to the selected edge. |
| Angular | References of the angle. The text refers to the selected angle and the line is drawn as an arc. |
| Radius | An arc or circle. The radius is displayed. |
| Diameter | A circle or arc. The diameter of the source circle is displayed. |

For a `100 × 60 mm` plate, place one overall dimension per side and compare them with the [measurements](doc:cad/measure). For a `⌀10 mm` hole, select the circle and choose diameter.

## Text, Arrows and Extension Lines {#presentation}

Double-clicking a dimension opens the parameters of its text. Check the nominal value, symbol, unit, height and number of decimal places. In the dialog you can place arrows inside or outside, move the text onto a shelf and change the line style. When the text is moved out, check that the dimension line or arc supports the whole nominal text string.

Defaults for new dimensions are described in [Options → Annotations](doc:settings/annotation-defaults#dimensions). For an element that has already been placed, use its own dialog.

## Tolerances and Fits {#fits}

Enable numeric deviations and choose a format. For a manual tolerance, specify the upper and lower deviations. The symmetric format requires opposite values of equal magnitude. For a fit, specify **Hole** or **Shaft** and a tolerance field from the available list. Angular dimensions do not use a hole or shaft tolerance field.

The display of the tolerance grade and numeric deviations is configured separately. If numeric deviations are disabled, the selected tolerance field is preserved. Watch the precision of the representation so that a non-zero deviation does not look like zero.

[![Dimension text dialog with diameter, H7 fit and text preview](/assets/images/dimensions_dialog.webp)](/assets/images/dimensions_dialog.webp)

## Annotations and Notes {#annotations}

The **Annotations** menu provides surface finish, datums, geometric tolerances, hatching, views and sections, leaders, threads, tables and technical requirements.

- For hatching, select a closed region, a material pattern, scale and angle. For example, apply a metal hatch to a section while leaving holes inside the boundary empty.
- For a table, specify the upper-left corner, fill the cells and set the minimum row and column sizes. CSV import replaces the grid contents.
- For [technical requirements](doc:drawings/technical-requirements), enter items in output order. The text width sets automatic wrapping, and a JSON template lets you reuse the list.
- For fasteners, specify the insertion point, standard, size and view. The element parameters can be opened by double-clicking after insertion.

Read more about [surface finish and datums](doc:drawings/symbols), [views and sections](doc:drawings/views), [hatching](doc:drawings/hatching), and [threads and fasteners](doc:drawings/hardware).

## Automatic Placement {#automatic}

Automatic placement from recognized geometry groups holes and checks placement. Use it as a starting point for detailing. Check the part dimensions, the number of holes and the places skipped during placement. Add dimensions without a suitable place manually. In the CLI, the `dimension` command supports coordinate, table and combined description modes.
