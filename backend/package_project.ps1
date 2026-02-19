$ErrorActionPreference = "Stop"

# 1. Setup paths
$pkgName = "MERN-Ecommerce-Source-Code"
$zipName = "MERN-Ecommerce-Source-Code.zip"

Write-Host "Preparing safe source code package..."

# 2. Clean previous artifacts
if (Test-Path $pkgName) { Remove-Item $pkgName -Recurse -Force }
if (Test-Path $zipName) { Remove-Item $zipName -Force }

# 3. Create Root Directory
New-Item -ItemType Directory -Path $pkgName | Out-Null

# 4. Backend: Safe Copy (Allowlist Approach)
Write-Host "Copying Backend files..."
$backendFiles = @("src", "package.json", "package-lock.json", "server.js", "README.md", "PROJECT_OVERVIEW.md")
foreach ($item in $backendFiles) {
    if (Test-Path $item) {
        Copy-Item -Path $item -Destination $pkgName -Recurse
    }
}

# 5. Create Safe .env.example
Write-Host "Creating sanitized .env.example..."
$envContent = @"
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=http://localhost:5173

AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_BUCKET_NAME=your_bucket_name
AWS_REGION=us-east-1
"@
Set-Content -Path "$pkgName\.env.example" -Value $envContent

# 6. Frontend: Safe Copy
Write-Host "Copying Frontend files..."
New-Item -ItemType Directory -Path "$pkgName\frontend" | Out-Null
$frontendFiles = @("src", "public", "package.json", "package-lock.json", "vite.config.ts", "tsconfig.json", "tsconfig.node.json", "index.html", "eslint.config.mjs", ".gitignore")
foreach ($item in $frontendFiles) {
    $srcPath = "frontend\$item"
    if (Test-Path $srcPath) {
        Copy-Item -Path $srcPath -Destination "$pkgName\frontend" -Recurse
    }
}

# 7. Compress
Write-Host "Zipping files..."
Compress-Archive -Path $pkgName -DestinationPath $zipName -Force

# 8. Cleanup
Remove-Item $pkgName -Recurse -Force

Write-Host "SUCCESS: $zipName created successfully."
Write-Host "Safety Check: .env and .git were deliberately excluded."
