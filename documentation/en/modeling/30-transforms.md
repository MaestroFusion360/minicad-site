# Moving and Transforming 3D Bodies

In 3D View, select an object and choose an operation in the **3D Objects** panel. The **Position** command moves the base point to the specified coordinates. Rotation, mirroring and scaling use this point as a reference.

## Choosing a Base Point {#base-point}

In the operation list, open **Base point**. In this operation MiniCAD shows the point with a yellow marker.

The examples on this page use the [50 mm box](doc:modeling/solids#primitives), created on XY with zero offsets. Start each example from that original box so that earlier changes do not alter the next result.

| Mode | Where the point is |
| --- | --- |
| **Center** | At the center of the source model's bounding box. |
| **Bounding-box corner** | At the corner with the minimum X, Y and Z coordinates of the source model. When the bounding box is visible, `Shift` and a left click let you choose another corner. |
| **Origin** | At `(0, 0, 0)` of the source model's coordinate system, taking its current placement into account. |
| **Custom** | At a point with the entered world X, Y and Z coordinates. After entering them, click **Apply**. |

For the original cube, **Center** is `(25, 25, 25)` and the minimum **Bounding-box corner** is `(0, 0, 0)`. Changing the base point chooses the reference for subsequent placement and transformations; it does not itself move the body.

## Moving a Body {#move}

1. Choose a suitable base point. To position a plate by its corner, the bounding-box corner is convenient.
2. Open **Position** and specify the target X, Y and Z in the world coordinate system.
3. Click **Apply**. The base point moves to the specified position while the body orientation is preserved.

For example, to shift a body by `30 mm` along X when its base point is currently at `(10, 20, 5)`, enter the target coordinates `(40, 20, 5)`.

**Example: place the cube 100 mm along X**

Select the original cube, choose **Bounding-box corner** in **Base point**, then open **Position** and enter `(100, 0, 0)`. After **Apply**, the cube spans X from `100` to `150 mm`, while Y and Z remain `0–50 mm`. Position fields are target coordinates, not a displacement: entering `100` again does not move the corner another `100 mm`.

## Rotating, Mirroring or Scaling {#transform}

In the **Transform** operation, choose an action, specify its parameters and click **Apply**.

[![The Transform operation in the 3D Objects panel with the Rotate action, the Z axis and a 90° angle](/assets/images/modeling-transform.webp)](/assets/images/modeling-transform.webp)

| Action | Parameters and result |
| --- | --- |
| ![](/assets/icons/rotate.svg) **Rotate** | Choose the world X, Y or Z axis and enter an angle in degrees. The axis passes through the base point. |
| ![](/assets/icons/mirror.svg) **Mirror** | Choose the **Plane normal**. Normal X defines a plane parallel to YZ, normal Y defines XZ and normal Z defines XY. The plane passes through the base point. |
| ![](/assets/icons/scale.svg) **Scale** | Enter a positive factor. For example, `0.5` halves the dimensions relative to the base point. |

**Example: rotate the cube 45° about its center**

1. Start with the original cube at zero offsets. In **Base point**, choose **Center**.
2. Open **Transform**, choose **Rotate**, set axis Z and angle `45°`, then click **Apply**.
3. Check that the center remains `(25, 25, 25)`. The side lengths remain `50 mm`, but the cube is turned in the XY plane. A world-aligned bounding box becomes wider in X and Y; that is not a change to the cube's edge lengths.

[![A 50 mm cube rotated 45° about the Z axis through its center](/assets/images/modeling-box-rotate.webp)](/assets/images/modeling-box-rotate.webp)

A `90°` rotation of a plain cube about its center can look unchanged because the body is symmetric. Use `45°`, or add an asymmetric feature, when checking the effect visually.

**Example: scale the cube to 25 mm**

Start with the original `50 mm` cube again. Choose **Center** as the base point, then **Transform → Scale**, enter `0.5` and apply. Each edge becomes `25 mm`, while the center stays at `(25, 25, 25)`. The resulting world bounds are `12.5–37.5 mm` on every axis. Scaling about the minimum corner instead would keep that corner fixed and give bounds `0–25 mm`.

[![The Scale operation with factor 0.5 applied to the 50 mm cube about its center](/assets/images/modeling-box-scale.webp)](/assets/images/modeling-box-scale.webp)

**Example: mirror about a world plane**

For the original cube, choose **Custom** base point `(0, 0, 0)` and apply the point. In **Transform → Mirror**, select plane normal X and apply. This reflects the body across the YZ plane: X changes from `0–50 mm` to `−50–0 mm`; Y and Z stay unchanged.

The plane passes through the selected base point, not necessarily through the world origin. Mirroring a plain cube about a plane through its center may leave the visible shape unchanged. Use an off-center base point or a body with an asymmetric feature to see which side was reflected.

To verify the result, choose a standard view on the ViewCube and measure the overall dimensions or the position of the required point. Undo and redo for these actions apply to the 3D scene. To preserve the result outside the session, [export the body to STEP or STL](doc:modeling/exchange#save).
