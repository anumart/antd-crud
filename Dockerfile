# ----------------------------------
# Stage 1: Build Stage
# ใช้ Image ของ Node เพื่อ Build แอปพลิเคชัน
FROM node:20-alpine AS builder
RUN apk --no-cache add curl

# กำหนด Working Directory ภายใน Container
WORKDIR /app

# คัดลอก package.json และ package-lock.json เพื่อติดตั้ง Dependencies
COPY package*.json .

# ติดตั้ง Dependencies
RUN npm ci

# คัดลอกไฟล์โปรเจกต์ที่เหลือ
COPY . .
ARG BUILD_SCRIPT=build  
RUN npm run ${BUILD_SCRIPT}
# EXPOSE 9001

# Build แอปพลิเคชัน (จะสร้างโฟลเดอร์ build/ หรือ dist/ ขึ้นมา)
# RUN npm run build

# ----------------------------------
# Stage 2: Production Stage
# ใช้ Image ของ Nginx (ซึ่งมีขนาดเล็ก) เพื่อ Serve ไฟล์ Static ที่ Build เสร็จแล้ว
FROM nginx:latest

# คัดลอกไฟล์ Build ที่ได้จาก Stage แรก ไปยัง Directory ของ Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# พอร์ตที่ Nginx รันอยู่ภายใน Container
EXPOSE 80

# สั่งให้ Nginx รัน (Nginx เป็น CMD พื้นฐานอยู่แล้วใน Image นี้)
CMD ["nginx", "-g", "daemon off;"]


# # 1. หยุดและลบ Container เดิม (ถ้ามี)
# docker stop react-container
# docker rm react-container

# # 2. ลบ Image เดิม (ถ้าต้องการลบ)
# docker rmi img-react-app

# # 3. สร้าง Image ใหม่
# docker build --build-arg BUILD_SCRIPT=build:dev -t img-react-app .

# # 4. รัน Container ใหม่
# docker run -d -p 9001:80 --name react-container img-react-app