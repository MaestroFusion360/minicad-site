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

Fanuc Milling and Fanuc Turn use different output modes. Turning uses the `G18` plane and X diameters. Turning arcs use `I/K` by default, or `R` if the saved Fanuc profile uses radius format. Before changing to the next turning tool, the program outputs `M05`, `M09`, `G28 U0 W0` and `M01` in that order. Cutting sets the beam commands and planar XY motion.

## Generating an NC Program {#export}

1. In **Setup**, specify the controller, the program identifier and the work offset. Open the format settings if necessary.
2. Calculate the operations, check their status and arrange them in manufacturing order.
3. Select the operations to export and run the postprocessor in the CAM panel.
4. In the preview, check the units, order, coordinates, safe levels, compensation and tool changes. Save the NC file.

Changing only the milling postprocessor preserves the calculated toolpaths. After changes to the source, tool or working parameters, the calculation can become outdated. The postprocessor uses the saved result and can reject unsuitable or outdated geometry.

GUI and CLI export check the status of the saved toolpaths and validate events and output coordinates during serialization. The independent validator for the finished NC text is not part of ordinary file export. It runs when MiniCAD generates a program for [Easy G-Code Plot](doc:simulation/egp).

## Formatting Editor and Preview {#format-editor}

In **Setup**, click **Edit** beside **Postprocessor** to open the **Postprocessor Editor**. It configures the output format of the built-in milling and cutting postprocessors. The editor is not available for turning.

| Settings | What you can change |
| --- | --- |
| File | Output extension and comments. |
| Addresses | Spaces between addresses, decimal places, trailing zeros, positive signs, modal coordinates and modal feed. |
| Circular moves | Centre or radius arc format, where supported by the selected postprocessor; timing of cutter compensation cancellation. |
| Blocks | Block numbering, starting N number and increment. |

The right-hand pane previews the NC program and updates when the settings change. Generate CAM operations first so that the preview has toolpaths to export. Compare the output before and after changing a setting, such as decimal places or block numbering.

[![Postprocessor Editor with output formatting settings and an NC program preview](/assets/images/postprocessor_editor.webp)](/assets/images/postprocessor_editor.webp)

Use **Restore defaults** to reset the selected profile. **Import JSON** and **Export JSON** let you transfer formatting profiles. Click **Save** in the editor, then **Apply** in Setup to accept the changes. The preview does not write an NC file; export the program separately through the CAM panel.

## Checking Before Use {#verification}

For milling, Safe Z must be above the top of the source stock, including after NC rounding. The drilling R plane must be at or above its top. Export warnings can relate to feed, precision, arcs or controller settings. Address them before transferring the file.

> [!WARNING]
> NC syntax and geometry checking does not account for the specific axis travel, part clamping, fixtures and all machine parameters. Before starting the machine, compare the NC program with the process and the controller requirements.
