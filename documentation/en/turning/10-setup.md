# Turning Setup and Tools

Turning CAM calculates two-axis XZ toolpaths for cylindrical stock. Turning Setup uses Fanuc Turn Type A.

Turning uses the document's single CAM Setup. Multiple independent Setups in the same document are not supported. See [CAM setup and toolpath limitations](doc:limits/scope#cam-setup-toolpaths).

## How the XZ Profile Is Drawn in CAD {#coordinates}

The editable CAD drawing is stored in DXF XY coordinates. Turning interprets that drawing as an axial/radial sketch:

| Drawing coordinate, relative to the selected work origin | Turning meaning |
| --- | --- |
| Horizontal DXF X | Machine Z: distance along the spindle axis. |
| Vertical DXF Y | Radius from the spindle axis. The NC program outputs twice this value as X diameter. |

For example, drawing point `(-60, 20)` means `Z = −60 mm`, radius `20 mm`, or NC diameter `X = 40 mm`. Do not draw the vertical coordinate as diameter `40`, or the resulting diameter would be `80 mm`. For the usual front-face origin, the part extends left toward negative Z and its working outer profile lies above the horizontal axis at positive radius.

Changing a CAM preview to **XZ** does not convert a drawing into this profile. Side previews hide DXF geometry and disable its picking; prepare and select the contour in CAD or the normal **XY** canvas. The turning operation interprets the selected 2D geometry using the mapping above.

## Stock Dimensions {#stock}

1. In CAM, open **Setup** and choose the turning type.
2. Specify the outer diameter, the length and the Z coordinate of the front face. For boring or internal roughing (ID), specify the existing pilot bore diameter.
3. Check the work origin. When selecting on the drawing, two corners of the Z/radius rectangle are used. The radial dimension is converted to a diameter.
4. Apply the parameters and move on to tool selection.

For a sample stock, specify an outer diameter of `50 mm`, a length of `70 mm` and the front face at `Z0`. For [internal roughing](doc:turning/toolpaths#rough-profile), the selected insert must fit into the existing bore with the required clearance.

## Choosing a Tool {#tools}

On the **Tools** tab, add an insert or an axial drill from the [tool library](doc:tools/library#turning). In the operation parameters, select the T number from the project table.

![The turning panel and a machining toolpath](/assets/images/turning.webp)

For profile turning, keep an unambiguous chain of lines and arcs. In the drawing, the radial coordinate of the profile and the X diameter in the turning NC program have different scales. Check the output diameter in the [toolpath and preview](doc:turning/toolpaths).

## Example: Prepare a STEP Bushing for Turning {#step-example}

Use a simple cylindrical bushing with an outside diameter of `40 mm`, a through bore of `20 mm` and a length of `60 mm`. The example prepares an outside profile; the internal profile is selected separately for boring. The screenshots in the [To CAD guide](doc:modeling/exchange#handoff) show the view-selection and layer controls on another part; the same controls apply to this bushing.

**1. Orient the actual body in 3D View**

Open the STEP model in **3D View** through **File → Import STEP** and select the bushing in **3D Objects → Objects**. For this workflow, align its axis of revolution with the model's world X axis and choose the end toward +X as the front face. This model X direction will become horizontal in the longitudinal section; it is not the NC X diameter direction.

If the imported bushing's axis initially follows model Z, choose **Base point → Center**, then **Transform → Rotate**, world axis Y, angle `90°`, and click **Apply**. Check its actual orientation with the ViewCube and measurements. Camera orbit alone does not rotate the body for export. For other starting orientations, choose the rotation that puts the spindle axis along world X rather than applying this angle blindly.

**2. Transfer a longitudinal section**

Click **To CAD**. Clear the default **Top**, **Front** and **Right** checkboxes and select only **Section Y**. Confirm with **OK**. With the bushing axis along model X, this central XZ section shows both the outer surface and the bore. An ordinary **Front** view also runs along the part, but omits hidden edges and may not reveal the bore. **Right** looks along the bushing axis and gives an end view, not a longitudinal turning profile.

**3. Separate reference geometry from the working layer**

In the CAD **Layers** panel, leave **Show** enabled for `3D_SECTION_Y`. Switch off any other `3D_*` projections and `CAM_REFERENCE` if they are present. Use **View → Fit drawing**. For this bushing, the centered section has horizontal bounds `−30…30 mm`, outer surfaces at vertical `±20 mm` and bore surfaces at `±10 mm`. It contains two wall outlines, not one automatically selected machining profile.

Before locking the reference layer, move the section so that its right-hand front face lies at drawing X `0`. Select its geometry and use **Modify → Move** with base point `(30, 0)` and target `(0, 0)`, equivalent to displacement `(-30, 0)`. Leave **Keep originals** off. If using the Move panel's X/Y fields, enter displacement X = `−30`, Y = `0`, rather than the target point coordinates. The section now spans horizontal `−60…0 mm`, with its axis still at vertical `0`.

Clear the selection. Click **Add layer** (`+`), name it `TURN_PROFILE`, enable **Show**, leave **Lock** off and check its **Status** to make it current. Lock `3D_SECTION_Y` as a reference while drawing the working contour.

**4. Create only the required machining contour**

For this simple outside cylinder, use **Draw → Polyline** on `TURN_PROFILE` and snap to the outer-front and outer-rear section endpoints at `(0, 20)` and `(-60, 20)`. Leave **Closed** off. With focus on the drawing canvas, press `Enter` after the two points to finish the polyline. This open axial line describes the outside diameter `40 mm` over the `60 mm` length. It is enough for the outside profile in this example; do not add the lower half of the section, the bore or the end-view circles to that selection.

For a stepped bushing or flange, follow the required outside boundary with a connected line/arc chain, keeping the real radii and axial distances. A closed part outline is also supported where unambiguous, but selecting both disconnected walls of a hollow section together is not one connected profile. For boring, prepare a separate internal profile, such as `(0, 10)` to `(-60, 10)` for this bore, and use the appropriate ID operation.

Turn off **Show** for the reference section when the working profile is ready. Keep only `TURN_PROFILE` visible, clear the previous selection and select the new polyline. Check its coordinates and length with [Measure](doc:cad/measure). The transfer preserves physical sizes; do not scale the radial coordinates to diameters.

**5. Configure the stock and generate a checked operation**

Switch to CAM, open **Setup**, choose **Turning**, and use WCS as the coordinate system for the drawing positioned above. Set **Outer diameter** to `44 mm`, **Length** to `64 mm`, **Front Z** to `0`, and **Inner diameter / pilot bore** to `20 mm` only if the real blank already has that through hole. These are stock dimensions, not the finished bushing dimensions. Click **Apply**.

Add a suitable outside-turning insert in **Tools**. With the working polyline selected on the normal XY canvas, create **Rough**, choose **OD (outside)**, the tool, radial step and cutting data, and generate the operation. Check that the target cylinder is `X40`, the axial extent is `Z0…Z−60`, and the approaches stay outside the stock. Follow with **Finish** if required, then [play back the toolpath](doc:simulation/playback) and [check the NC output](doc:postprocessors/nc-export#verification).
