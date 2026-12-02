[Setup]
AppId={{DE77CBC7-9D1B-4573-A319-CEE92338778C}
AppName=MiniCAD
AppVersion={#MiniCADVersion}
AppPublisher=MiniCAD
VersionInfoVersion={#MiniCADVersion}
DefaultDirName={localappdata}\Programs\MiniCAD
DefaultGroupName=MiniCAD
DisableProgramGroupPage=yes
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
UninstallDisplayIcon={app}\MiniCAD\MiniCAD.exe
SetupIconFile={#BundleDir}\MiniCAD\MiniCAD.ico
LicenseFile={#BundleDir}\MiniCAD\_internal\LICENSE.md
OutputBaseFilename=MiniCADv{#MiniCADVersion}-setup
Compression=lzma2/fast
SolidCompression=yes
WizardStyle=modern

[Languages]
Name: "en"; MessagesFile: "compiler:Default.isl"
Name: "ru"; MessagesFile: "compiler:Languages\Russian.isl"

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; Flags: unchecked

[Files]
Source: "{#BundleDir}\MiniCAD\*"; DestDir: "{app}\MiniCAD"; Flags: ignoreversion recursesubdirs createallsubdirs
Source: "{#BundleDir}\minicad_cli\*"; DestDir: "{app}\minicad_cli"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{group}\MiniCAD"; Filename: "{app}\MiniCAD\MiniCAD.exe"; WorkingDir: "{app}\MiniCAD"
Name: "{autodesktop}\MiniCAD"; Filename: "{app}\MiniCAD\MiniCAD.exe"; WorkingDir: "{app}\MiniCAD"; Tasks: desktopicon

[Run]
Filename: "{app}\MiniCAD\MiniCAD.exe"; Description: "{cm:LaunchProgram,MiniCAD}"; WorkingDir: "{app}\MiniCAD"; Flags: nowait postinstall skipifsilent
