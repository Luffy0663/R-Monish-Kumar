function createClouds() {
    const clouds = document.createElement('div');
    clouds.id = 'clouds';
    clouds.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:-1';
    document.body.appendChild(clouds);
    
    for (let i = 0; i < 20; i++) {
        const cloud = document.createElement('div');
        cloud.className = 'cloud-particle';
        cloud.style.left = Math.random() * 100 + '%';
        cloud.style.top = Math.random() * 100 + '%';
        cloud.style.width = (20 + Math.random() * 30) + 'px';
        cloud.style.height = cloud.style.width;
        cloud.style.animationDelay = Math.random() * 8 + 's';
        cloud.style.animationDuration = (6 + Math.random() * 4) + 's';
        clouds.appendChild(cloud);
    }
}

createClouds();
