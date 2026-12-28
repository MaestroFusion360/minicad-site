# Views, Sections, Detail Views and Position Callouts

The **Annotations** commands place labels and leaders on the drawing. To obtain the geometry, views from a B-Rep are transferred [from 3D to CAD](doc:modeling/exchange#handoff).

## View Designation {#view}

Specify the location of the arrow on the source view and the viewing direction. In the dialog, set the letter, text height, arrowhead type and arrow size. For example, use the letter `B` and check that the arrow points toward the part being shown.

## Section Designation {#section}

For a simple section, set the position of the cutting line and the viewing direction. If necessary, reverse the arrows and set a title such as `A–A`. For a complex section, local coordinates of additional vertices and a connector line switch are available. The order of the vertices determines the path of the section.

The height of the end strokes, the arrow offset, and the lineweight and color are configured separately. After insertion, check that the arrow direction matches the drawn section.

[![Section designation dialog with reversed viewing direction and the A-A title](/assets/images/section_designation_dialog.webp)](/assets/images/section_designation_dialog.webp)

## Detail View {#detail}

Choose a circular or oval boundary, the dimensions along the axes, the designation and the position of the leader. Choose the radius or semi-axes so that the part under consideration is marked without covering the dimension text. Prepare the geometry of the enlarged image separately.

[![Detail view dialog with a circular boundary and designation A in the preview](/assets/images/detail_view_dialog.webp)](/assets/images/detail_view_dialog.webp)

## Leader and Position Callout {#leaders}

| Command | Input | Result |
| --- | --- | --- |
| ![](/assets/icons/arrow.svg) **Leader** | The point and shelf location, the elbow position, the text, the line end and the shelf direction | A label connected to the element by a leader line |
| ![](/assets/icons/position.svg) **Position callout** | The point, the position number and the shelf position | A label that can be matched to a bill of materials row |

For example, place position callout `3` at a fastener. Compare it with the number in the [table](doc:drawings/tables#table). Check the text, color and lineweight parameters in the dialog preview.

[![Leader dialog with grouped text and placement controls above the preview](/assets/images/leader_dialog.webp)](/assets/images/leader_dialog.webp)

[![Position callout dialog with leader geometry and a preview of position 1](/assets/images/position_dialog.webp)](/assets/images/position_dialog.webp)
