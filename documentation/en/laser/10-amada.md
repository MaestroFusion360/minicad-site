# AMADA Laser Cutting

Cutting creates a single through pass along source DXF lines and arcs. It uses the Cutting type of CAM Setup and the AMADA Laser postprocessor.

![Cutting geometry on a drawing in the CAM workspace](/assets/images/cutting.webp)

## Configuring Cutting {#setup}

Cutting uses the document's single CAM Setup. Multiple independent Setups in the same document are not supported.

1. In CAM, open **Setup**, choose **Cutting** and check AMADA Laser.
2. Enter the AMADA material and thickness codes manually and set the `G92` coordinates. The postprocessor writes the codes together in `M102`. The value `.120` is a code from the AMADA material database. The stock thickness along Z does not determine it.
3. In the **Cutting** category, add an operation. Select planar lines or arcs, and specify the feed, levels and comment.
4. Calculate the toolpath. In XY, check the order and direction of the cuts. In the NC preview, make sure the beam on and off events match the cuts and transitions.

## Limitations {#limits}

The toolpath follows the source geometry without kerf compensation. AMADA output uses XY and radius-format arcs. The command does not calculate cutting data from a material table, thermal effects, piercing or etching. CAM playback and Easy G-Code Plot are not available for this category.

Cutting does not implement Toolpath Extensions or provide Lead-in and Lead-out settings. See [CAM setup and toolpath limitations](doc:limits/scope#cam-setup-toolpaths).

> [!IMPORTANT]
> Check that the selected codes and the manual feed suit the material and the controller. For another process, check the [supported postprocessors](doc:postprocessors/nc-export).
