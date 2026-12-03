# Drilling, Boring and Thread Milling

The operations work with selected holes or their centers. For each one, specify a suitable tool, diameter, axial levels and entry method.

## Drilling Cycles {#drilling}

| Cycle | What the mode specifies |
| --- | --- |
| `G81` | Simple axial drilling |
| `G82` | Drilling with a `P` dwell |
| `G83` | Drilling with a peck step and retracts. Fanuc uses `Q` for the step and `P` for dwell. |
| `G84` | Tapping with feed and pitch parameters |

Choose **Drilling**, specify the holes and the drill, and check the top plane, depth, R plane and safe height. For example, you can select only circles with a `5 mm` diameter and exclude holes of other sizes: **Select same diameter** keeps one diameter in the list, and single entries can be removed from it.

[![The Drilling dialog with 20 selected circles, the T1 drill, the G81 cycle and the Depth Cuts tab](/assets/images/drilling.webp)](/assets/images/drilling.webp)

**Cycle** selects `G81`–`G84` for the operation, and the **Depth Cuts** tab holds the depth settings.

Check the number of centers and their traversal order after calculation.

[![The drilling toolpath over the 20 selected holes with the moves between their centers](/assets/images/drilling2.webp)](/assets/images/drilling2.webp)

Output of individual drilling moves is also supported. The [postprocessor](doc:postprocessors/nc-export) determines the controller syntax and dwell units. For `G83`, Heidenhain iTNC 530 emits Cycle 203 and Sinumerik 840D emits `CYCLE83`. Both carry the peck depth. Only Fanuc carries the entered peck dwell into the NC output.

## Boring and Threading {#helix}

**Bore** creates a helical pass along circular geometry. The axial step per revolution and the radial step between passes are specified separately. Several radial passes are available for internal machining. For **ThreadMill**, check the nominal size, pitch, internal or external side and thread direction.

> [!IMPORTANT]
> Check the tool and hole diameters, the actual depth and the entry. The toolpath and the formal NC program check do not confirm the manufacturing tolerances of the hole.
