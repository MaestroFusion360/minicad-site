# Open Pocket

Open Pocket machines a region with one or more sides open to the edge of the stock. How you specify it depends on whether a milling Setup exists.

## Boundary and Side {#boundary}

| What is defined | Which geometry is allowed |
| --- | --- |
| Without a Setup | A simple U-shaped wall without islands. The open entry follows from the shape of the selected wall. |
| With a Setup | The selected open walls and the stock bounds form an unambiguous region. Islands can be left inside when the geometry is supported. |

Choose the **Open Pocket** operation and specify the wall. When a Setup is used, the ends of the wall must meet the stock boundary. The right or left side is selected according to the direction of the source chain and must define a single region.

## Calculation Order {#example}

1. For a test rectangular block, define a U-shaped wall open to one side of the stock.
2. Choose the cutter, final depth, depth and width steps, allowance and lead method.
3. Generate the toolpath. Check that the passes stay inside the selected region and that the cutter enters from an allowed side.

> [!WARNING]
> Branches, ambiguous closure or narrow places can make calculation impossible. Check the chain connectivity, that its ends meet the stock and that it is accessible for the selected diameter.
