[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [ValidatePattern('^\d+\.\d+\.\d+$')]
    [string]$Version,

    [string]$InnoSetupPath
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$dist = Join-Path $root 'dist'
$name = "MiniCADv$Version-setup"
$sourceZip = Join-Path $dist "MiniCADv$Version-source.zip"
$setupScript = Join-Path $root 'installer\MiniCAD.iss'

if (-not (Test-Path -LiteralPath $sourceZip -PathType Leaf)) {
    throw "Source archive not found: $sourceZip"
}
if (-not $InnoSetupPath) {
    $InnoSetupPath = Get-Command ISCC.exe -CommandType Application -ErrorAction SilentlyContinue |
        Select-Object -First 1 -ExpandProperty Source
}
if (-not $InnoSetupPath) {
    $InnoSetupPath = @("$env:LOCALAPPDATA\Programs", $env:ProgramFiles, ${env:ProgramFiles(x86)}) |
        Where-Object { $_ } |
        ForEach-Object { "$_\Inno Setup 7\ISCC.exe"; "$_\Inno Setup 6\ISCC.exe" } |
        Where-Object { Test-Path -LiteralPath $_ -PathType Leaf } |
        Select-Object -First 1
}
if (-not $InnoSetupPath -or -not (Test-Path -LiteralPath $InnoSetupPath -PathType Leaf)) {
    throw 'Install Inno Setup 6.3 or later, or pass -InnoSetupPath with the full path to ISCC.exe.'
}
$compiler = (Resolve-Path -LiteralPath $InnoSetupPath).Path
Get-Command uv -CommandType Application -ErrorAction Stop | Out-Null
Add-Type -AssemblyName System.IO.Compression.FileSystem

$staging = (New-Item -ItemType Directory -Path (Join-Path $dist ('.setup-' + [guid]::NewGuid().ToString('N')))).FullName
$source = Join-Path $staging 'source'
$output = Join-Path $staging 'output'
$previousProjectEnv = $env:UV_PROJECT_ENVIRONMENT
$previousPyInstallerConfig = $env:PYINSTALLER_CONFIG_DIR
try {
    Write-Host "Extracting $sourceZip"
    [IO.Compression.ZipFile]::ExtractToDirectory($sourceZip, $source)
    $buildScript = Join-Path $source 'scripts\ps1\build.ps1'
    if (-not (Test-Path -LiteralPath $buildScript -PathType Leaf) -or
        -not (Test-Path -LiteralPath (Join-Path $source 'pyproject.toml') -PathType Leaf)) {
        throw 'Expected the MiniCAD build script and pyproject.toml at the root of the source archive.'
    }
    $sourceVersion = (& uv version --short --project $source | Out-String).Trim()
    if ($LASTEXITCODE -ne 0 -or $sourceVersion -ne $Version) {
        throw "Expected MiniCAD source version $Version, got '$sourceVersion'."
    }

    Write-Host 'Building MiniCAD GUI and CLI from the source archive'
    $env:UV_PROJECT_ENVIRONMENT = Join-Path $source '.venv'
    $env:PYINSTALLER_CONFIG_DIR = Join-Path $staging 'pyinstaller-cache'
    $powershell = (Get-Process -Id $PID).Path
    & $powershell -NoProfile -ExecutionPolicy Bypass -File $buildScript -Target both
    if ($LASTEXITCODE -ne 0) { throw "MiniCAD build failed (exit $LASTEXITCODE)." }
    $bundles = Join-Path $source 'dist'

    foreach ($file in 'MiniCAD\MiniCAD.exe', 'minicad_cli\minicad_cli.exe') {
        $reader = [IO.BinaryReader]::new([IO.File]::OpenRead((Join-Path $bundles $file)))
        try {
            $reader.BaseStream.Position = 0x3c
            $reader.BaseStream.Position = $reader.ReadInt32()
            if ($reader.ReadUInt32() -ne 0x4550 -or $reader.ReadUInt16() -ne 0x8664) {
                throw "Expected an x64 Windows executable: $file"
            }
        }
        finally { $reader.Dispose() }
    }

    Write-Host 'Compiling the Windows installer'
    & $compiler /Qp "/DMiniCADVersion=$Version" "/DBundleDir=$bundles" "/O$output" $setupScript
    if ($LASTEXITCODE -ne 0) { throw "Inno Setup compilation failed (exit $LASTEXITCODE)." }

    $zip = Join-Path $staging "$name.zip"
    $exe = Join-Path $output "$name.exe"
    $archive = [IO.Compression.ZipFile]::Open($zip, [IO.Compression.ZipArchiveMode]::Create)
    try {
        [IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
            $archive, $exe, "$name.exe", [IO.Compression.CompressionLevel]::NoCompression
        ) | Out-Null
    }
    finally { $archive.Dispose() }
    $target = Join-Path $dist "$name.zip"
    if ([IO.File]::Exists($target)) {
        [IO.File]::Replace($zip, $target, [NullString]::Value)
    }
    else {
        [IO.File]::Move($zip, $target)
    }
    Write-Host "Installer archive: $target"
}
finally {
    $env:UV_PROJECT_ENVIRONMENT = $previousProjectEnv
    $env:PYINSTALLER_CONFIG_DIR = $previousPyInstallerConfig
    if ([IO.Path]::GetDirectoryName($staging) -eq $dist -and (Split-Path -Leaf $staging) -match '^\.setup-[0-9a-f]{32}$') {
        Remove-Item -LiteralPath $staging -Recurse -Force
    }
}
