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

## Checking the Result {#review}

Select exactly one axial line or a single-segment polyline. Specify a compatible insert and check that both Z coordinates lie on the selected section and within the stock. Working passes go toward smaller Z. Then open the Fanuc Turn preview and check the actual coordinates and G32 pitch.

> [!WARNING]
> Straight threads of the specified type are supported. Tapered and multi-start threads and the G70–G76 cycles are outside this operation. Check the tool exit clearance and whether the program suits the specific controller.
