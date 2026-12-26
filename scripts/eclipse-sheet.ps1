# Build the single README contact sheet from the shipped card artwork.
Add-Type -AssemblyName System.Drawing
$root = Split-Path $PSScriptRoot
$cards = Get-Content (Join-Path $root 'src/eclipse.json') -Raw | ConvertFrom-Json
$cards = $cards | Sort-Object aspect,id
$columns = 6
$rows = [Math]::Ceiling($cards.Count / $columns)
$sheet = [Drawing.Bitmap]::new((16+272*$columns),[int](16+592*$rows))
$g = [Drawing.Graphics]::FromImage($sheet)
$g.Clear([Drawing.Color]::FromArgb(14,14,14))
$g.InterpolationMode = 'HighQualityBicubic'
for ($i=1; $i -le $cards.Count; $i++) {
    $img = [Drawing.Image]::FromFile((Join-Path $root "public/$($cards[$i-1].image)"))
    $g.DrawImage($img,[Drawing.Rectangle]::new((16+272*(($i-1)%$columns)),(16+592*[math]::Floor(($i-1)/$columns)),256,576))
    $img.Dispose()
}
$g.Dispose()
$sheet.Save((Join-Path $root 'docs/screens/eclipse.jpg'),[Drawing.Imaging.ImageFormat]::Jpeg)
$sheet.Dispose()
