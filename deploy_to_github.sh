#!/bin/bash
# Script đẩy tự động dự án lên GitHub
# Cách dùng: ./deploy_to_github.sh https://github.com/USERNAME/economy-class-hostel-pms.git

REPO_URL=$1
if [ -z "$REPO_URL" ]; then
  echo "❌ Vui lòng nhập link GitHub Repository của bạn!"
  echo "Ví dụ: ./deploy_to_github.sh https://github.com/tructhanh/economy-class-hostel-pms.git"
  exit 1
fi

git init
git add .
git commit -m "Deploy Economy Class Hostel Smart PMS, Web App & BI Audit System (v2.0 Verified)"
git branch -M main
git remote remove origin 2>/dev/null
git remote add origin "$REPO_URL"
git push -u origin main
echo "✅ Đã đẩy thành công toàn bộ dự án lên GitHub!"
