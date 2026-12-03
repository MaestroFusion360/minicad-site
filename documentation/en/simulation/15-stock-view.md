# Stock Removal in Stock View

The **Show stock** cube button in the CAM panel builds a B-Rep solid model of the remaining material. The model is calculated from the current milling Setup and toolpaths. It can be inspected in 3D and saved to STEP or STL.

## Building the Stock Remainder {#show}

1. In the [milling Setup](doc:milling/setup#stock), define a box or a cylinder. Check the bounds and the work origin.
2. Calculate the operations and arrange them in machining order. Select the row after which you want to see the stock.
3. Click the **Show stock** cube and wait for the calculation. If the toolpaths are outdated, MiniCAD offers to recalculate the required operations.
4. To view another stage, press `Esc`, select another row and click the cube again.

MiniCAD subtracts from the stock the volume swept by the cutting part of the tool. For example, when the third operation is selected, the calculation includes the first, second and third rows of the active sheet. Without a selected row, all operations on the sheet are included. If the sheet is empty, the source stock from the Setup is displayed.

[![The milling stock remainder in MiniCAD after drilling and pocket machining](/assets/images/stock-view.webp)](/assets/images/stock-view.webp)

## Saving the Model to STEP or STL {#export}

1. Right-click in the 3D stock view.
2. Choose **Export STEP/STL**.
3. Specify the file path and format.

| Format | What is saved |
| --- | --- |
| STEP (`.step` or `.stp`) | The B-Rep solid geometry of the remainder for further work in CAD. |
| STL (`.stl`) | A triangle mesh of the remainder surface. |

The coordinates of the exported model are in the world coordinate system (WCS), in millimetres. To compare two stages, save the remainder after each one to a separate STEP file.

## How the Model Is Updated {#recalculate}

The calculation runs in the background. MiniCAD keeps intermediate results and reuses them when a stage is reopened. Changing a toolpath, tool or offset requires recalculating the affected and following operations. Changing the stock shape starts the calculation from the original Setup.

> [!NOTE]
> For supported milling cutters and axial drills, the model accounts for cutting moves. Unsupported tools, inclined and helical moves can produce a partial result. Check collisions and the actual allowance separately.
