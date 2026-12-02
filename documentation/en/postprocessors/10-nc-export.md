# Postprocessors and NC Export

A postprocessor translates saved toolpaths into a controller dialect. Choose the controller for the Setup type and check the NC program before sending it to the machine.

## Supported Output {#controllers}

| Setup | Controller | CLI identifier | Default extension |
| --- | --- | --- | --- |
| Milling | Fanuc Milling | `fanuc` | `.nc` |
| Milling | Heidenhain iTNC 530 | `itnc530` | `.h` |
| Milling | Sinumerik 840D | `sin840d` | `.mpf` |
| Turning | Fanuc Turn Type A | `fanuc` | `.nc` |
| Cutting | AMADA Laser | `amada_laser` | `.nc` |

Fanuc Milling and Fanuc Turn use different output modes. For a turning profile, the `G18` plane and X diameters are used. Cutting sets the beam commands and planar XY motion.

## Generating an NC Program {#export}

1. In **Setup**, specify the controller, the program identifier and the work offset. Open the format settings if necessary.
2. Calculate the operations, check their status and arrange them in manufacturing order.
3. Select the operations to export and run the postprocessor in the CAM panel.
4. In the preview, check the units, order, coordinates, safe levels, compensation and tool changes. Save the NC file.

Changing only the milling postprocessor preserves the calculated toolpaths. After changes to the source, tool or working parameters, the calculation can become outdated. The postprocessor uses the saved result and can reject unsuitable or outdated geometry.

## Checking Before Use {#verification}

For milling, Safe Z must be above the top of the source stock, including after NC rounding. The drilling R plane must be at or above its top. Export warnings can relate to feed, precision, arcs or controller settings. Address them before transferring the file.

> [!WARNING]
> NC syntax and geometry checking does not account for the specific axis travel, part clamping, fixtures and all machine parameters. Before starting the machine, compare the NC program with the process and the controller requirements.
