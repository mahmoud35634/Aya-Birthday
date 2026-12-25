# Shrinks every JPG in .\images to max 1200px. Originals are kept in ..\images-original
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$src = Join-Path $PSScriptRoot 'images'
$backup = Join-Path (Split-Path $PSScriptRoot -Parent) 'images-original'
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$enc = New-Object System.Drawing.Imaging.EncoderParameters 1
$enc.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), ([long]80)

Get-ChildItem -LiteralPath $src -Recurse -File | Where-Object { $_.Extension -ieq '.jpg' -or $_.Extension -ieq '.jpeg' } | ForEach-Object {
    $file = $_.FullName
    $copy = Join-Path $backup $file.Substring($src.Length + 1)
    New-Item -ItemType Directory -Force -Path (Split-Path $copy -Parent) | Out-Null
    if (-not (Test-Path -LiteralPath $copy)) { Copy-Item -LiteralPath $file -Destination $copy }

    $img = [System.Drawing.Image]::FromFile($copy)
    if ($img.PropertyIdList -contains 274) {
        switch ($img.GetPropertyItem(274).Value[0]) {
            3 { $img.RotateFlip('Rotate180FlipNone') }
            6 { $img.RotateFlip('Rotate90FlipNone') }
            8 { $img.RotateFlip('Rotate270FlipNone') }
        }
    }
    $scale = [Math]::Min(1.0, 1200 / [Math]::Max($img.Width, $img.Height))
    $w = [int]($img.Width * $scale); $h = [int]($img.Height * $scale)
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = 'HighQualityBicubic'
    $g.DrawImage($img, 0, 0, $w, $h)
    $tmp = [System.IO.Path]::GetTempFileName()
    $bmp.Save($tmp, $codec, $enc)
    $g.Dispose(); $bmp.Dispose(); $img.Dispose()

    if ((Get-Item -LiteralPath $tmp).Length -lt (Get-Item -LiteralPath $copy).Length) {
        Copy-Item -LiteralPath $tmp -Destination $file -Force
    }
    Remove-Item -LiteralPath $tmp
    Write-Host ("{0}: {1:N0} KB -> {2:N0} KB" -f $_.Name, ((Get-Item -LiteralPath $copy).Length / 1KB), ((Get-Item -LiteralPath $file).Length / 1KB))
}
