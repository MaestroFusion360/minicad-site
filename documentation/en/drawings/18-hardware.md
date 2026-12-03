# Thread Representation and Fasteners

The **Thread** and **Fasteners** commands create editable drawing elements. To prepare a machining operation, use the separate [thread turning](doc:turning/threading) or [thread milling](doc:milling/holes#helix) commands.

## Representing a Metric Thread {#thread}

The **Thread** drawing command currently supports metric threads only. Other thread types are not supported; entering a custom diameter and pitch still creates a metric thread representation.

1. In **Annotations**, choose **Thread** and specify the location.
2. Choose a catalogue nominal size and pitch, or enter your own parameters.
3. Specify an external, internal through or internal blind thread. Choose the longitudinal, end or both representation.
4. For a hole, check the drill diameter, depth and chamfer. The drill depth field refers to the cylindrical part. Enable the dimension display if necessary.
5. Check the direction and preview, then create the object.

For example, for a symbolic representation of an `M10×1.5` hole, choose the corresponding nominal size and pitch. For a blind hole, specify the depth taking the drill point into account.

[![Metric M10 thread dialog with 1.5 mm pitch and both end and longitudinal views](/assets/images/thread_dialog.webp)](/assets/images/thread_dialog.webp)

## Inserting a Fastener from the Catalogue {#fasteners}

Choose **Fasteners**, specify the insertion point, the standard system, the standard and the size. The built-in catalogue contains ISO, DIN and GOST items. The available length, execution and pitch depend on the standard and size. Enter the angle and choose the front, side or both view.

![The Fasteners dialog with a list of ISO standards on the drawing](/assets/images/drawing.webp)

| Example | What to check |
| --- | --- |
| ISO 4017 bolt | Thread size, catalogue length and the point under the head. |
| ISO 4032 nut or ISO 7089 washer | Size and position relative to the bearing face. |
| Stud from the DIN or GOST catalogue | Length, available execution and the screwed-in end. |

The side view is oriented along local +X. In the combined representation the front view is on the left. Double-clicking an inserted object opens its parameters again.

> [!NOTE]
> The catalogue includes supported executions and lengths. When ordering fasteners, compare the item with your project requirements and the applicable edition of the standard.
