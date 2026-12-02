# What You Can Do in MiniCAD

MiniCAD combines drafting, solid modeling and CNC machining preparation. You can start from your own DXF drawing, a STEP model or a new document.

## Workspaces {#workspaces}

| Workspace | What to use it for | Typical result |
| --- | --- | --- |
| CAD | Build contours, check dimensions, prepare sheets | DXF and a set of sheets for printing |
| 3D View | Inspect an assembly, edit a solid part, build projections | STEP/STL or projections on a drawing |
| CAM | Define stock and tools, calculate toolpaths, generate NC programs | A `.cnc` project and a separate NC program |
| CLI | Run reproducible operations from files and JSON recipes | A new drawing, machining project or JSON report |

## Where to Start {#start}

- For a new part, start with the [first DXF project](doc:basics/first-project).
- For an existing model, use [STEP and STL exchange](doc:modeling/exchange) to choose a suitable route into CAD or CAM.
- For machining, define a [milling](doc:milling/setup), [turning](doc:turning/setup) or [laser setup](doc:laser/amada). Then check the toolpaths and [export the NC program](doc:postprocessors/nc-export).

> [!NOTE]
> `.cnc` stores the drawing and the CAM state. To send a program to a machine, generate a separate NC program through a postprocessor.
