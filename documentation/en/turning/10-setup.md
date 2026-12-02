# Turning Setup and Tools

Turning CAM calculates two-axis XZ toolpaths for cylindrical stock. Turning Setup uses Fanuc Turn Type A.

## Stock Dimensions {#stock}

1. In CAM, open **Setup** and choose the turning type.
2. Specify the outer diameter, the length and the Z coordinate of the front face. For boring, specify the pilot bore diameter.
3. Check the work origin. When selecting on the drawing, two corners of the Z/radius rectangle are used. The radial dimension is converted to a diameter.
4. Apply the parameters and move on to tool selection.

For a sample stock, specify an outer diameter of `50 mm`, a length of `70 mm` and the front face at `Z0`. For internal machining, specify the existing hole and check that the cutting part enters it.

## Choosing a Tool {#tools}

On the **Tools** tab, add an insert or an axial drill from the [tool library](doc:tools/library#turning). In the operation parameters, select the T number from the project table.

![The turning panel and a machining toolpath](/assets/images/turning.png)

For profile turning, keep an unambiguous chain of lines and arcs. In the drawing, the radial coordinate of the profile and the X diameter in the turning NC program have different scales. Check the output diameter in the [toolpath and preview](doc:turning/toolpaths).
