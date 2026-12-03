# Open Pocket

Open Pocket machines a region with one or more sides open to the edge of the stock. How you specify it depends on whether a milling Setup exists.

## Boundary and Side {#boundary}

| What is defined | Which geometry is allowed |
| --- | --- |
| Without a Setup | A simple U-shaped wall without islands. The open entry follows from the shape of the selected wall. |
| With a Setup | The selected open walls and the stock bounds form an unambiguous region. Islands can be left inside when the geometry is supported. |

Choose the **Open Pocket** operation and specify the wall. When a Setup is used, the ends of the wall must meet the stock boundary. The right or left side is selected according to the direction of the source chain and must define a single region.

[![Open Pocket toolpath filling the region of an open U-shaped wall and entering from the open side](/assets/images/openpocket.webp)](/assets/images/openpocket.webp)

## Calculation Order {#example}

1. For a test rectangular block, define a U-shaped wall open to one side of the stock.
2. Choose the cutter, final depth, depth and width steps, allowance and lead method.
3. Generate the toolpath. Check that the passes stay inside the selected region and that the cutter enters from an allowed side.

A Contour2D pass over the same open wall follows the chain on the chosen side and does not fill the region; its open ends show where the tool enters and leaves.

[![A Contour2D pass along the same open wall, staying on the chosen side](/assets/images/opencontour.webp)](/assets/images/opencontour.webp)

> [!WARNING]
> Branches, ambiguous closure or narrow places can make calculation impossible. Check the chain connectivity, that its ends meet the stock and that it is accessible for the selected diameter.
