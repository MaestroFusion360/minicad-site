# Workspaces and Panels

The CAD, CAM and 3D View modes work on the active document. When you switch between them, different commands, panels and views become available.

![The main MiniCAD window with the work area, panels and tools](/assets/images/hero.webp)

## Landmarks in the Window {#panels}

| Where | What is there |
| --- | --- |
| Menus and toolbars | File, editing, view and current workspace commands |
| Command parameters in CAD | Precise input of coordinates, sizes and settings for the selected operation |
| Layers | Visibility, locking and display of drawing objects by layer |
| Document manager | Sheets of the active drawing, formats and forms when decoration is enabled |
| CAM panel | Setup, operation list and tools for preparing machining |
| 3D Objects | Body list and scene operations |

Each document has its own edit history, shared by its sheets. Each sheet retains its own view. Undo and redo follow the document's edits and switch sheets when necessary. If a text editor or a CAM operation is open, finish it with the apply command or cancel it first. After that you can switch the document or sheet.

**File → Recent Files** lists up to ten recently opened drawings and STEP/STL models together. Hover over an entry to see its full path.

## Controlling the View {#view}

In 2D, the wheel zooms and dragging with the middle button pans the view. The **Fit drawing** command zooms to the content on request. In 3D, the middle button orbits the scene, the right button pans the view and the wheel zooms. Standard directions can be selected on the ViewCube.

**Options → Visibility** provides toggles for panels and view elements. The command parameter panel remains available in CAD.
