$ErrorActionPreference = 'Stop'
$cardOutput = 'D:\Chance\Trading cards\Halloween 2026 Backs'
$cardAssets = Get-Content -LiteralPath ($cardOutput + '\download-manifest.json') | ConvertFrom-Json
foreach ($cardAsset in $cardAssets) {
  $cardDestination = Join-Path ($cardOutput + '\backgrounds') ($cardAsset.key + '.png')
  if ((Test-Path -LiteralPath $cardDestination) -and (Get-Item -LiteralPath $cardDestination).Length -gt 1000) { continue }
  & curl.exe --silent --show-error --fail --location --retry 2 --output $cardDestination $cardAsset.url
  if ($LASTEXITCODE -ne 0) { throw ('Download failed: ' + $cardAsset.key) }
  Write-Output ('Saved ' + $cardAsset.key)
}
Write-Output 'Background downloads complete'
