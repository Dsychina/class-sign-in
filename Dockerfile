# 使用官方 Node.js 镜像
FROM node:18-alpine

# 设置工作目录
WORKDIR /app

# 复制 package.json 并安装依赖
COPY package*.json ./
RUN npm install

# 复制所有代码文件
COPY . .

# 暴露 3000 端口
EXPOSE 3000

# 启动服务
CMD ["npm", "start"]
