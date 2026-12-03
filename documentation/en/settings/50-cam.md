# CAM, Simulator and NC Output Settings

This tab sets paths to external programs and postprocessing parameters. The Setup, tool, depth and other operation parameters are stored in the project.

[![The CAM tab with simulator paths, editor settings and NC export limits](/assets/images/docs-options-cam.webp)](/assets/images/docs-options-cam.webp)

## Simulator and Stock File {#simulator}

| Field | Purpose |
| --- | --- |
| `easy_gcode_plot.exe` | The path to the graphical program started by **Simulate**. |
| `easy_gcode_plot_cli.exe` | The path to the Easy G-Code Plot console build for supported integration scenarios. |
| **Export stock STL** | Adds an auxiliary model for supported simulation. Building it requires OCP. |

To run from the interface, specify the path to the graphical executable, save the settings and test the action according to the [Easy G-Code Plot instructions](doc:simulation/egp#run).

## Where NC Programs Are Saved {#output}

**Output Folder** sets the initial folder of the save dialog. When the field is empty, the drawing folder is used. **NC File Editor** specifies the editor executable. When **Open NC file in editor** is enabled, MiniCAD launches it with the saved path after writing the NC program.

## Geometry and Export Limits {#limits}

| Field | Default value | What it checks |
| --- | --- | --- |
| Tolerance | `0.002 mm` | Deviation in output and toolpath approximation. |
| Minimum arc radius | `0.01 mm` | Lower limit for arc output applicability. |
| Maximum arc radius | `1000 mm` | Upper limit for arc output applicability. |
| Minimum chord length | `0.25 mm` | Limit for a short arc section. |
| Maximum feed | `5000 mm/min` | Warning threshold during export. |

The postprocessor can break an unsuitable arc into linear moves while respecting the tolerance. When compensation is active, separate rules apply to exact arcs. The settings affect the preview and export of applicable NC programs. Changing the feed threshold does not change the feed specified in the operation. Before export, see the [controller and program checks](doc:postprocessors/nc-export#verification).
