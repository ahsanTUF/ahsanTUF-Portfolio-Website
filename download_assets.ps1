$fonts = @(
    @{ Name="RubikGlitch-Regular"; Url="https://github.com/google/fonts/raw/main/ofl/rubikglitch/RubikGlitch-Regular.ttf" },
    @{ Name="VT323-Regular"; Url="https://github.com/google/fonts/raw/main/ofl/vt323/VT323-Regular.ttf" },
    @{ Name="SedgwickAveDisplay-Regular"; Url="https://github.com/google/fonts/raw/main/ofl/sedgwickavedisplay/SedgwickAveDisplay-Regular.ttf" },
    @{ Name="ProtestGuerrilla-Regular"; Url="https://github.com/google/fonts/raw/main/ofl/protestguerrilla/ProtestGuerrilla-Regular.ttf" },
    @{ Name="ShareTechMono-Regular"; Url="https://github.com/google/fonts/raw/main/ofl/sharetechmono/ShareTechMono-Regular.ttf" }
)

$dest = "public/assets/fonts"

foreach ($font in $fonts) {
    $path = Join-Path $dest ($font.Name + ".ttf")
    Write-Host "Downloading $($font.Name)..."
    Invoke-WebRequest -Uri $font.Url -OutFile $path
}

Write-Host "Fonts Downloaded Successfully!"
