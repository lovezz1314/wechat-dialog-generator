#!/bin/bash
set -e

REPO="git@github.com:lovezz1314/wechat-dialog-generator.git"
BRANCH="gh-pages"
DIST_DIR="dist"

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

# 检查依赖
command -v git >/dev/null 2>&1 || { echo -e "${RED}错误: 未安装 git${NC}"; exit 1; }
command -v node >/dev/null 2>&1 || { echo -e "${RED}错误: 未安装 Node.js${NC}"; exit 1; }

echo -e "${CYAN}========================================${NC}"
echo -e "${CYAN}  wechat-dialog-generator 部署脚本${NC}"
echo -e "${CYAN}========================================${NC}"
echo ""

# 1. 安装依赖
echo -e "${YELLOW}[1/3] 安装依赖...${NC}"
npm ci 2>/dev/null || npm install

# 2. 构建
echo -e "${YELLOW}[2/3] 构建项目...${NC}"
npm run build

# 3. 部署到 gh-pages 分支
echo -e "${YELLOW}[3/3] 部署到 GitHub Pages (${BRANCH})...${NC}"

cd "$DIST_DIR"

# 初始化 git 仓库
rm -rf .git
git init
git checkout -b "$BRANCH"
git add -A
git commit -m "deploy: $(date '+%Y-%m-%d %H:%M:%S')"

# 添加远程仓库并推送
git remote add origin "$REPO"
git push -f origin "$BRANCH"

cd ..

# 清理临时 .git
rm -rf "${DIST_DIR}/.git" 2>/dev/null

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  部署完成!${NC}"
echo -e "${GREEN}  仓库: ${REPO}${NC}"
echo -e "${GREEN}  分支: ${BRANCH}${NC}"
echo -e "${GREEN}========================================${NC}"
