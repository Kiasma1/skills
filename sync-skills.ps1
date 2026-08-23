#Requires -Version 5.1
<#
.SYNOPSIS
  One-click sync of Kiasma1/skills into every agent skills dir on this machine.

.EXAMPLE
  irm https://raw.githubusercontent.com/Kiasma1/skills/main/sync-skills.ps1 | iex

.EXAMPLE
  ./sync-skills.ps1   # run from a local clone
#>
$ErrorActionPreference = 'Stop'

# Locate repo: use local clone if present, else shallow-clone into temp.
$repo = $PSScriptRoot
if (-not ($repo -and (Test-Path (Join-Path $repo 'catalog.json')))) {
  $repo = Join-Path ([IO.Path]::GetTempPath()) 'kiasma-skills'
  if (Test-Path $repo) { git -C $repo pull --ff-only -q }
  else { git clone -q --depth 1 https://github.com/Kiasma1/skills.git $repo }
}

# Targets: every existing agent skills dir wins; fall back to shared convention.
$targets = @("$HOME\.agents\skills", "$HOME\.codex\skills", "$HOME\.claude\skills") |
  Where-Object { Test-Path $_ }
if (-not $targets) {
  $targets = @("$HOME\.agents\skills")
  New-Item -ItemType Directory -Force -Path $targets[0] | Out-Null
}

$count = 0
$catalogText = [IO.File]::ReadAllText((Join-Path $repo 'catalog.json'), [Text.Encoding]::UTF8)
foreach ($skill in ($catalogText | ConvertFrom-Json).skills) {
  if (-not $skill.enabled -or $skill.source -ne 'Kiasma1/skills') { continue }
  $src = Join-Path $repo (($skill.path -replace '/SKILL\.md$', '') -replace '/', '\')
  if (-not (Test-Path -LiteralPath $src)) { continue }
  foreach ($target in $targets) {
    $dest = Join-Path $target $skill.name
    if (Test-Path -LiteralPath $dest) {
      # Guard: only ever delete inside the intended target dir.
      $resolved = (Resolve-Path -LiteralPath $dest).Path
      if (-not $resolved.StartsWith((Resolve-Path -LiteralPath $target).Path, 'OrdinalIgnoreCase')) {
        throw "unexpected path: $resolved"
      }
      Remove-Item -LiteralPath $dest -Recurse -Force
    }
    Copy-Item -LiteralPath $src -Destination $dest -Recurse -Force
  }
  $count++
}

Write-Host "Synced $count skills -> $($targets -join ', ')"
