# Turning Threads with G32

The **Thread Turn** operation creates a straight external or internal thread with a sequence of G32 passes. It uses the turning cylindrical Setup and a threading insert.

## Parameters {#parameters}

| Field | What it specifies |
| --- | --- |
| OD / ID | The external or internal side |
| Z start and Z end | The axial thread section |
| Pitch F | The axial travel per revolution |
| Thread depth P | The radial thread depth |
| Clearance R | The approach and retract from the surface |
| First pass, minimum pass and finish passes | The distribution of material removal across passes |

The dialog also shows the threading insert, the spindle speed, **Extension → Start/End**, the coolant and the operation comment.

[![The Turning — Thread Turn dialog with the selected line, the threading insert and the thread fields](/assets/images/thread_turn.webp)](/assets/images/thread_turn.webp)

## Checking the Result {#review}

Select one axial line or a single-segment axial polyline and specify a compatible insert. Keep both thread coordinates on the selected segment. The end can lie beyond the rear of the stock. Working passes go toward smaller Z. Open the Fanuc Turn preview and check the actual coordinates and G32 pitch.

In the side view, check the thread interval together with the programmed run-in and run-out.

[![The G32 thread passes stacked along the thread section in the side view](/assets/images/thread_turn2.webp)](/assets/images/thread_turn2.webp)

> [!WARNING]
> Straight threads of the specified type are supported. Tapered and multi-start threads and the G70–G76 cycles are outside this operation. Check the tool exit clearance and whether the program suits the specific controller.
