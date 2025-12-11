$htmlFiles = Get-ChildItem -Path "c:\Users\lyxs\project\1129-rule\gentelella\03\production" -Filter "*.html"

foreach ($file in $htmlFiles) {
    $content = Get-Content $file.FullName -Raw
    
    # Check if the menu item already exists
    if ($content -notmatch '<li><a href="file_manager.html">File Manager</a></li>') {
        # Add the menu item after Other Charts
        $newContent = $content -replace '<li><a href="other_charts.html">Other Charts</a></li>', '<li><a href="other_charts.html">Other Charts</a></li>
                      <li><a href="file_manager.html">File Manager</a></li>'
        
        if ($newContent -ne $content) {
            Set-Content $file.FullName $newContent
            Write-Host "Updated: $($file.Name)"
        }
    }
}

Write-Host "Menu update completed!"