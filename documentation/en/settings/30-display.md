# Colors, Visibility and 3D View Settings

Configure the readability of the view and the set of panels. For the color of a specific DXF element, its own [properties](doc:cad/objects#properties) are also available.

## Colors {#colors}

| Group | What is configured |
| --- | --- |
| Canvas | The work area background and the axes color. |
| Geometry | Main and construction geometry, text and text selection. |
| CAM | Colors of rapid, linear and circular moves. |
| 3D View | The model color in the view. STEP component colors remain in the assembly data. |

Choose a color in the corresponding row and confirm. For CAM verification, give rapid moves a color that is distinguishable from the cutting moves. Check the layer color and an explicitly assigned DXF element color in the drawing properties. Changing the axes color can recolor the related center lines of the active drawing.

## Visibility {#visibility}

| Toggle | Where it applies |
| --- | --- |
| **Show axes** | The display of axes in supported views. The grid is controlled separately. |
| **Show 3D Model** | The visibility of bodies in 3D View. |
| **Show ViewCube** | The orientation cube in 3D View and CAM playback. |
| Panels | The file, edit, draw, annotations, modify, navigation, snap and help panels where they are available. |
| Dock panels and status bar | Layers, local coordinate systems, the document manager and the status bar. |

Command parameters are mandatory in CAD, so their visibility control is disabled. For the document manager, enable [decoration](doc:settings/decoration) first.

[![The Options dialog on the Visibility tab with the axes, model, ViewCube, toolbar, dock panel and status bar switches](/assets/images/visibility.webp)](/assets/images/visibility.webp)

## 3D View {#view3d}

**Wireframe** shows edges instead of the normal surface view. **Rendering quality** controls the screen triangulation tolerance for STEP. A smaller tolerance increases detail and can increase preparation time and data volume. It does not change the exact B-Rep body and does not add triangles to the source STL.

**Statistics units** let you choose length, area, volume and mass independently. For example, set length in millimetres and mass in kilograms, then check the properties of the selected body. This choice affects the representation of the result, not the scale of the geometry.
