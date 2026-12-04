# Profile Turning, Grooving and Drilling

After the Setup, choose the operation for the task, specify the tool and check the approach relative to the front face and the current stock.

## Choosing an Operation {#operations}

| Operation | What to select | Result |
| --- | --- | --- |
| Face | The target face Z, the axial depth per pass and the approach | Radial facing passes at successive Z positions up to the target face |
| Rough | An open profile or closed axial outline, OD or ID, step and allowances | Passes along Z, or along X for OD, with an optional final profile pass |
| Finish | The profile, the insert, allowances and direction | A pass with tool nose radius compensation that can traverse the same profile in reverse |
| Groove | The groove floor or wall outline, OD/ID/face, the insert and allowances | Plunges from the selected opening. The groove dimensions come from the selected geometry. |
| Boring | The internal profile and the pilot bore | Passes in the available hole region |
| Lathe Drilling | The drill, the depth to the tip, the peck step and the safe clearance | Moves along X0 along Z, with retracts when the peck step is non-zero |

In **Face → Passes**, set **Face Z** to the target face coordinate in the work system. It defaults to Z0 in a new operation. **Depth of cut** sets the maximum axial depth removed per facing pass.

For threading with a tool, see [turning threads G32](doc:turning/threading).

Use **Extension → Start/End** to change the ends of a turning path. Positive values extend it and negative values trim it. On an open profile, Rough, Finish and Boring extend along the endpoint tangents. On a closed outline, Rough and Boring move the axial bounds. Finish extends along the endpoint tangents and trims by axial bounds. Face changes the radial endpoints, Thread Turn changes the axial run-in and run-out, and Groove changes the wall traces.

## Roughing Profile and Tool Access {#rough-profile}

**Rough** accepts an open profile made of a single line or arc, or a connected chain of lines and arcs. You can also select an unambiguous closed outline of the part's axial section. In a closed outline MiniCAD extracts the outer surface for **OD** or the inner surface at a positive radius for **ID**.

For **ID**, enter the actual pilot bore diameter in [Turning Setup](doc:turning/setup#stock). MiniCAD rejects generation if the stock has no bore or the selected insert cannot fit through it with the required clearance.

## Allowance and the Faced Stock Front {#rough-allowance}

Use **Allowance → Radial X** to leave material in physical radius and **Axial Z** to leave material on faces and shoulders. Both fields are available in Rough, Finish, Boring and Groove.

Rough, Boring and Finish approach from **Face Z** when an earlier full Face in the same work origin has cut the front. With no matching facing operation they use **Front Z** from Setup. The part allowances still apply independently.

## Roughing Pass Example {#example}

1. Select the outer profile or the closed outline of the axial section. Check the direction arrows.
2. In **Rough → Passes**, choose OD, the insert and the depth step. Set **Pass direction** to **Along Z** for longitudinal passes or **Along X** for facewise passes. Set the allowances and cutting data, and choose whether to keep **Final profile pass**.
3. Generate the toolpath. Make sure the approach sections stay outside the stock and the target diameters are correct.
4. For comparison, create a Finish operation on the same profile and run [playback](doc:simulation/playback). Use **Reverse** in the geometry controls to change the direction of the compensated pass.

When drilling, the depth refers to the drill tip. For a through hole of full diameter, account separately for the tip shape and the available exit. For a groove, the command assumes that the entry region is accessible. Check the conditions after the preceding operations.
