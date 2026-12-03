# Playback and Stock Removal

Use static views to check coordinates, playback to watch tool motion and milling stock calculation to estimate the remaining material.

## Viewing Toolpaths {#play}

1. Generate the operations and select the required rows in machining order.
2. Check the contour in XY, and the axial levels and transitions in XZ or YZ. The static view shows the path of the tool center.
3. Run **Play**. For turning, check the position and orientation of the insert. If operations are outdated, MiniCAD offers to recalculate them before continuing.

![Milling toolpath playback with the tool and a 3D model](/assets/images/cam.webp)

![Turning playback with tool geometry](/assets/images/turning_sim.webp)

## Showing the Stock {#remaining}

In the milling operations panel, click the **Show stock** cube button. MiniCAD builds a solid model of the remainder after the selected row from the Setup and the toolpaths. The calculation and saving order is described in [Stock Removal in Stock View](doc:simulation/stock-view).

> [!WARNING]
> Static toolpaths and playback do not guarantee clearance relative to the holder, fixtures or machine. To simulate from an NC program, use a [compatible simulator](doc:simulation/egp) and check the setup conditions separately.
