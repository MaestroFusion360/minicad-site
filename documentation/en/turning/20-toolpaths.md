# Profile Turning, Grooving and Drilling

After the Setup, choose the operation for the task, specify the tool and check the approach relative to the front face and the current stock.

## Choosing an Operation {#operations}

| Operation | What to select | Result |
| --- | --- | --- |
| Face | The target face Z, the axial depth per pass and the approach | Radial facing passes at successive Z positions up to the target face |
| Rough | One open profile or a closed axial outline, OD or ID, the radial step and radial allowance | A sequence of roughing passes |
| Finish | The profile, the insert and the cutting data | A pass with tool nose radius compensation |
| Groove | An available groove profile, the side and the insert width | Plunges from the selected entry |
| Boring | The internal profile and the pilot bore | Passes in the available hole region |
| Lathe Drilling | The drill, the depth to the tip, the peck step and the safe clearance | Moves along X0 along Z, with retracts when the peck step is non-zero |

In **Face**, use the **Passes** tab to set **Z end** and **Depth of cut**. The first is the target face coordinate. The second is the maximum axial depth removed per facing pass.

For threading with a tool, see [turning threads G32](doc:turning/threading).

Turning does not implement Toolpath Extensions. The selected turning operation determines the approach and retract moves. These moves do not extend the original toolpath. See [CAM setup and toolpath limitations](doc:limits/scope#cam-setup-toolpaths).

## Roughing Profile and Tool Access {#rough-profile}

**Rough** accepts an open profile made of a single line or arc, or a connected chain of lines and arcs. You can also select an unambiguous closed outline of the part's axial section. In a closed outline MiniCAD extracts the outer surface for **OD** or the inner surface at a positive radius for **ID**.

For **ID**, enter the actual pilot bore diameter in [Turning Setup](doc:turning/setup#stock). MiniCAD rejects generation if the stock has no bore or the selected insert cannot fit through it with the required clearance.

## Roughing Allowance {#rough-allowance}

**Rough** supports radial allowance only. When applying the allowance, MiniCAD offsets only the radial coordinate of the source profile. There is no separate axial allowance along Z for faces or shoulders. The target Z in **Face** controls the facing operation.

## Roughing Pass Example {#example}

1. Select the outer profile or the closed outline of the axial section. Check the direction arrows.
2. In the **Rough** operation, choose OD, the insert and the radial step. Specify the radial allowance, feed, speed and spindle direction.
3. Generate the toolpath. Make sure the approach sections stay outside the stock and the target diameters are correct.
4. For comparison, create a finish operation on the same profile and run [playback](doc:simulation/playback).

When drilling, the depth refers to the drill tip. For a through hole of full diameter, account separately for the tip shape and the available exit. For a groove, the command assumes that the entry region is accessible. Check the conditions after the preceding operations.
