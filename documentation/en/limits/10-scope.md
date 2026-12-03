# Limitations and Verifying Results

Check the geometry, the machining process and the export result separately.

## CAD, Drawings and 3D {#geometry}

### CAD and technical drawings {#cad-drawings}

- Drawing frames currently follow GOST only; frames based on other standards are not supported.
- The Thread drawing command supports metric threads only; other thread types are not supported.
- DXF is supported natively. DWG can be imported through conversion to DXF. Native DWG reading and writing are not supported.
- Standard fastener macros are limited to built-in catalogues, including six ISO standards, selected GOST standards, and studs under DIN 938 and GOST 22032-76. Custom fastener catalogues and a general sketch-constraint solver are not provided.
- Automatic dimensions apply to recognized drawing geometry, rather than every possible drawing.
- CAD can display inches, but CAM and generated NC calculations use millimetres; G20 output is not provided.

After importing DWG, check important dimensions and object types. MiniCAD saves vector DXF drawings with editable annotations. Other editors can display inactive sheets only if they support MiniCAD's sheet organization.

### 3D modeling and projects {#modeling-3d}

- 3D View is direct B-Rep modeling, not a complete parametric CAD system with a persistent feature tree or constrained 3D sketcher.
- Editable 3D scenes are session-based. DXF and `.cnc` do not save the full editable scene; crash-recovery snapshots are not a user-facing project format.
- Boolean operations, fillets, chamfers, and holes require exact B-Rep bodies; arbitrary STL meshes are not converted into analytical solids.
- Face-based construction and holes require bounded planar faces, not arbitrary curved faces.
- Threaded holes do not contain helical thread geometry.
- Topology references track recorded operations and are not guaranteed stable after independent STEP reimport or model recreation.
- Body integrity diagnosis is available in the core/CLI; automatic B-Rep repair is not provided.
- There is no full 3D surface-machining CAM. Sending a 3D model to CAM supplies reference geometry rather than arbitrary-surface toolpaths.
- DXF views, sections and the `CAM_REFERENCE` outline preserve lines, circular arcs and circles as native entities. Other curves are sampled as polylines with a deflection setting of 0.02 mm.

Use a STEP body or B-Rep primitive for exact boolean operations and for projecting the model into DXF. To preserve 3D geometry beyond the current session, export it to STEP or STL.

## CAM and the Machine {#machining}

### CAM setup and toolpaths {#cam-setup-toolpaths}

- MiniCAD supports one CAM Setup per document. Multiple independent Setups in the same document are not supported.
- Milling, Turning and Cutting have no general Toolpath Extensions command for extending or widening a calculated path. Lead-in and Lead-out are available only in supporting operations. They add approach and exit moves without extending the original path. Face milling has its own Overrun parameter for extending passes beyond the stock boundary.

### Milling, cutting and simulation {#milling-cutting-simulation}

- Without Setup, Open Pocket accepts one simple U-shaped wall without islands. With Setup, wall endpoints must meet stock boundaries and the selected Left/Right side must identify one unambiguous region.
- Adaptive 2D is experimental for complex geometry. Adaptive Outside requires a Milling Setup with rectangular stock.
- Rest Milling uses geometric remaining-area estimates; it does not simulate actual stock removal.
- Cutting follows original geometry with no tool offset; holding tabs and automatic nesting are not provided.
- AMADA Laser supports manual-feed through cutting. Automatic material-table feeds, etching, pierce timing, and separate files per contour are not implemented.
- AMADA export rejects helices, non-XY arcs, sloped cuts, and multiple cutting planes within one operation. Laser kerf, thermal effects, piercing, and actual material removal are not verified.
- AMADA stock Z and operation heights do not set the thickness database code or produce Z commands. Cutting Play and EGP Simulate are disabled.
- The Fanuc postprocessor outputs G83 peck dwell P. The native Heidenhain iTNC 530 and Sinumerik 840D peck cycles omit the entered dwell.
- Built-in 3D Play displays paths and reference models. It does not simulate stock removal or fixture collisions. Show stock calculates the milling stock remainder separately. Material-removal simulation from NC output requires a compatible EGP workflow.
- EGP manifest compatibility and simulation capabilities depend on the corresponding EGP version and supported tool types. The selected operations must have a zero work origin for the MiniCAD handoff.

Milling strategies work with supported 2.5D geometry. Check the boundary and tool when a region is too narrow, a chain is open or an island is invalid. For cutting, inspect the selected source lines and arcs.

The [Stock View](doc:simulation/stock-view) result can be partial for unsupported cutting geometry. Compare the source stock, the real tool and the calculated result.

### Turning and NC {#turning-nc}

- Turning supports two-axis XZ geometry and the Fanuc Turn Type A dialect; live tooling, C/Y axes, and general lathe controller support are not provided.
- Turning uses explicit moves, including G32 for straight threads. Automatic G70–G76 canned turning cycles are not generated.
- Thread Turn accepts one straight axial segment and cuts toward decreasing Z (180°), with start Z greater than end Z. Tapers, arcs, and multiple source lines are rejected. Thread-form geometry and material removal are not verified.
- Turning roughing, finishing, and boring require supported, accessible profiles. Full stock removal and insert-holder/chuck collisions are not verified.
- Internal roughing (ID) requires an existing pilot bore in the stock. MiniCAD rejects generation if the stock has no bore or the selected insert cannot fit through the bore with the required clearance.
- Rough supports radial allowance only. A separate axial allowance along Z cannot be set for faces or shoulders.
- Lathe Drilling depth ends at the drill tip. Core/CLI reports check axial paths and bounds, not complete material removal or holder/chuck clearance. EGP uses its existing drill-point stock model.
- Groove approaches the selected local opening plus clearance, assuming earlier machining has exposed it; floor-only geometry uses the Setup surface as the missing opening reference. Prior stock removal is not verified.
- Saved groove toolpaths created with the former edge convention and other outdated toolpaths require regeneration.
- Built-in postprocessor dialects and formatting profiles are provided, but arbitrary user-defined controllers (for example, dedicated Haas or Okuma profiles) are not built in.
- Normal GUI and CLI export does not run the independent validator on the finished NC text. It checks saved toolpath status and applies the postprocessor's event and output checks. EGP bundle generation also validates the finished text.
- CAM JSON v3 is used; full compatibility with legacy v1/v2 files is not provided.

## Before Transferring an NC Program {#checklist}

1. Check the units, the work origin, and the stock shape and dimensions.
2. Recalculate outdated operations and check the order.
3. Review the toolpaths and the postprocessor output. Check the controller limits and the setup conditions.

The details of verification are described in [playback](doc:simulation/playback), [simulation](doc:simulation/egp) and [NC export](doc:postprocessors/nc-export).
