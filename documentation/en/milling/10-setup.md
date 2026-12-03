# Milling Setup

The Setup links stock, the work coordinate system, the program number and the postprocessor to the operations. Start with it if you plan to simulate the remaining stock or send jobs to a simulator.

MiniCAD supports one CAM Setup per document, shared across all sheets. Multiple independent Setups in the same document are not supported. See [CAM setup and toolpath limitations](doc:limits/scope#cam-setup-toolpaths).

![Contour milling in the MiniCAD CAM workspace](/assets/images/contour-mill.webp)

## Defining Stock {#stock}

1. Switch to CAM, click **Setup** in the operations panel and choose **Milling**.
2. Choose the shape. For a box, enter the X/Y/Z bounds or set XY on the drawing. For a cylinder, enter the XY center, diameter and Z bounds.

### XY Bounds on the Drawing {#stock-on-canvas}

1. In CAM, open the **XY** view. In the **Setup** window, choose **Box** and click **Select on canvas**.
2. When the window is temporarily hidden, click the first stock corner with the left mouse button. Move the pointer to see the rectangle and click the opposite corner.
3. MiniCAD returns the setup window and fills `Xmin`, `Xmax`, `Ymin` and `Ymax` with coordinates from the world coordinate system. Enter `Zmin` and `Zmax` separately.
4. Check the bounds, the work coordinate system and the NC type. Click **Apply**.

[![The MiniCAD Setup window with X/Y/Z stock bounds and the Select on canvas button](/assets/images/setup.webp)](/assets/images/setup.webp)

For example, two clicks at `(0, 0)` and `(100, 60)` define `100 × 60 mm` stock. For a `10 mm` thick plate with zero on the top surface, set `Zmin = −10` and `Zmax = 0`.

`Esc` or a right click returns to Setup with the previous bounds. Set machining dimensions and safe distances in the operation parameters.

## Work Origin and G54–G59 {#wcs}

Stock is defined in world coordinates. For operations, choose the drawing's world coordinate system (WCS) or local coordinate system (LCS), as well as the work offset `G54`–`G59` in the NC program. Check where the zero point is before calculating the first operation. An individual operation can override the inherited coordinate system.

## Tool and Order {#tools}

Open the **Tools** tab and add a milling cutter or drill from the [tool library](doc:tools/library#milling). Check the T number and the H/D compensation registers. Add operations in manufacturing order. If you change the stock or the work origin, check the status of dependent toolpaths and recalculate the outdated ones.

To see what remains of the stock after the calculated operations, click the [Show stock cube](doc:simulation/stock-view#show).
