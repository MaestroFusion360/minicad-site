# 3D Sections, Splitting a Body and DXF Outlines

Open **3D Objects → Section** in 3D View mode. **Display section** opens the internal geometry for inspection. **Split body** creates separate solid parts.

## Specifying a Section Plane {#plane}

Choose an axis and enter the plane coordinate in the world coordinate system. For example, if a body spans X from `0` to `100 mm`, the X axis and the coordinate `50 mm` define a plane in the middle of that range.

| Axis | Section plane |
| --- | --- |
| X | Parallel to YZ, X constant. |
| Y | Parallel to XZ, Y constant. |
| Z | Parallel to XY, Z constant. |

## Inspecting Internal Geometry {#display}

1. Select a STEP or STL object and the **Display section** mode.
2. Specify the axis, coordinate and side in the **Keep** field. For example, for the plane `X = 50` the positive side keeps the visible part toward larger X.
3. Click **Apply**. Rotate the model to inspect the revealed geometry.
4. Click **Clear** to see the whole object again.

The mode clips the displayed mesh while preserving the source body. After moving or transforming the object, set the section for its new position.

[![A plate section in MiniCAD with the X axis selected and the positive side visible](/assets/images/modeling-section.webp)](/assets/images/modeling-section.webp)

## Splitting a Body with a Plane {#split}

1. Select one exact B-Rep body, for example an imported STEP body or a primitive.
2. In **Section**, choose **Split body**, specify the axis and a coordinate inside the body, then click **Apply**.
3. The source body is replaced by separate parts in the 3D Objects list. Select the required part to move it, measure it or export it to STEP.

> [!TIP]
> First use **Display section** to check the selected plane and the internal features of the model. Then use that plane to split the body.

## Getting Section Outlines in DXF {#dxf}

- In 3D View, select the exact body, click **To CAD** and select the required **Section X**, **Section Y** or **Section Z** options. MiniCAD creates planar contours on drawing layers. When preparing drawings, add [hatching](doc:drawings/hatching) if required.
- For a series of sections, switch to CAD and choose **File → Import STEP**. Specify the base planar face and the **Z step**. MiniCAD writes contours to DXF layers at the specified interval relative to the base face.
