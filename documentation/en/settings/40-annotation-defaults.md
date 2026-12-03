# Dimension and Annotation Settings

The **Annotations** tab sets default values for new dimensions, arrows and annotations. For an exception on a specific sheet, edit the individual element.

[![The Annotations tab with dimension and tolerance parameters](/assets/images/docs-options-annotations.webp)](/assets/images/docs-options-annotations.webp)

## Dimensions and Fits {#dimensions}

| Group | Fields |
| --- | --- |
| **Default dimensions** | Text height, arrow length and width, arrowhead type, number of decimal places, dimension and extension lines. |
| **Default tolerances** | Tolerance display, deviation or limit format, upper and lower values, hole or shaft selection, tolerance field and tolerance grade display. |

For arrows, closed filled, open, closed, dot and no-arrowhead variants are available. The number of nominal decimal places is set from `0` to `8`. Choose the tolerance format according to the drawing requirements. Hole and shaft have separate settings. For example, configure the hole parameters, then switch back to the shaft profile and check its values before **OK**.

The text of an individual element can be edited through the [dimension parameters](doc:drawings/dimensions#fits). The display of the tolerance grade and numeric deviations can be changed independently.

## Views, Sections and Detail Views {#drafting}

For a view, section and detail view, set the text height, arrow size and scale, arrowhead, lineweight and color. For a section, additionally specify the end stroke length and the arrow offset from its end. The dialog accepts only valid sizes. For an individual annotation, these parameters are changed in the [annotation dialog](doc:drawings/views).

## Surface Finish, Datums and Form Tolerances {#symbols}

| Group | What can be set |
| --- | --- |
| Annotations | The overall symbol scale. |
| Surface finish | The sign type, parameter, positive value and additional text. |
| Datum | The datum letters. |
| Geometric tolerance | The sign type, positive tolerance, datums and material modifier. |

For example, for a repeated drawing with a specified `Ra 1.6`, you can set `Ra` and `1.6` as the defaults. Before inserting on another surface, check the specific part requirement, not only the application settings.
