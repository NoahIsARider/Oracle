# Build the single README contact sheet from the shipped card artwork.
Add-Type -AssemblyName System.Drawing
$root = Split-Path $PSScriptRoot
$cards = Get-Content (Join-Path $root 'src/dream.json') -Raw | ConvertFrom-Json
$cards = $cards | Group-Object id | Sort-Object Name | ForEach-Object { $_.Group }
$columns = 12
$rows = [Math]::Ceiling($cards.Count / $columns)
$sheet = [Drawing.Bitmap]::new((16+272*$columns),[int](16+592*$rows))
$g = [Drawing.Graphics]::FromImage($sheet)
$g.Clear([Drawing.Color]::FromArgb(19,15,21))
$g.InterpolationMode = 'HighQualityBicubic'
for ($i=1; $i -le $cards.Count; $i++) {
    $img = [Drawing.Image]::FromFile((Join-Path $root "public/$($cards[$i-1].image)"))
    $g.DrawImage($img,[Drawing.Rectangle]::new((16+272*(($i-1)%$columns)),(16+592*[math]::Floor(($i-1)/$columns)),256,576))
    $img.Dispose()
}
$g.Dispose()
$sheet.Save((Join-Path $root 'docs/screens/dreamcatcher.jpg'),[Drawing.Imaging.ImageFormat]::Jpeg)
$sheet.Dispose()
