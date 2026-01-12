async function loadInfo() {
    try {
        const response = await fetch('/api/info');
        const data = await response.json();
        
        // Update all card values
        document.getElementById('hostname').textContent = data.hostname;
        document.getElementById('platform').textContent = data.platform;
        document.getElementById('arch').textContent = data.arch;
        document.getElementById('cpus').textContent = data.cpus;
        document.getElementById('totalMemory').textContent = data.totalMemory;
        document.getElementById('freeMemory').textContent = data.freeMemory;
        document.getElementById('uptime').textContent = data.uptime;
        document.getElementById('nodeVersion').textContent = data.nodeVersion;
        
        // Update timestamp
        const date = new Date(data.timestamp);
        document.getElementById('timestamp').textContent = date.toLocaleString();
        
        // Update status
        document.getElementById('status-text').textContent = 'Connected';
        document.querySelector('.status-dot').style.background = '#4caf50';
        
    } catch (error) {
        console.error('Error loading info:', error);
        document.getElementById('status-text').textContent = 'Error';
        document.querySelector('.status-dot').style.background = '#f44336';
    }
}

// Load info on page load
loadInfo();

// Auto-refresh every 30 seconds
setInterval(loadInfo, 30000);
