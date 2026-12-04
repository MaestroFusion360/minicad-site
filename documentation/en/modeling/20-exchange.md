# STEP, STL and Handing a Model to CAD or CAM

Open STEP or STL through the **File** menu. The model is added to the 3D scene of the active document.

## Choosing a Format {#formats}

| Format | Purpose |
| --- | --- |
| STEP | Exact bodies and assemblies. MiniCAD reads components and uses B-Rep geometry for solid operations and DXF projections. |
| STL | A triangle mesh for viewing and auxiliary use in CAM. The mesh resolution is already defined by the source file. |

## Body from a DXF Profile {#profiles}

Select a closed planar profile in CAD and use **File → Export STEP/STL**. For extrusion, specify the work plane and height. For revolution, choose the plane, the local X or Y axis and the angle. The rectangle from the [first project](doc:basics/first-project) can be extruded by `10 mm`. Check open, self-intersecting or degenerate profiles before export.

## Projections and Machining Geometry {#handoff}

**To CAD** converts the selected exact 3D object into editable 2D drawing entities in the active document. It works with STEP bodies and B-Rep primitives; an STL mesh cannot be transferred as exact views. The original 3D object remains in the scene.

1. Open the STEP model through **File → Import STEP** in **3D View**. Select the required body in **3D Objects → Objects**.
2. If necessary, use [Position and Transform](doc:modeling/transforms) to orient the body relative to the world axes. Orbiting the camera or choosing a face of the ViewCube changes the viewing direction, not the body's placement used by To CAD.
3. Click **To CAD** at the bottom of the **3D Objects** panel. The **Views to CAD** dialog opens.
4. Select the required views or sections and click **OK**. At least one checkbox must be selected. **Top**, **Front** and **Right** are checked by default; clear any you do not need.
5. MiniCAD switches to CAD and adds the geometry on separate layers. Before editing, choose which layers to display as described below.

[![Views to CAD dialog with Top, Front and Right selected and the available section options](/assets/images/to_cad_dialog.webp)](/assets/images/to_cad_dialog.webp)

Standard views contain visible edges and silhouette outlines. A side projection may omit an internal bore, so use a longitudinal section when you need the inside profile. In views and sections, lines, circles and circular arcs retain their native DXF types. MiniCAD samples other curves as polylines with a deflection setting of `0.02 mm`. The same conversion applies to the `CAM_REFERENCE` outline.

## Views, Sections and Their Layers {#projection-layers}

A layer is a named group of drawing objects. Each selected view is placed on its own layer, so you can display and edit it independently of the other views. The layer names below are literal names used in the drawing, regardless of interface language.

| Dialog option | DXF layer | Projection or section |
| --- | --- | --- |
| **Top** | `3D_TOP` | View from +Z; horizontal model X, vertical model Y. |
| **Bottom** | `3D_BOTTOM` | View from −Z; horizontal −X, vertical Y. |
| **Front** | `3D_FRONT` | View from −Y; horizontal X, vertical Z. |
| **Back** | `3D_BACK` | View from +Y; horizontal −X, vertical Z. |
| **Left** | `3D_LEFT` | View from −X; horizontal −Y, vertical Z. |
| **Right** | `3D_RIGHT` | View from +X; horizontal Y, vertical Z. |
| **Section X** | `3D_SECTION_X` | Cut perpendicular to model X, flattened from Y/Z into the drawing. |
| **Section Y** | `3D_SECTION_Y` | Cut perpendicular to model Y, flattened from X/Z into the drawing. |
| **Section Z** | `3D_SECTION_Z` | Cut perpendicular to model Z, flattened from X/Y into the drawing. |

Each section passes through the middle of the transformed body's bounding box along the named axis. To CAD creates section contours without hatching. These section planes are calculated independently of **3D Objects → Section → Display section**: the display section's coordinate does not set the To CAD section plane. For the separate STEP import workflow with repeated sections at a chosen Z step, see [section outlines](doc:modeling/sections#dxf).

**Why several projections appear on top of each other**

To CAD centers each view or section separately at drawing coordinate `(0, 0)`. It does not arrange a spaced set of views on a sheet. With the default three checkboxes, three different projections occupy the same drawing area. Newly created layers are visible, so their lines appear together. This is why a circular top view and a narrow side view can overlap.

The drawing keeps the model's physical dimensions, but this independent centering does not preserve the projected world origin. Set the drawing or machining origin after the transfer. If you need views side by side, show one layer at a time and move its geometry in CAD. Running To CAD again appends entities to the same named layers; it does not replace the earlier transfer.

## Showing Only the Geometry You Need {#layer-visibility}

1. In CAD, find the **Layers** panel on the left. Locate the required layer, for example `3D_FRONT` or `3D_SECTION_Y`.
2. Leave its **Show** checkbox checked. Clear **Show** for the other projection layers. Clearing this checkbox hides their objects without deleting them; checking it again restores their display.
3. Hide any other reference geometry that overlaps the working view. If `CAM_REFERENCE` is present, it comes from the separate model-to-CAM handoff, not from the To CAD view list. Hide it too when it is not needed.
4. Use **View → Fit drawing** if you need to fit the remaining visible geometry on screen.
5. To draw new objects, use a visible, unlocked working layer. The **Status** checkbox makes a layer current for new objects. It is separate from **Show**: selecting a row or making a layer current does not hide the other layers. **Lock** prevents editing; it does not hide the layer.

[![CAD after transfer with projection layers and their Show checkboxes in the Layers panel](/assets/images/to_cad_dialog2.webp)](/assets/images/to_cad_dialog2.webp)

Before selecting a CAM profile, clear the previous selection and select only the required connected geometry. A visible projection can contain several separate loops or both sides of a part; a view layer is not automatically a ready-to-machine profile. Keep annotations and reference views separate from the working contour. See [layer controls](doc:cad/objects#layers) and the [bushing example for turning](doc:turning/setup#step-example).

## Passing a Model to CAM {#to-cam}

**To CAM** passes the full transformed reference mesh to CAM. For STEP models and primitives, choose **Top (XY)**, **Front (XZ)** or **Right (YZ)** to create an editable outline on `CAM_REFERENCE`. For a turning profile that needs the internal geometry, use a [central section](doc:turning/setup) in To CAD. Check the work origin and orientation before selecting the contour, and define the stock in [Setup](doc:milling/setup).

## Saving the Result {#save}

Ordinary saving of the active document writes DXF or CNC. To save 3D geometry outside the session, choose **File → Export STEP/STL** in **3D View**. If the scene has several bodies, choose **Active object** or **Entire scene**. **Active object** writes the active body's geometry in its current placement. **Entire scene** exports the bodies together. In STEP, that option uses XCAF to preserve the assembly hierarchy, placements, colors, material metadata and repeated components. MiniCAD's editable operation history stays in the session.
