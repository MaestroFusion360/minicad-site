# Application Settings and User Data

Open **File → Options** or click the gear button on the file toolbar. The dialog has nine tabs. Changes to fields take effect after **OK**.

## How Changes Are Applied {#apply}

**Cancel** closes the dialog without saving the changed fields. **Defaults** restores the values on all tabs to their original settings. To apply them, click **OK**. If a field fails validation, correct the indicated value and confirm again.

> [!IMPORTANT]
> Page layout and frames can update open drawings immediately after confirmation. Before a global change of decoration, check the open documents.

## Main Parameters {#options}

| What you need to change | Where to look |
| --- | --- |
| Language, icons, units, font, remembering input | [General](doc:settings/general#general) |
| Background, object colors, CAM and 3D | [Colors](doc:settings/display#colors) |
| NC folder, external editor, simulator, output limits | [CAM](doc:settings/cam) |
| STEP display quality, wireframe, body property units | [3D View](doc:settings/display#view3d) |
| Default dimensions, tolerances, lines and annotations | [Annotations](doc:settings/annotation-defaults) |
| Axes, panels, model, ViewCube | [Visibility](doc:settings/display#visibility) |
| Command assignments | [Hotkeys](doc:settings/general#hotkeys) |
| Page layout, frame and title block | [Decoration](doc:settings/decoration) |
| Logs, storage and diagnostic data export | [Diagnostics](doc:settings/diagnostics) |

## Profile and Project Files {#profile}

Settings are stored in `~/.minicad/settings.ini` and logs in `~/.minicad/logs/`. Here `~` denotes the user's home folder.

Setup and tool selection data are saved with the `.cnc` project or in `.cam.json` next to the DXF.

Global CAM parameters can set the export directory or the editor, but the data of a specific operation determines the resulting toolpath.

If you share logs for diagnostics, review their contents first. To transfer your work, save the project itself and the related drawings.
