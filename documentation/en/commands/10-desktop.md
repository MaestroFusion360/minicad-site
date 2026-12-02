# Menu Command Reference

Find a command by operation and active workspace. The menus show the actions that apply to the current mode.

## CAD and Documents {#cad}

| Task | Where to look |
| --- | --- |
| Create, open, save or print | **File** |
| Select, copy, cut, paste and undo a change | **Edit** |
| Create geometry | **Draw** |
| Rotate, offset, trim, fillet | **Modify** |
| Measure or fit the drawing | **View** |
| Add a table, surface finish, hatch or technical requirements | **Annotations** |

## Machining and Modeling {#other}

- **CAM → Setup** defines the initial machining state. Tools and operations are added in the CAM panel, where calculation, playback and export are also performed.
- **3D Objects** brings together primitives, moving, boolean operations, holes, fillets, arrays and sections.
- **File → CLI** opens a system terminal with the MiniCAD command-line command. See the [CLI quick reference](doc:commands/cli).

## If a Command Is Unavailable {#context}

Check the workspace, the current document and the selection type. For example, a B-Rep hole needs a planar face, a pocket needs a closed region, and playback needs a calculated toolpath. Finish a previously opened editor before switching the sheet or document.
