# Selecting Bodies, Faces, Edges and Points

In **3D View**, choose a whole body in the **Objects** list or on the model. In the **3D Objects** panel, the **Selection** filter controls how you pick geometry for the active operation or **Measure**. Its options are **Auto**, **Points**, **Edges** and **Faces**.

[![The Selection list in the 3D Objects panel with the Auto, Points, Edges and Faces modes](/assets/images/solid_selection.webp)](/assets/images/solid_selection.webp)

## Select a Body {#bodies}

- Click a top-level row in **Objects** to select the whole body. Child rows are recorded operations, such as a hole.
- To select directly on the model, use **Auto** with a body operation such as **Transform**, then click the body. `Ctrl` + click adds a body to the selection or removes it. Click empty space to clear the selection.
- To select multiple bodies with a window, hold `Shift` and drag with the left mouse button in body selection mode. Drag left to right to select bodies fully inside the window, or right to left to also select bodies that cross it. Hold `Ctrl` as well to add the results to the current selection.

## Select a Face or Edge {#faces-edges}

1. Select one visible B-Rep body in **Objects**, such as a STEP body or a primitive. Choose **Faces** or **Edges** under **Selection**.
2. Move the pointer over the required face or edge to highlight it, then click it. For **Fillet / Chamfer**, selecting a face adds its boundary edges. **Auto** on that operation picks edges.
3. For an operation that needs a planar reference, such as [Holes](doc:modeling/solids#holes), use its **Select** button and click the required planar face.

For distance measurements between surface points on an STL mesh, use **Measure** with **Auto**.

## Pick a Point {#points}

Choose **Points** and hover near the feature until a marker and X, Y, Z coordinates appear. Available snaps include solid vertices, midpoints of straight and circular edges, circle centers, and centers of planar faces when the center falls on the face. You can also pick the world origin or the center of a body's bounding box.

For example, select the body, open **Base point**, choose **Points**, and click a highlighted vertex. MiniCAD enters its coordinates as a **Custom** base point. Click **Apply** to set it. See [base point and positioning](doc:modeling/transforms#base-point) for the next steps.

For measurements, open **Measure** and pick the elements in the view. Choose **Points** for a midpoint or center. In **Auto**, measurement tries a vertex first, then an edge, then a face.
