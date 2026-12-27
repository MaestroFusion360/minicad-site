# Your First Project

Draw a 100 × 60 mm plate with 16 holes, turn it into a 3D body and prepare a milling program. The walkthrough uses MiniCAD 0.9.39.

[Download the complete project `drawing.cnc`](/assets/examples/first-project/drawing.cnc). It contains the drawing, CAM setup, tools and operations in one file. Show layers `0` and `1` to see the original drawing and its dimensions.

For projects without CAM operations, save the drawing as a standard DXF file.

## Draw and Measure the Plate {#draw}

1. Use **File → New**, keep the drawing in millimetres and make layer `0` current.

2. Choose **Draw → Rectangle**. Enter the opposite corners as `(0, 0)` and `(100, 60)` using [numeric input](doc:basics/units#units).

3. Choose **View → Measure** and set the mode to **Distance (two points)**. Measure between the ends of a horizontal side and then a vertical side. Check for `100 mm` and `60 mm`.

[![The measured horizontal side is 100 mm](/assets/images/first-project/measure-width.webp)](/assets/images/first-project/measure-width.webp)

[![The measured vertical side is 60 mm](/assets/images/first-project/measure-height.webp)](/assets/images/first-project/measure-height.webp)

## Create the Hole Arrays {#hole-arrays}

Draw a **Circle** at `(10, 10)` with radius `5 mm`. Select it and choose **Modify → Rectangular Array**. Set **Rows** and **Columns** to `2`, **dX** to `80 mm` and **dY** to `40 mm`. Apply and check that the centers of all four Ø10 circles are 10 mm from the adjacent edges.

[![Entering center X 10, center Y 10 and radius 5 for the first corner hole](/assets/images/first-project/corner-hole.webp)](/assets/images/first-project/corner-hole.webp)

[![Rectangular array preview with two rows, two columns and 80 × 40 mm center spacing](/assets/images/first-project/rectangular-array.webp)](/assets/images/first-project/rectangular-array.webp)

Draw a second circle at `(75, 30)`. Set the size mode to **Diameter** and enter `5 mm`. Select this circle and choose **Modify → Circular Array**. Set the array center to `(50, 30)`, **Sweep** to `360°` and **Items** to `12`. The count includes the original circle. The result is twelve Ø5 holes on a Ø50 pitch circle.

[![Entering the first Ø5 hole at X 75 and Y 30](/assets/images/first-project/pitch-circle-hole.webp)](/assets/images/first-project/pitch-circle-hole.webp)

[![Preview of 12 evenly spaced holes around X 50 and Y 30](/assets/images/first-project/circular-array.webp)](/assets/images/first-project/circular-array.webp)

## Dimension the Drawing {#dimensions}

Put dimensions and construction geometry on layer `1`. Use **Draw → Dimension** for the `100 × 60 mm` overall dimensions, the `80 × 40 mm` corner-hole spacing and the diameters. Draw the Ø50 pitch circle on the annotation layer so it stays out of the extrusion selection.

Double-click the Ø10 dimension, choose **Hole** and tolerance field **H7**, and enable **Show tolerance grade**. Add `4 holes` on the second line. The finished drawing also shows `100` with a lower deviation of `−0.2`, `60 ±0.2` and Ø5 with an upper deviation of `+0.12`. The [dimensions guide](doc:drawings/dimensions#fits) explains how to set these displays.

[![Dimension Text dialog showing the Ø10 H7 fit](/assets/images/first-project/hole-fit.webp)](/assets/images/first-project/hole-fit.webp)

[![Dimensioned plate with corner holes and a Ø50 pitch circle](/assets/images/first-project/dimensioned-drawing.webp)](/assets/images/first-project/dimensioned-drawing.webp)

## Extrude and Finish the 3D Body {#body}

Hide layer `1` and select the rectangle and the hole boundaries on layer `0`. In **File → Export STEP/STL**, choose **Extrude**, **XY** and a thickness of `10 mm`, then click **Open in 3D View**. Check that the plate has four large and twelve small through holes.

[![Export STEP/STL dialog set to a 10 mm XY extrusion and Open in 3D View](/assets/images/first-project/extrude.webp)](/assets/images/first-project/extrude.webp)

In **3D Objects → Fillet / Chamfer**, select the two vertical outer edges at the X = `100 mm` end and apply a **Fillet** with radius `3 mm`. Select the two vertical outer edges at the X = `0 mm` end and apply an equal-distance **Chamfer** of `3 mm`.

[![The extruded plate with 3 mm fillets on two vertical corners](/assets/images/first-project/fillet.webp)](/assets/images/first-project/fillet.webp)

[![The same plate with 3 mm chamfers on the two opposite vertical corners](/assets/images/first-project/chamfer.webp)](/assets/images/first-project/chamfer.webp)

## Position the Model and Send It to CAM {#cam-reference}

In **3D Objects**, use the minimum [bounding-box corner as the base point](doc:modeling/transforms#base-point). Set **Position** to `X −50`, `Y −30`, `Z −10 mm` and apply. The model now spans `−50…50` in X and `−30…30` in Y. Its top surface is at `Z0`.

[![Position operation with X −50, Y −30 and Z −10](/assets/images/first-project/position.webp)](/assets/images/first-project/position.webp)

Click **To CAM** and select **Top (XY)**. MiniCAD transfers the placed 3D reference and creates the editable outline on `CAM_REFERENCE`. In CAM XY, hide the original layers `0` and `1` to make picking the centered machining geometry easier.

[![To CAM dialog with Top (XY) outline projection selected](/assets/images/first-project/to-cam.webp)](/assets/images/first-project/to-cam.webp)

## Set Up the Milling Job {#setup}

Open **Setup** from the CAM panel. Choose **Milling**, **Fanuc**, program `1000`, offset `G54`, coordinates **WCS** and a **Box** stock. Enter the bounds below and click **Apply**.

| Axis | Minimum | Maximum |
| --- | ---: | ---: |
| X | −60 mm | 60 mm |
| Y | −40 mm | 40 mm |
| Z | −10 mm | 0 mm |

The box leaves `10 mm` around each side of the model in XY. Its top coincides with the model's top surface.

[![Milling Setup with the Fanuc postprocessor, G54 and stock bounds](/assets/images/first-project/milling-setup.webp)](/assets/images/first-project/milling-setup.webp)

## Generate the Four Operations {#operations}

On the **Tools** tab, add a Ø10 flat end mill as `T1`, a Ø6 flat end mill as `T2` and a Ø5 drill as `T3`. The [tool library guide](doc:tools/library#project) shows how to add them to the project.

Use **Add** in the CAM Operations panel. Keep the sequence **Face → Contour2D → Bore → Drilling**. All four operations use a safe level of `Z5` and coolant enabled. The spindle speeds and feeds are set individually for each operation. Use offset registers `H1/D1`, `H2/D2` and `H3/D3` for the respective tools.

### Face and Contour2D {#contour}

1. Add **Face** with the `T1` Ø10 flat end mill. Face uses the Setup stock, so no outline is needed. Set spindle speed to `2000 rpm`, cutting feed to `1600 mm/min` and plunge feed to `100 mm/min`. Set **Top Z** and **Bottom Z** to `0 mm`, depth step to `1 mm`, stock Z to `0 mm`, stepover to `6 mm`, direction to **Zigzag** and overrun to `0 mm`. The example runs at `Z0` and has no programmed facing depth below that surface.

2. Open **Contour2D**. `Shift+click` an edge of the outer boundary on `CAM_REFERENCE` to select the closed profile. Choose `T1`, **Automatic** side and **Profile** mode. Set spindle speed to `2000 rpm` and cutting feed to `1600 mm/min`. Leave plunge feed unspecified (the saved path uses `240 mm/min`). In **Depth Cuts**, set **Top Z** to `0.3 mm`, **Bottom Z** to `−9.7 mm` and depth step to `2 mm`. Use plunge entry and enable straight perpendicular lead-in and lead-out, each `5 mm` long, without arcs. Keep the contour direction unchanged; disable rest milling, finish pass and controller cutter compensation. Generate and check the five cutting levels: `Z−1.7`, `Z−3.7`, `Z−5.7`, `Z−7.7` and `Z−9.7`.

[![Contour2D with the closed exterior boundary and the T1 Ø10 end mill selected](/assets/images/first-project/contour.webp)](/assets/images/first-project/contour.webp)

### Bore the Four Ø10 Holes {#bore}

Select one Ø10 hole on `CAM_REFERENCE`. In **Bore**, enable **Select same diameter** and check that the four corner holes are selected. Choose the `T2` Ø6 flat end mill, **Internal** mode, **Bore diameter** `10 mm` and set **Top Z** to `0.3 mm` and **Bottom Z** to `−9.7 mm`. Set spindle speed to `3000 rpm`, cutting feed to `1500 mm/min`, plunge feed to `100 mm/min` and depth step to `1 mm`. Use a `2 mm` helix step, counterclockwise interpolation, clockwise spindle rotation, `0 mm` radial step and enable lead to center. The saved path makes five descending revolutions followed by one full revolution at the final depth. Zero radial step assumes predrilled openings.

The first screenshot shows the tool-fit error for a cutter that is too large. Choose **T2 Ø6** before generating the four helical paths. The example also uses **G41/G42 tool compensation** with the left side and register `D2`.

[![Bore rejects a cutter whose diameter is not smaller than the selected hole](/assets/images/first-project/bore-tool-fit.webp)](/assets/images/first-project/bore-tool-fit.webp)

[![The generated Bore paths at the four Ø10 corner holes](/assets/images/first-project/bore-paths.webp)](/assets/images/first-project/bore-paths.webp)

### Drill the Twelve Ø5 Holes {#drilling}

1. Select one Ø5 hole and add **Drilling**. Enable **Select same diameter** and check that the list contains twelve holes. The supplied reference contains pairs of semicircles, so the status bar may count 24 DXF curves while the dialog counts twelve holes.

2. Choose drill `T3 Ø5` and cycle `G83`. Set spindle speed to `2500 rpm` and feed to `150 mm/min`. In **Depth Cuts**, set **Top Z** to `0 mm`, **R plane** to `Z2`, **Bottom Z** to `−9.7 mm`, **Peck depth Q** to `3 mm` and **Dwell P** to `1000 ms`. The programmed bottom of Contour2D, Bore and Drilling is `0.3 mm` above the stock bottom at `Z−10`; these paths do not machine through the full stock thickness.

3. In **Hole order**, choose **Selection order** to reproduce the saved route and use **Up** or **Down** to reorder the holes. The first is at `(25, 0)` in CAM XY. The rest follow counterclockwise. After generating, check that the red rapid links follow the ring.

[![Drilling with all twelve same-diameter holes, the T3 drill and G83](/assets/images/first-project/drilling-setup.webp)](/assets/images/first-project/drilling-setup.webp)

[![Red rapid transitions follow the ring of twelve holes](/assets/images/first-project/drilling-order.webp)](/assets/images/first-project/drilling-order.webp)

## Review the Paths and Export NC {#next}

Check all four operations in the CAM panel and use **Play** to review the tool motion in 3D. Use the slider to inspect the transitions between operations and the tool approaches.

> In Material Removal mode, enable **Show stock after all operations up to the selected one** to inspect the remaining stock after the selected operation, including material removed by all preceding operations.

[![MiniCAD playback shows the drill and the paths over the 3D reference plate](/assets/images/first-project/playback.webp)](/assets/images/first-project/playback.webp)

With the four rows still checked, choose **Postprocess** from the CAM context menu and save `1000.nc`. Open it in **Easy G-Code Plot** to verify the operation sequence and follow the `G83` blocks around the ring. You can also use **Simulate** from MiniCAD when Easy G-Code Plot is configured.

[![Postprocess command with all four milling operations checked](/assets/images/first-project/postprocess.webp)](/assets/images/first-project/postprocess.webp)

[![Easy G-Code Plot displays the Fanuc program and its XY toolpaths](/assets/images/first-project/egp.webp)](/assets/images/first-project/egp.webp)

The saved paths illustrate the workflow. Before using a program at the machine, verify the [NC output](doc:postprocessors/nc-export#verification), stock, tool offsets and setup clearances for the real job.
