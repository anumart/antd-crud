@echo off
echo ==========================================
echo  Stopping and Removing Old Container...
echo ==========================================
docker stop react-container
docker rm react-container

echo ==========================================
echo  Removing Old Image...
echo ==========================================
docker rmi img-react-app

echo ==========================================
echo  Building New Image...
echo ==========================================
docker build --build-arg BUILD_SCRIPT=build:dev -t img-react-app .

echo ==========================================
echo  Running New Container...
echo ==========================================
docker run -d -p 9001:80 --name react-container img-react-app

echo ==========================================
echo  Done! Container is running at http://localhost:9001
echo ==========================================
pause
