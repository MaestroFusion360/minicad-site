# AMADA Laser Cutting

Cutting creates a single through pass along source DXF lines and arcs. It has a dedicated Setup and the AMADA Laser postprocessor.

![Cutting geometry on a drawing in the CAM workspace](/assets/images/cutting.webp)

## Configuring Cutting {#setup}

1. In CAM, open **Setup**, choose **Cutting** and check AMADA Laser.
2. Specify the material code, the thickness code and the `G92` coordinates. The thickness code comes from the AMADA database. The value `.120` is a code string, so it should not be calculated from the stock thickness along Z.
3. In the **Cutting** category, add an operation. Select planar lines or arcs, and specify the feed, levels and comment.
4. Calculate the toolpath. In XY, check the order and direction of the cuts. In the NC preview, make sure the beam on and off events match the cuts and transitions.

## Limitations {#limits}

The toolpath follows the source geometry without kerf compensation. AMADA output uses XY and radius-format arcs. The command does not calculate cutting data from a material table, thermal effects, piercing or etching. CAM playback and Easy G-Code Plot are not available for this category.

> [!IMPORTANT]
> Check that the selected codes and the manual feed suit the material and the controller. For another process, check the [supported postprocessors](doc:postprocessors/nc-export).
