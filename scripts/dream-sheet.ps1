# Build the single README contact sheet from the shipped card artwork.
Add-Type -AssemblyName System.Drawing
$root = Split-Path $PSScriptRoot
$cards = Get-Content (Join-Path $root 'src/dream.json') -Raw | ConvertFrom-Json
$sheet = [Drawing.Bitmap]::new(3552,4752)
$g = [Drawing.Graphics]::FromImage($sheet)
$g.Clear([Drawing.Color]::FromArgb(19,15,21))
$g.InterpolationMode = 'HighQualityBicubic'
$g.TextRenderingHint = 'AntiAliasGridFit'
$gold = [Drawing.SolidBrush]::new([Drawing.Color]::FromArgb(230,193,129))
$pen = [Drawing.Pen]::new($gold,2)
$center = [Drawing.StringFormat]::new()
$center.Alignment = 'Center'
$center.LineAlignment = 'Center'
$g.DrawRectangle($pen,18,18,252,572)
$g.DrawRectangle($pen,26,26,236,556)
foreach ($item in @(@('O R A C L E',18,125),@('DREAM',32,265),@('CATCHER',32,320),@('103 SKINS',16,480))) {
    $font = [Drawing.Font]::new('Georgia',[single]$item[1],[Drawing.GraphicsUnit]::Pixel)
    $g.DrawString($item[0],$font,$gold,[Drawing.PointF]::new(144,$item[2]),$center)
    $font.Dispose()
}
foreach ($y in 185,420) {
    $g.DrawLine($pen,70,$y,218,$y)
    $g.FillEllipse($gold,138,($y-6),12,12)
}
for ($i=1; $i -le $cards.Count; $i++) {
    $img = [Drawing.Image]::FromFile((Join-Path $root "public/skins/dream/$i.png"))
    $g.DrawImage($img,[Drawing.Rectangle]::new((16+272*($i%13)),(16+592*[math]::Floor($i/13)),256,576))
    $img.Dispose()
}
$g.Dispose()
$sheet.Save((Join-Path $root 'docs/screens/dreamcatcher.jpg'),[Drawing.Imaging.ImageFormat]::Jpeg)
$sheet.Dispose()
$center.Dispose()
$gold.Dispose()
$pen.Dispose()
