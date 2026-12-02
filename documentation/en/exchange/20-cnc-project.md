# Storing and Sharing a CNC Project

`.cnc` combines the drawing and the machining parameters in one file. It is the MiniCAD working project from which a separate NC program can be produced for the selected controller.

## Structure and Format Choice {#structure}

| Inside the archive | Purpose |
| --- | --- |
| `manifest.json` | Container version and units |
| `drawing.dxf` | Geometry, layers, sheets and work origins |
| `cam.json` | Setup, operations, tools, toolpaths and, when present, the auxiliary mesh |

In CAM, the **Save as** command offers CNC by default. To remain compatible with an existing process, you can choose DXF. In that case, transfer the drawing together with the corresponding `.cam.json`. Ordinary saving keeps the current format.

## Sharing the Project {#share}

1. Save the working copy as `.cnc`.
2. Open the file after saving and check the Setup, tools and operation order.
3. Send the whole `.cnc` to the project recipient. For the machine, generate a [separate NC program](doc:postprocessors/nc-export).

> [!NOTE]
> If the calculation data is marked as outdated after a change to the source geometry or the calculation version, rebuild the toolpaths before export.
