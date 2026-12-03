# Your First DXF Project

Create a rectangular blank in millimetres, check its dimensions and save the drawing. The same contour can be used for decoration, extrusion or CAM preparation.

## Drawing {#draw}

1. Create a document with **File → New**. Leave millimetres in the unit settings.
2. In the **Draw** menu, choose Rectangle. Set the opposite corners `(0, 0)` and `(100, 60)` in the command parameter panel or draw them with snapping.
3. Open **View → Measure**. In distance mode, pick the ends of one horizontal side. Check the result `100 mm`.
4. Save the file as `plate.dxf`. To exchange it with another editor, open the saved file and check the layers and overall dimensions.

![Measuring the width of a rectangular blank in MiniCAD; the result is 100 mm](/assets/images/plate-example.webp)

## What to Do with the Contour {#next}

| Task | Next action |
| --- | --- |
| Detail the part on a sheet | [Add dimensions](doc:drawings/dimensions) and enable [decoration and printing](doc:drawings/printing). |
| Get a solid body | Select the closed contour and use [extrusion from the drawing](doc:modeling/exchange#profiles). |
| Prepare machining | Switch to CAM, define the [Setup](doc:milling/setup) and add a contour operation. |
