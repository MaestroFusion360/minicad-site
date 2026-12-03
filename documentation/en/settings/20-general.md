# General Settings and Shortcut Assignment

The **General** tab sets the interface language, icon size and default input parameters. The **Hotkeys** tab lets you change how existing commands are invoked.

[![The General tab with language, icon size, units and font fields](/assets/images/docs-options-general.webp)](/assets/images/docs-options-general.webp)

## Fields on the General Tab {#general}

| Field | What changes |
| --- | --- |
| **Language** | The MiniCAD interface language. Russian and English are available. |
| **Toolbar Icon Size** | The icon size: `16`, `20`, `24` or `32` pixels. |
| **Default units** | `MM` or `INCHES` for display and input. Switch them in CAD: CAM works in millimetres and uses `G21`. |
| **Default font** | The source font for new text elements where the command uses the setting. The properties of existing text can be changed separately. |
| **Remember command panel input values** | Remembers valid fields of supported drawing modes. This is convenient for re-entering the same diameter or direction. |

Remembering parameters does not transfer changes from the selected object editor into the defaults. Enter parameters deliberately when you run a command again. For example, when alternating `⌀6` and `⌀10 mm` holes, check the current diameter before each insertion.

## Configuring Hotkeys {#hotkeys}

1. Open **Hotkeys** and find the command by name and category.
2. Open the assignment for the selected command. Choose a key and the required `Ctrl`, `Alt`, `Shift` or `Meta` modifiers.
3. If a conflict is found, free the combination or choose another one. To clear an assignment, use the option without a key.
4. Confirm the assignment and click **OK** in the main options dialog. Test the combination in the required workspace.

To begin, you can change the **Fit drawing** shortcut and test it on an open DXF. The list of initial assignments is in the [shortcut reference](doc:shortcuts/keyboard).
