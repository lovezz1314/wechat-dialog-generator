param(
    [string]$Repo = "git@github.com:lovezz1314/wechat-dialog-generator.git",
    [string]$Branch = "gh-pages",
    [string]$DistDir = "dist"
)

$ErrorActionPreference = "Stop"

# 检查 git 是否可用
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "错误: 未找到 git，请先安装 Git" -ForegroundColor Red
    exit 1
}

# 检查 node 是否可用
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "错误: 未找到 Node.js，请先安装 Node.js" -ForegroundColor Red
    exit 1
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  wechat-dialog-generator 部署脚本" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 1. 安装依赖
Write-Host "[1/3] 安装依赖..." -ForegroundColor Yellow
npm ci
if ($LASTEXITCODE -ne 0) {
    Write-Host "npm ci 失败，尝试 npm install..." -ForegroundColor Yellow
    npm install
}

# 2. 构建
Write-Host "[2/3] 构建项目..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "错误: 构建失败" -ForegroundColor Red
    exit 1
}

# 3. 部署到 gh-pages 分支
Write-Host "[3/3] 部署到 GitHub Pages ($Branch)..." -ForegroundColor Yellow

Push-Location $DistDir

# 初始化 git 仓库
if (Test-Path .git) {
    Remove-Item -Recurse -Force .git -ErrorAction SilentlyContinue
}
git init
git checkout -b $Branch
git add -A
git commit -m "deploy: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"

# 添加远程仓库并推送
$remoteExists = git remote | Select-String "origin"
if (-not $remoteExists) {
    git remote add origin $Repo
}
git push -f origin $Branch

Pop-Location

# 清理临时 .git
if (Test-Path "$DistDir\.git") {
    Remove-Item -Recurse -Force "$DistDir\.git" -ErrorAction SilentlyContinue
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  部署完成!" -ForegroundColor Green
Write-Host "  仓库: $Repo" -ForegroundColor Green
Write-Host "  分支: $Branch" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
