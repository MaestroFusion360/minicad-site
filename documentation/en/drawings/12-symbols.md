# Surface Finish, Datums and Geometric Tolerances

Engineering symbols are placed through the **Annotations** menu. Symbol parameters are set before insertion and remain available when editing the created object. The symbol scale and rotation angle can be matched to the sheet.

## Surface Finish {#surface}

1. Choose **Surface Finish** and specify the location of the annotation.
2. Choose the basic sign, the sign with a material removal requirement, or the sign with material removal prohibited.
3. Specify the parameter and value. For example, for the surface finish `Ra 1.6` specified in the project, set `Ra` and `1.6` in the corresponding fields. If necessary, add text above the shelf.
4. Check the preview and the position of the sign relative to the required surface.

**Unspecified roughness** is inserted by a separate command. Configure it on the sheet according to the document requirements, then check the different surfaces that are marked separately.

## Datum {#datum}

Choose **Datum**, specify the location and enter the datum letter, for example `A`. Check that the sign refers to the required element and not to an adjacent edge. Use the same letter in the related tolerance frames.

## Geometric Tolerance {#gdt}

Choose **Geometric Tolerance**, specify the location of the frame and its type. The program catalogue provides form, profile, orientation, location and runout tolerances.

| Group | Types |
| --- | --- |
| Form | Straightness, flatness, circularity, cylindricity, longitudinal section profile |
| Profile | Line profile, surface profile |
| Orientation | Parallelism, perpendicularity, angularity |
| Location | Position, coaxiality, symmetry |
| Runout | Runout and total runout |

Enter the tolerance value, the datums in order and the required modifiers. The dialog supports several datum fields and the available prefix and material modifier options. Some form tolerances do not need datum fields. For example, for a perpendicularity requirement of `0.02` relative to `A`, check the sign type, the number and the datum letter in the frame.

> [!NOTE]
> The annotation conveys a requirement specified by the engineer. Inserting it does not measure the model deviation and does not select a tolerance value.

Predefined values can be set in the [annotation settings](doc:settings/annotation-defaults#symbols).
