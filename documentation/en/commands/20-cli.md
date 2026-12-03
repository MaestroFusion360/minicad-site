# MiniCAD Command Line

The CLI runs drawing and CAM commands from input files and JSON recipes. It is suitable for repeatable checks, batch calculation and export without the graphical application.

![A MiniCAD command-line session](/assets/images/cli.webp)

## Starting the CLI {#launch}

In the desktop application, choose **File → CLI**. In the new terminal, the `minicad` command is available for the session. The working folder is taken from the saved document, and the path can be read from the `MINICAD_FILE` variable. After saving the drawing from the [first project](doc:basics/first-project), try the commands below.

```powershell
minicad --help
minicad inspect $env:MINICAD_FILE --json
minicad render $env:MINICAD_FILE --output plate.svg
```

You can also run `minicad_cli.exe` explicitly from the ready-made build. From source, the entry point is `uv run python cad_cli.py`.

## Commands by Task {#commands}

| Command | Purpose |
| --- | --- |
| `inspect`, `render` | Check geometry and export SVG |
| `cad apply`, `cad validate` | Apply or validate a CAD recipe |
| `cad fasteners` | List the available fastener standards and sizes |
| `cam generate`, `cam regenerate` | Build operations from a recipe or recalculate saved ones |
| `cam validate` | Calculate operations from a recipe on a private copy without writing an output project |
| `cam list`, `cam stock-removal` | List operations or calculate the milling stock remainder through an operation on the active sheet. The remainder can be saved as STEP or STL |
| `cam postprocess` | Export an NC program from saved operations |
| `3d extrude`, `3d revolve` | Build STEP or STL bodies from closed DXF profiles, including nested holes and islands |
| `batch` | Process a folder from a recipe |

For the exact parameter list, open the subcommand help, for example `minicad cam postprocess --help`.

## Reproducible Checks {#reports}

Numbers in recipes are specified in millimetres and angles in degrees. For a DXF without units, the `--units 4` parameter specifies millimetres.

For automation, use `--json` and check the exit code: `0` for success, `1` for a processing error and `2` for an argument error.

An output file is usually replaced only with an explicit `--overwrite`. Save intermediate results to separate paths.
