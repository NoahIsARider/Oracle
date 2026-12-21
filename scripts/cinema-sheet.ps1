# Build the single README contact sheet from the shipped card artwork.
Add-Type -AssemblyName System.Drawing
$root = Split-Path $PSScriptRoot
$cards = Get-Content (Join-Path $root 'src/cinema.json') -Raw | ConvertFrom-Json
$columns = 11
$rows = [Math]::Ceiling(($cards.Count + 1) / $columns)
$sheet = [Drawing.Bitmap]::new((16+272*$columns),[int](16+592*$rows))
$g = [Drawing.Graphics]::FromImage($sheet)
$g.Clear([Drawing.Color]::FromArgb(14,14,14))
$g.InterpolationMode = 'HighQualityBicubic'
$ink = [Drawing.SolidBrush]::new([Drawing.Color]::FromArgb(222,193,138))
$center = [Drawing.StringFormat]::new()
$center.Alignment = 'Center'
foreach ($line in @(@('ORACLE × ICONS',17,201), @('AFTERIMAGE',30,272), @("$($cards.Count)   /   FILMS",16,364))) {
    $font = [Drawing.Font]::new('Georgia',[single]$line[1],[Drawing.GraphicsUnit]::Pixel)
    $g.DrawString($line[0],$font,$ink,[Drawing.PointF]::new(144,$line[2]),$center)
    $font.Dispose()
}
$center.Dispose()
$ink.Dispose()
for ($i=1; $i -le $cards.Count; $i++) {
    $img = [Drawing.Image]::FromFile((Join-Path $root "public/skins/cinema/$($cards[$i-1].id).png"))
    $g.DrawImage($img,[Drawing.Rectangle]::new((16+272*($i%$columns)),(16+592*[math]::Floor($i/$columns)),256,576))
    $img.Dispose()
}
$g.Dispose()
$sheet.Save((Join-Path $root 'docs/screens/cinema.jpg'),[Drawing.Imaging.ImageFormat]::Jpeg)
$sheet.Dispose()
