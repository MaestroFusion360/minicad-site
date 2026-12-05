# Contours, Pockets and Milling Toolpaths

The strategy determines how the tool motion is derived from DXF geometry. First decide where the tool should pass and what material must be left.

![Pocket milling toolpaths in MiniCAD](/assets/images/pocket-cam.webp)

## Choosing an Operation {#strategies}

| Strategy | Input and result |
| --- | --- |
| Contour2D | An open or closed profile, side, direction, lead-in, lead-out and number of passes. The toolpath follows the profile. |
| Pocket | A closed boundary and islands, depth and stepover. The cutter fills the available region. |
| Adaptive | Closed contours, optimal load and geometric tolerance. **Inside** clears closed pockets and can leave islands. **Outside** clears stock around closed outer part profiles and requires a Milling Setup with rectangular stock. |
| Open Pocket | An open wall and, when a Setup exists, the stock bounds. The cutter removes material inside the selected pocket region. See the [dedicated article](doc:milling/open-pocket). |
| Face | The stock bounds from Setup and the pass direction. Zigzag and one-way passes are available. Overrun adds travel on each end of a pass beyond the stock boundary and cutter radius. |
| Engrave | Supported TEXT/MTEXT. The result follows the font outlines. |
| Chamfer | A profile and a chamfer mode with the working tool parameters. |

Drilling, boring and thread milling are described in [hole machining](doc:milling/holes).

Milling has no general Toolpath Extensions command for extending or widening a calculated path. Lead-in and Lead-out in supported operations, such as Contour2D, add approach and exit moves without extending the original path. Face uses the separate **Overrun** parameter described above. See [CAM setup and toolpath limitations](doc:limits/scope#cam-setup-toolpaths).

## Calculating an Outer Contour {#example}

1. Open CAM and add **Contour2D**. Select the closed contour of the test plate.
2. Specify the outside, the tool, the top and bottom Z, the safe height, the feed and the spindle speed.
3. Set the depth step and the entry and exit parameters. Add stock allowance or passes if the process requires them.
4. Generate the toolpath. In the top view check the compensation side and closure; in the side view check the levels and leads.

The dialog keeps the geometry, the side, the cutter and the cutting data on **General**, and the remaining parameters on **Rest Milling**, **Side Cuts**, **Depth Cuts** and **Lead in/out**.

[![The Contour2D dialog on the General tab with the selected contour, the right side, the cutter and the cutting data](/assets/images/contour_dialog.webp)](/assets/images/contour_dialog.webp)

For an open profile, the side depends on the traversal direction. If the arrows are reversed, reconsider the left or right side selection.

## Filling a Closed Pocket {#pocket}

Pocket opens the same dialog without **Lead in/out** and **Milling mode**: **General** holds the closed region, the side, the cutter and the cutting data, and **Rest Milling**, **Side Cuts** and **Depth Cuts** hold the remaining parameters.

[![The Pocket dialog on the General tab with the selected closed region, the right side, the cutter and the cutting data](/assets/images/pocket_dialog.webp)](/assets/images/pocket_dialog.webp)

The cutter fills the closed region with offset passes, stays inside the boundary, leaves the islands uncut and enters from the boundary along a lead-in. Check the entry point, the innermost pass and the islands before generating the program.

[![The Pocket toolpath filling a closed rounded region with offset passes and a lead-in](/assets/images/pocket.webp)](/assets/images/pocket.webp)

## Rest Material and Walls {#rest}

Rest Milling for Contour and Pocket estimates the areas inaccessible to the previous cutter from the specified diameter and allowance. Wall finishing adds passes along the nominal boundary after the roughing passes. Check the accessibility of internal corners and individual islands. To build and export a stock model after several operations, open [Stock View](doc:simulation/stock-view).
