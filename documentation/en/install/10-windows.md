# Installing and Starting MiniCAD on Windows

Choose the installer if you want a Start menu shortcut, or unpack the portable build to run it from your own folder. Both variants include the graphical application and the CLI.

## Requirements {#requirements}

Release archives are built for Windows x64. Installation and startup have been verified on Windows 11 x64. The ready-made build does not require separate Python or uv. Running from source requires Python 3.11+ and uv.

## Installer {#installer}

1. On the [download page](/#hero-title), choose the installer. Unpack `MiniCADvX.Y.Z-setup.zip`.
2. Open `MiniCADvX.Y.Z-setup.exe`. By default the application is installed for the current user in `%LOCALAPPDATA%\Programs\MiniCAD`.
3. Start MiniCAD from the Start menu. If you need a desktop shortcut, select that option in the setup wizard.

## Portable Build {#portable}

Unpack the whole `MiniCADvX.Y.Z.zip` archive. The graphical application is `MiniCAD\MiniCAD.exe` and the CLI is `minicad_cli\minicad_cli.exe`. Keep the `_internal` folders next to the executable files.

For the first launch, create a [test drawing](doc:basics/first-project). If you need a command line, open **File → CLI** or run the [console program](doc:commands/cli).

## Updating and Uninstalling {#update}

Save your drawings and close MiniCAD before running a new installer. You can remove the installed build from the Windows apps list. User settings are stored in a [separate folder](doc:settings/preferences#profile).
