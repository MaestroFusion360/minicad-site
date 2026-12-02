# File Formats and Data Exchange

Choose the format based on what must remain editable and where the result will be opened.

## Format Matrix {#formats}

| Format | Input | Output and purpose |
| --- | --- | --- |
| DXF | 2D geometry, layers, MiniCAD sheets | Native drawing. CAM can be stored in a paired `.cam.json` file. |
| DWG | Import through the built-in converter | Saving to DXF or a CNC project. |
| CNC (`.cnc`) | Drawing and machining project | A single [MiniCAD archive](doc:exchange/cnc-project). |
| STEP | Exact bodies and assemblies, extraction of planar sections | Exact bodies, assemblies and supported stock calculation results. |
| STL | Triangle mesh for 3D and auxiliary geometry | A triangulated surface. |
| SVG / PDF | — | SVG through the CLI, PDF through vector sheet printing. |
| NC and controller formats | — | An NC program through a [postprocessor](doc:postprocessors/nc-export). |

## Importing DWG {#dwg}

Open DWG through **File → Open document** or drag it into the window. MiniCAD converts the file to a temporary DXF. If the converter reports lost elements, review the message and decide whether the result is suitable. Save a copy to DXF or CNC. Support for DWG versions, sheets and unsupported object types is limited by the converter.

## Checking After Import {#verify}

Compare the units, overall dimensions, layers and the presence of important objects. When preparing CAM, check contour closure and hole center positions. For 3D, see [STEP and STL exchange](doc:modeling/exchange) to distinguish an exact body from a mesh.
