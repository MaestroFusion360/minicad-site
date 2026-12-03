[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [ValidatePattern('^\d+\.\d+\.\d+$')]
    [string]$Version,

    [string]$Message,
    [switch]$Push,
    [switch]$SkipChecks,
    [switch]$DryRun,
    [string]$InnoSetupPath
)

$ErrorActionPreference = 'Stop'

function Invoke-Checked([string]$Command) {
    & $Command @args
    if ($LASTEXITCODE -ne 0) {
        throw "$Command $($args[0]) failed (exit $LASTEXITCODE)."
    }
}

function Get-GitHubRelease {
    $ErrorActionPreference = 'Continue'
    $PSNativeCommandUseErrorActionPreference = $false
    $result = (& $gh release view $tag --repo $repository --json isDraft,assets,url 2>&1 |
        ForEach-Object { $_.ToString() } | Out-String).Trim()
    if ($LASTEXITCODE -eq 0) { return ConvertFrom-Json -InputObject $result }
    if ($result -ne 'release not found') { throw "Unable to look up GitHub Release $tag. $result" }
}

function Assert-ReleaseAssets($Release, [IO.FileInfo[]]$Files) {
    foreach ($file in $Files) {
        $asset = $Release.assets | Where-Object Name -CEQ $file.Name
        if (-not $asset -or $asset.state -ne 'uploaded' -or $asset.size -ne $file.Length -or
            ($asset.digest -and $asset.digest -ne "sha256:$((Get-FileHash -LiteralPath $file.FullName).Hash)")) {
            throw "GitHub did not verify $($file.Name) for $tag."
        }
    }
}

$root = Split-Path -Parent $PSScriptRoot
Push-Location -LiteralPath $root
try {
    $tag = "v$Version"
    $tagRef = "refs/tags/$tag"
    $name = "MiniCAD$tag"
    # Relative asset paths also work if the checkout path contains a '#'.
    $setup = "dist/$name-setup.zip"
    $portable = "dist/$name.zip"
    $source = "dist/$name-source.zip"
    $assets = @($setup, $portable, $source)

    foreach ($file in 'features.md', 'features_ru.md') {
        $heading = Get-Content -LiteralPath $file -Encoding UTF8 -TotalCount 1
        if ($heading -ne "# MiniCAD $Version") { throw "Update the MiniCAD version in $file to $Version." }
    }
    foreach ($path in $portable, $source) {
        $file = Get-Item -LiteralPath $path
        if ($file.PSIsContainer -or $file.Length -eq 0 -or $file.Length -ge 2GB) {
            throw "Expected a release archive under 2 GiB: $path"
        }
    }
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $zip = [IO.Compression.ZipFile]::OpenRead((Convert-Path -LiteralPath $portable))
    try {
        foreach ($entry in 'MiniCAD/MiniCAD.exe', 'minicad_cli/minicad_cli.exe') {
            if (-not ($zip.Entries | Where-Object { $_.FullName.Replace('\', '/') -eq $entry -and $_.Length -gt 0 })) {
                throw "Missing $entry in $portable."
            }
        }
    }
    finally { $zip.Dispose() }

    $commit = Invoke-Checked git rev-parse HEAD
    $branch = Invoke-Checked git symbolic-ref --short HEAD
    $branchPush = "HEAD:refs/heads/$branch"
    $tagPush = "${tagRef}:$tagRef"
    $localTag = Invoke-Checked git tag --list $tag
    $changes = Invoke-Checked git status --porcelain
    if ($localTag) {
        if ($changes) { throw "Commit pending changes before retrying release $tag." }
        Invoke-Checked git merge-base --is-ancestor "$tagRef^{commit}" $commit
    }
    if ($changes -and -not $DryRun -and [string]::IsNullOrWhiteSpace($Message)) {
        throw 'Pass -Message to commit the pending changes for the release.'
    }

    $release = $null
    if ($Push) {
        $gh = Get-Command gh.exe -CommandType Application -ErrorAction SilentlyContinue |
            Select-Object -First 1 -ExpandProperty Source
        if (-not $gh) {
            $gh = Join-Path $env:ProgramFiles 'GitHub CLI\gh.exe'
            if (-not (Test-Path -LiteralPath $gh -PathType Leaf)) {
                throw 'Install GitHub CLI (gh) and run gh auth login before publishing.'
            }
        }
        $origin = Invoke-Checked git remote get-url --push origin
        if ($origin -notmatch '^(?:https://github\.com/|git@github\.com:|ssh://git@github\.com/)([\w.-]+/[\w.-]+?)(?:\.git)?/?$') {
            throw 'Configure origin to push to a GitHub repository.'
        }
        $repository = $Matches[1]
        $repo = Invoke-Checked $gh repo view $repository --json viewerPermission | ConvertFrom-Json
        if ($repo.viewerPermission -notin @('WRITE', 'MAINTAIN', 'ADMIN')) {
            throw "GitHub CLI needs write access to $repository."
        }
        $remoteTag = Invoke-Checked git ls-remote --tags $origin $tagRef
        if ($remoteTag -and (-not $localTag -or
            ($remoteTag -split '\s+')[0] -ne (Invoke-Checked git rev-parse $tagRef))) {
            throw "Tag $tag already exists on GitHub and differs from the local release tag."
        }
        $release = Get-GitHubRelease
        if ($release -and -not $release.isDraft) {
            if (-not $remoteTag) { throw "Published release $tag has no matching GitHub tag." }
            Assert-ReleaseAssets $release (Get-Item -LiteralPath $assets)
            Write-Host "Release $tag is already published. $($release.url)"
            if (-not $DryRun) { Invoke-Checked git push origin $branchPush }
            return
        }
    }

    Invoke-Checked git diff --check
    Invoke-Checked git diff --cached --check
    if (-not $SkipChecks) { Invoke-Checked npm.cmd run check }

    & (Join-Path $PSScriptRoot 'build-setup.ps1') -Version $Version -InnoSetupPath $InnoSetupPath
    $files = Get-Item -LiteralPath $assets
    foreach ($file in $files) {
        if ($file.PSIsContainer -or $file.Length -eq 0 -or $file.Length -ge 2GB) {
            throw "Expected a release archive under 2 GiB: $($file.Name)"
        }
        Write-Host "Release asset: $($file.Name) ($($file.Length) bytes)"
    }
    if ($DryRun) { return }

    if (-not $localTag) {
        if ($changes) {
            Invoke-Checked git add --all
            Invoke-Checked git commit -m $Message
        }
        Invoke-Checked git tag -a $tag -m "Release $Version"
    }
    if (-not $Push) {
        Write-Host "Local tag $tag is ready. Run .\scripts\release.ps1 -Version $Version -Push to publish."
        return
    }

    Invoke-Checked git push --dry-run --atomic origin $branchPush $tagPush
    # Publish the release commit and its tag together before creating the release.
    Invoke-Checked git push --atomic origin $branchPush $tagPush
    if (-not $release) {
        Invoke-Checked $gh release create $tag --repo $repository --verify-tag --draft --title "MiniCAD $Version" --notes "Release $Version"
    }
    Invoke-Checked $gh release upload $tag @assets --repo $repository --clobber
    $release = Get-GitHubRelease
    if (-not $release -or -not $release.isDraft) { throw "Expected a draft release for $tag." }
    Assert-ReleaseAssets $release $files
    Invoke-Checked $gh release edit $tag --repo $repository --draft=false
    $release = Get-GitHubRelease
    if (-not $release -or $release.isDraft) { throw "Release $tag was not published." }
    Assert-ReleaseAssets $release $files
    Write-Host "Published $($release.url)"
}
finally { Pop-Location }
