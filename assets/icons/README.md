# Documentation icons

These SVGs are copied unchanged from the MiniCAD application icon set
(`app/resources/icons` in MiniCAD 0.9.41). The documentation reuses the
application's semantic mapping so the same command looks the same in the
program and in the manual.

In Markdown, place an icon before the command name with an empty `alt`:

```markdown
| ![](/assets/icons/snap_grid.svg) **Snap to Grid** | The nearest grid intersection... |
```

`tools/build_docs.py` adds the `docs-icon` class to images loaded from
`assets/icons`, and `docs.css` sizes and aligns them inline with the table
label.

## App mapping

| App icon key | File |
| --- | --- |
| `arc_angles` | `arc_center_point_angle.svg` |
| `arc_3p` | `arc_3_points.svg` |
| `array_circular` | `array-circular.svg` |
| `array_rectangular` | `array-rectangular.svg` |
| `leader` | `arrow.svg` |
| `break` | `break_out_trim.svg` |
| `chamfer` | `bevel.svg` |
| `circle_2p` | `circle_2_points.svg` |
| `circle_3p` | `circle_3_points.svg` |
| `circle_center` | `circle_center_radius.svg` |
| `ellipse` | `ellipse_center_3_points.svg` |
| `extend` | `extend.svg` |
| `fillet` | `fillet.svg` |
| `join` | `create_polyline_from_existing_segments.svg` |
| `line` | `line_2p.svg` |
| `line_horizontal` | `line_horizontal.svg` |
| `line_parallel_p` | `line_parallel_p.svg` |
| `line_perpendicular` | `line_perpendicular.svg` |
| `line_tangent_pc` | `line_tangent_pc.svg` |
| `line_vertical` | `line_vertical.svg` |
| `mirror` | `mirror.svg` |
| `translate` | `move_copy.svg` |
| `offset` | `offset.svg` |
| `point`, `snap_points` | `points.svg` |
| `polygon_center` | `line_polygon_cen_cor.svg` |
| `polyline` | `polylines_polyline.svg` |
| `position` | `position.svg` |
| `rectangle` | `line_rectangle.svg` |
| `rotate` | `rotate.svg` |
| `scale` | `scale.svg` |
| `snap_centers` | `snap_center.svg` |
| `snap_ends` | `snap_endpoints.svg` |
| `snap_nearest` | `snap_entity.svg` |
| `snap_grid` | `snap_grid.svg` |
| `snap_intersections` | `snap_intersection.svg` |
| `snap_midpoints` | `snap_middle.svg` |
| `snap_perpendicular` | `snap_perpendicular.svg` |
| `snap_quadrants` | `snap_quadrant.svg` |
| `snap_tangents` | `snap_tangent.svg` |
| `spline` | `spline_points.svg` |
| `solid_box` | `solid-box.svg` |
| `solid_cone` | `solid-cone.svg` |
| `solid_cylinder` | `solid-cylinder.svg` |
| `solid_prism` | `solid-prism.svg` |
| `solid_pyramid` | `solid-pyramid.svg` |
| `solid_sphere` | `solid-sphere.svg` |
| `solid_torus` | `solid-torus.svg` |
| `trim` | `trim.svg` |

## Licences

- CAD and snap icons are supplied Dellus assets, CC0 1.0. See
  [DELLUS-LICENSE.txt](DELLUS-LICENSE.txt).
- Lucide assets (solid primitives, `arrow`, `position` and others) are ISC.
  See [LICENSE](LICENSE).
