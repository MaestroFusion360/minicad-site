# Primitives, Holes and B-Rep Operations

Create precise 3D bodies on a standard plane or a planar face. The operations are available in the **3D Objects** panel.

![The 3D Objects panel and a solid model view](/assets/images/solid.png)

## Creating a Primitive {#primitives}

1. In the **3D Objects** panel, choose **Primitives**.
2. Specify the body type and dimensions. For a box, set width, length and height.
3. Choose the XY, XZ or YZ support, or a planar face. X/Y/Z offsets are entered in the support frame. When a face is selected, its center is the local origin.
4. Click **Create**. For example, on XY you can create a `100 × 60 × 10 mm` plate. For bodies with height, the sign sets the direction relative to the support normal.

Each primitive becomes an independent body. Union, subtraction and intersection are performed by a separate boolean command that selects a base body and a tool body.

## Making a Hole {#holes}

In the **Holes** operation, select one planar face of the plate. Specify the center coordinates relative to the face, the diameter and the depth mode. A plain hole, an entry chamfer, a counterbore and a countersink are available. For example, specify a diameter of `6 mm`, the face center and the **Through** mode.

> [!NOTE]
> The depth of a blind hole refers to the cylindrical part. To check part thickness, allow for the drill point cone. When a thread is selected, MiniCAD takes the drilling diameter from the catalogue and keeps the designation. The helical surface is not built.

## Editing and Checking a Body {#operations}

- For a fillet or chamfer, select the body edges. The two-distance chamfer mode also needs a reference face that contains the selected edges.
- For a circular or rectangular array, select bodies or a supported recorded operation, such as a hole.
- To place a body, use the [base point, position and transformations](doc:modeling/transforms).
- To inspect internal geometry and cut a body, use [sections](doc:modeling/sections).
- In the body properties, check the overall dimensions, area and volume. Mass calculation uses the assigned density.

These solid operations require an exact B-Rep, such as a primitive or a STEP body. Before closing the document, [save the required geometry](doc:modeling/exchange#save).
