# Diagnostics, Logs and Storage

The **Diagnostics** tab shows the logging state and file paths. Use it for import or calculation errors, or after an unexpected session termination.

## Logging Level {#levels}

| Level | What is recorded |
| --- | --- |
| Errors only | Errors and crash information without ordinary events. |
| Normal | Operation results, warnings and errors. |
| Debug | Detailed diagnostic records without per-frame or per-segment tracing. |

Check that the folder is writable. The file group shows the current log, the crash log, the total size and the file count. Open the log or the folder from the dialog.

## Storage and Export {#storage}

Configure the maximum file size, the number of logs and the retention period. Cleaning removes confirmed archived logs. Active logs and `adaptive.log` are excluded from this cleanup.

Example diagnostics for a STEP error.

1. Save the drawing, enable the required logging level and repeat the import.
2. Look at the result in the current log and the time of the error.
3. If necessary, export a diagnostic ZIP. Review the archive before sending it.
4. Restore your usual logging level.

The diagnostic export includes logs and information about the version and environment. Projects, NC programs, tools and the settings file are not included.
