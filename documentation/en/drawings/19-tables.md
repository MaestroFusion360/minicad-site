# Tables and Technical Requirements

Tables and requirement blocks are stored as editable drawing elements. They can be changed and rebuilt with a single action.

## Creating a Table {#table}

1. Choose **Annotations → Create table** and specify the upper-left corner.
2. Set the number of rows and columns, the text height and the minimum cell sizes.
3. Fill the cells. Use `Shift+Enter` for multi-line text. Set the required horizontal alignment.
4. Select a range to merge, split or copy. Make sure that the cells being covered contain no text when merging.
5. Apply the settings and check the table on the sheet. Double-clicking opens it again.

Row and column header sizes are minimums. The table expands to fit the text. Change a minimum by dragging the header boundary or by double-clicking and entering a number.

[![Create table dialog with three rows, five columns and cell size settings](/assets/images/table_dialog.webp)](/assets/images/table_dialog.webp)

## CSV and TSV Exchange {#csv}

CSV import replaces the table grid. Pasting through the context menu starts at the selected cell and can extend the table. To verify, paste a small data set and check the separator and line breaks. CSV and TSV transfer cell contents. Configure merging, sizes and visual formatting in MiniCAD.

## Writing Technical Requirements {#requirements}

Open **Annotations → Technical requirements**. Add numbered lines manually or from the catalogue of standard formulations. Move items up or down, set the width for automatic wrapping and enable multi-line input if necessary. Save a JSON template if the text and width will be needed in another drawing. After **Create** or **Apply**, check the numbering and the position on the sheet.
