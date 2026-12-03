# CAM Tool Library

The library stores milling and turning tools for reuse across projects. To open it, in the **CAM** workspace switch to the **Tools** tab and click the **Tool library** button with the database icon.

## Milling Tools {#milling}

On the **Milling** tab, select a tool by type, diameter and working length. When creating an entry, specify the geometry for the selected type and the spindle direction. In the project table, check the T number and the H length and D radius compensation registers if the postprocessor uses them.

[![The Milling tab of the tool library with a preview of a 10 mm end mill](/assets/images/tool_library_milling.webp)](/assets/images/tool_library_milling.webp)

## Turning Tools {#turning}

On the **Turning** tab, specify the insert type, nose radius, orientation and application: **OD** for external or **ID** for internal machining. For a grooving insert, specify the width and the position of the reference edge. For an axial drill, specify the diameter and length. The red cross in the preview shows the trace point.

[![The Turning tab of the tool library with a preview of an 80° rhombic insert](/assets/images/tool_library_turning.webp)](/assets/images/tool_library_turning.webp)

## Adding a Tool to a Project {#project}

1. Choose the tab that matches the Setup type. The search field accepts a name, type, geometry and entry ID. The adjacent list lets you filter tools by type.
2. Select an entry and click **Add**. MiniCAD copies the tool into the project table under a free T number. Select that number in the operation parameters.
3. To replace the geometry of an existing tool, select it in the project table before opening the library. Select an entry in the library and click **Assign to T…**. After replacing, check and recalculate the dependent toolpaths.

To save a project tool for reuse, select it in the table, open the library and click **Save T… to library**. Before removing a tool from the project table, select another T number in the operations that use it.

## Managing the Library {#manage}

The **Create**, **Edit**, **Copy** and **Remove** buttons manage library entries. Tools copied into a project are saved with the document. Changing an entry in the library does not update the project copy automatically.

**Export** saves both tabs to a single JSON file. **Import** adds entries from JSON to the MiniCAD library while preserving existing tools.
