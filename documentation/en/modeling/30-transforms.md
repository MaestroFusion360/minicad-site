# Moving and Transforming 3D Bodies

In 3D View, select an object and choose an operation in the **3D Objects** panel. The **Position** command moves the base point to the specified coordinates. Rotation, mirroring and scaling use this point as a reference.

## Choosing a Base Point {#base-point}

In the operation list, open **Base point**. In this operation MiniCAD shows the point with a yellow marker.

| Mode | Where the point is |
| --- | --- |
| **Center** | At the center of the source model's bounding box. |
| **Bounding-box corner** | At the corner with the minimum X, Y and Z coordinates of the source model. When the bounding box is visible, `Shift` and a left click let you choose another corner. |
| **Origin** | At `(0, 0, 0)` of the source model's coordinate system, taking its current placement into account. |
| **Custom** | At a point with the entered world X, Y and Z coordinates. After entering them, click **Apply**. |

## Moving a Body {#move}

1. Choose a suitable base point. To position a plate by its corner, the bounding-box corner is convenient.
2. Open **Position** and specify the target X, Y and Z in the world coordinate system.
3. Click **Apply**. The base point moves to the specified position while the body orientation is preserved.

For example, to shift a body by `30 mm` along X when its base point is currently at `(10, 20, 5)`, enter the target coordinates `(40, 20, 5)`.

## Rotating, Mirroring or Scaling {#transform}

In the **Transform** operation, choose an action, specify its parameters and click **Apply**.

| Action | Parameters and result |
| --- | --- |
| **Rotate** | Choose the world X, Y or Z axis and enter an angle in degrees. The axis passes through the base point. For example, a `90°` rotation about Z changes the part orientation in the XY plane. |
| **Mirror** | Choose the **Plane normal**. Normal X defines a plane parallel to YZ, normal Y defines XZ and normal Z defines XY. The plane passes through the base point. |
| **Scale** | Enter a positive factor. For example, `0.5` halves the dimensions relative to the base point. |

[![The Transform panel with a 3D body rotated 90° about the Z axis](/assets/images/modeling-transform.png)](/assets/images/modeling-transform.png)

To verify the result, choose a standard view on the ViewCube and measure the overall dimensions or the position of the required point. Undo and redo for these actions apply to the 3D scene. To preserve the result outside the session, [export the body to STEP or STL](doc:modeling/exchange#save).
