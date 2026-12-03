# Sheets, Title Block and Printing

Use sheet decoration to prepare a multi-sheet set with frames, title blocks and vector output.

## Preparing Sheets {#sheets}

1. Enable decoration in the **Options** dialog and open the **Document manager**.
2. Add sheets to the active DXF. Choose the format and the form for the first or subsequent sheet.
3. Fill in the title block fields as described below.
4. Check the placement of views and dimensions on each sheet.

Undo and redo follow the shared document history. If a change belongs to another sheet, MiniCAD switches to that sheet.

## Vector Printing {#print}

Press `Ctrl+P` to open printing of the set. The output excludes the grid, markers and selection. When printing to PDF, the set can preserve different page sizes. For a physical printer, the available formats depend on the driver.

## Filling the Title Block {#title-block}

After assigning a frame, select the sheet you want to edit and open **Annotations → Title block**. Fill in the product designation, name and the available form fields, including material and scale where they are provided. The document manager updates the sheet number and count.

For a two-sheet set, check the forms of the first and subsequent sheets, then review their printed result. The general frame and format settings are described in [decoration in the settings](doc:settings/decoration).

> [!NOTE]
> MiniCAD stores inactive sheets in DXF blocks. Other editors usually show the active sheet. To hand over a set, it is convenient to attach a PDF.

[![Title block dialog with drawing information, material, scale and signatures](/assets/images/title_block.webp)](/assets/images/title_block.webp)
