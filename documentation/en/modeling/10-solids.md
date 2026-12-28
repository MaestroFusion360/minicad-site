# Primitives, Holes and B-Rep Operations

Create precise 3D bodies, cut holes, combine solids and repeat bodies or features. Switch to **3D View** and use the operation selector in the **3D Objects** panel. The examples below start with a `50 × 50 × 50 mm` box.

## Creating a Primitive {#primitives}

**Available shapes**

| Primitive | Dimensions and options |
| --- | --- |
| ![](/assets/icons/solid-box.svg) **Box** | Width, length and height. |
| ![](/assets/icons/solid-cylinder.svg) **Cylinder** | Radius and height. |
| ![](/assets/icons/solid-sphere.svg) **Sphere** | Radius. |
| ![](/assets/icons/solid-cone.svg) **Cone** | Bottom radius, top radius and height. |
| ![](/assets/icons/solid-torus.svg) **Torus** | Major radius and minor radius. |
| ![](/assets/icons/solid-prism.svg) **Prism** | Radius and height; triangular, hexagonal or polygonal profile with a specified number of sides. |
| ![](/assets/icons/solid-pyramid.svg) **Pyramid** | Number of sides, radius, top radius and height. |

**Example: create a 50 mm cube**

1. Start a new document, switch to **3D View** and choose **Primitives → Box** in the **3D Objects** panel.
2. Set **Width**, **Length** and **Height** to `50 mm`.
3. Use the XY base plane and leave all three **Offsets** at `0`. If another support is active, enable **Show planes** and select XY before creating the body.
4. Click **Create**. The new box spans `0–50 mm` along X, Y and Z and appears as a body row in **Objects**.

[![A 50 × 50 × 50 mm box with its dimensions and zero offsets in the Primitives panel](/assets/images/modeling-box-50.webp)](/assets/images/modeling-box-50.webp)

For another orientation, choose XZ or YZ, or select a planar face as the support. Offsets follow that support's coordinate frame; when using a face, its center is the local origin and its normal points outward. For primitives with a height, a negative height builds in the opposite direction to the support normal. Check the support and offsets before clicking **Create**.

Each primitive becomes an independent body. Union, subtraction and intersection are performed by a separate boolean command that selects a base body and a tool body.

## Making a Hole {#holes}

**Plain and stepped holes**

1. Select the box and choose **Holes**. Use **Select** beside **Face** to choose one planar face.
2. Enter the hole center in **Position**. These coordinates follow the selected face's X/Y axes, measured from the scene origin projected onto that face. They are not automatically measured from the face center; check the preview before applying the cut.
3. Choose **Plain**, **Entry chamfer**, **Counterbore** or **Countersink**. Set the diameter and the additional entry or head dimensions shown for that type.
4. Choose **Blind** and enter a depth, or choose **Through all**. For a blind hole, also choose the drill point or enter a custom drill angle. Click **Apply**.

For a first cut in the cube, use a plain `6 mm` hole in **Through all** mode, positioned inside the top face. Use a [display section](doc:modeling/sections#display) to inspect a blind hole and its bottom geometry.

> [!NOTE]
> The depth of a blind hole ends at the full-diameter shoulder. The drill point cone extends beyond it. Allow for that extra depth when checking the remaining wall thickness; a custom drill angle of `0°` gives a flat bottom.

**Holes prepared for tapping**

The **Thread** list is a metric thread catalogue for choosing the tap-drill diameter. Select the required nominal diameter and pitch. MiniCAD fills the read-only **Drill diameter** field from the catalogue and retains the thread designation with the hole. Choose **No thread** to return to a freely entered plain-hole diameter.

In the cube example, select its top face, enter Position X = `25` and Y = `25`, choose **M8 × 1.25** and **Through all**, then click **Apply**. The catalogue sets the drill diameter to `6.7 mm`. The result is a centered smooth-walled hole through the cube, ready for a later tapping operation.

[![The Holes panel showing a metric thread catalogue selection and its read-only drill diameter](/assets/images/modeling-hole-catalog.webp)](/assets/images/modeling-hole-catalog.webp)

> [!IMPORTANT]
> This creates the hole prepared for tapping. It does not model helical thread geometry or draw a conventional thread representation on the 3D body. The designation and drilling diameter do not make the hole a modeled thread. Drawing thread symbols are a separate [2D annotation command](doc:drawings/hardware#thread).

## Editing and Checking a Body {#operations}

**Boolean and edge operations**

Use **Boolean** to combine two exact bodies: **Union** joins their volumes, subtraction removes the tool body from the base body, and intersection keeps their shared volume. Check which body is the base and which is the tool before applying the operation.

For a fillet or chamfer, select the body edges. The two-distance chamfer mode also needs a reference face that contains the selected edges.

See [selecting bodies, faces, edges and points](doc:modeling/selection) for the selection controls in 3D View.

**Rectangular body array: six cubes**

1. Start from the original untransformed `50 × 50 × 50 mm` box. Select its top-level body row in **Objects** and choose **Rectangular array**.
2. Choose the XY plane, counts `3` and `2`, steps `70 mm` and `70 mm`, and grid angle `0°`.
3. Apply the array. The result has six bodies, including the original: three along X and two along Y. Each step is the displacement between corresponding points on adjacent bodies, so the `50 mm` cubes have `20 mm` gaps.

[![Six 50 mm cubes in a 3 × 2 rectangular body array with 70 mm steps](/assets/images/modeling-array-rectangular.webp)](/assets/images/modeling-array-rectangular.webp)

Both counts include the original position; the total number of placements is their product. The plane defines the two array directions. The grid angle rotates those directions within that plane without rotating the bodies themselves. To make a single row, set the second count to `1`.

**Circular body array: six positions around Z**

1. Start again with one untransformed box. Use [Base point and Position](doc:modeling/transforms#move) to move its minimum bounding-box corner to `(100, 0, 0)`.
2. Select the box body row and choose **Circular array**. Set count `6`, total angle `360°`, axis Z and center `(0, 0, 0)`.
3. Enable **Rotate copies** and apply. Six cubes, including the original, are placed at `60°` intervals around Z, with their orientations rotating around the array center.

[![Six cubes arranged around the world Z axis in a full circular array](/assets/images/modeling-array-circular.webp)](/assets/images/modeling-array-circular.webp)

A full `360°` array does not add another copy at the endpoint. For a partial arc with more than one placement, the total angle spans the first and last positions: for example, count `3` and `180°` give `90°` intervals. With **Rotate copies** off, each body's orientation stays unchanged while its base point follows the circle. Move the source away from the array axis before creating the array so the copies do not overlap at the center.

**Repeating a feature instead of a body**

Selecting top-level body rows creates body copies. To repeat a supported recorded operation, such as a hole, select its single child row in **Objects** before choosing an array. That repeats the feature on its body rather than creating a set of whole cubes. Keep all repeated cuts within the intended body and inspect the result.

**Checking and saving**

- To place a body, use the [base point, position and transformations](doc:modeling/transforms).
- To inspect internal geometry or split a body, use [sections](doc:modeling/sections).
- In the [body properties](doc:modeling/body-properties), check the overall dimensions, area and volume. The original cube has a volume of `125000 mm³`; mass calculation uses the assigned density.

These solid operations require an exact B-Rep, such as a primitive or a STEP body. Before closing the document, [save the required geometry](doc:modeling/exchange#save).
