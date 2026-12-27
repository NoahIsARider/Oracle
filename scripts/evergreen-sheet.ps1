# Build a square, uncropped gallery from the shipped cards.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$root = Split-Path $PSScriptRoot
$cards = Get-Content (Join-Path $root 'src/evergreen.json') -Encoding UTF8 -Raw | ConvertFrom-Json | Sort-Object id
$columns = 8
$rows = [int][Math]::Ceiling($cards.Count / $columns)
$size = [Math]::Max(16+272*$columns, 320+592*$rows)
$sheet = [Drawing.Bitmap]::new($size,$size)
$g = [Drawing.Graphics]::FromImage($sheet)
$g.Clear([Drawing.Color]::FromArgb(24,18,15))
$g.InterpolationMode = 'HighQualityBicubic'
$g.TextRenderingHint = 'AntiAliasGridFit'
$margin = ($size-592*$rows+16)/2
$ink = [Drawing.SolidBrush]::new([Drawing.Color]::FromArgb(231,199,150))
$format = [Drawing.StringFormat]::new()
$format.Alignment = $format.LineAlignment = 'Center'
function Write-GalleryHeading($title,$points,$y) {
    $font = [Drawing.Font]::new('Georgia',$points,[Drawing.FontStyle]::Regular,[Drawing.GraphicsUnit]::Pixel)
    $g.DrawString($title,$font,$ink,[Drawing.PointF]::new(($size/2),$y),$format)
    $font.Dispose()
}
Write-GalleryHeading 'E V E R G R E E N' 96 ($margin/2)
Write-GalleryHeading ('O R A C L E     ' + [char]215 + '     W I L D F I R E') 52 ($size-$margin/2)
for ($i=0; $i -lt $cards.Count; $i++) {
    $img = [Drawing.Image]::FromFile((Join-Path $root "public/$($cards[$i].image)"))
    $row = [Math]::Floor($i/$columns)
    $count = [Math]::Min([double]$columns,($cards.Count-$row*$columns))
    $x = ($size-272*$count+16)/2+272*($i%$columns)
    $g.DrawImage($img,[Drawing.Rectangle]::new($x,($margin+592*$row),256,576))
    $img.Dispose()
}
$format.Dispose()
$ink.Dispose()
$g.Dispose()
$sheet.Save((Join-Path $root 'docs/screens/evergreen.jpg'),[Drawing.Imaging.ImageFormat]::Jpeg)
$sheet.Dispose()
