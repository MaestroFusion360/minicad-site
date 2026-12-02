# Simulation in Easy G-Code Plot

MiniCAD sends the NC program, stock information and tool geometry to a compatible Easy G-Code Plot. An installed simulator with support for the corresponding bundle v2 is required.

## Preparing and Running {#run}

1. In **Options → CAM**, specify the Easy G-Code Plot executable.
2. Define the stock, check the work origin and select the required operations. The selected sequence requires a zero work origin.
3. Click **Simulate**. MiniCAD prepares `program.nc` and `simulation.json`, then starts the simulator. For milling, with the option enabled, `stock.stl` can be passed as an auxiliary model.
4. In the simulator, check that the expected operations, coordinate system and tool have been loaded.

## What Is Simulated {#model}

For milling, the simulator receives the rectangular stock bounds, including the envelope of cylindrical milling stock. The STL can supplement visual verification. For turning, the package contains a cylinder and a pilot bore. For cutting, the handoff is not available.

If a toolpath is outdated, recalculate it before simulation. If the package export fails, the simulator is not started. To check compatibility, first try one previously calculated operation.
