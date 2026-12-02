# Profile Turning, Grooving and Drilling

After the Setup, choose the operation for the task, specify the tool and check the approach relative to the front face and the current stock.

## Choosing an Operation {#operations}

| Operation | What to select | Result |
| --- | --- | --- |
| Face | The end face, the depth of cut and the approach | Radial facing passes |
| Rough | The profile, OD or an available ID side, the radial step and the allowance | A sequence of roughing passes |
| Finish | The profile, the insert and the cutting data | A pass with tool nose radius compensation |
| Groove | An available groove profile, the side and the insert width | Plunges from the selected entry |
| Boring | The internal profile and the pilot bore | Passes in the available hole region |
| Lathe Drilling | The drill, the depth to the tip, the peck step and the safe clearance | Moves along X0 along Z, with retracts when the peck step is non-zero |

For threading with a tool, see [turning threads G32](doc:turning/threading).

## Roughing Pass Example {#example}

1. Select an unambiguous chain of the outer profile. Check the direction arrows.
2. In the **Rough** operation, choose OD, the insert and the radial step. Specify the allowance, feed, speed and spindle direction.
3. Generate the toolpath. Make sure the approach sections stay outside the stock and the target diameters are correct.
4. For comparison, create a finish operation on the same profile and run [playback](doc:simulation/playback).

When drilling, the depth refers to the drill tip. For a through hole of full diameter, account separately for the tip shape and the available exit. For a groove, the command assumes that the entry region is accessible. Check the conditions after the preceding operations.
