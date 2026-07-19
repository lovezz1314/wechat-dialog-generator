#!/bin/bash
set -e

# ========================================
#  wechat-dialog-generator Nginx 部署脚本
#  域名: http://test.ai.521daima.com/
#  用法: ./deploy.sh [目标目录]
#  默认: ./deploy.sh /var/www/html
# ========================================

NGINX_ROOT="${1:-/var/www/html}"
DIST_DIR="dist"

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

# 检查依赖
command -v node >/dev/null 2>&1 || { echo -e "${RED}错误: 未安装 Node.js${NC}"; exit 1; }

echo -e "${CYAN}========================================${NC}"
echo -e "${CYAN}  wechat-dialog-generator Nginx 部署${NC}"
echo -e "${CYAN}  目标: ${NGINX_ROOT}${NC}"
echo -e "${CYAN}========================================${NC}"
echo ""

# 1. 拉取最新代码
#git clone git@github.com:lovezz1314/wechat-dialog-generator.git -b main
echo -e "${YELLOW}[1/4] 拉取最新代码...${NC}"
cd wechat-dialog-generator
git pull

# 2. 安装依赖
echo -e "${YELLOW}[2/4] 安装依赖...${NC}"
npm ci 2>/dev/null || npm install

# 3. 构建
echo -e "${YELLOW}[3/4] 构建项目...${NC}"
npm run build

# 4. 部署到 Nginx 目录
echo -e "${YELLOW}[4/4] 部署到 Nginx (${NGINX_ROOT})...${NC}"

if [ ! -d "$NGINX_ROOT" ]; then
  echo -e "${YELLOW}目标目录不存在，正在创建: ${NGINX_ROOT}${NC}"
  sudo mkdir -p "$NGINX_ROOT"
fi

sudo cp -r "${DIST_DIR}/." "$NGINX_ROOT"

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  部署完成!${NC}"
echo -e "${GREEN}  域名: http://test.ai.521daima.com/${NC}"
echo -e "${GREEN}  目录: ${NGINX_ROOT}${NC}"
echo -e "${GREEN}========================================${NC}"
