
        let map;
        let marker;
        const schoolLocation = { lat: -34.5274, lng: -58.5475 };

        function initMap() {
            map = L.map('map').setView([schoolLocation.lat, schoolLocation.lng], 17);

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 19
            }).addTo(map);

            const schoolIcon = L.divIcon({
                className: 'custom-marker',
                html: '<div style="font-size: 30px;">🏫</div>',
                iconSize: [40, 40],
                iconAnchor: [20, 40]
            });

            marker = L.marker([schoolLocation.lat, schoolLocation.lng], {
                icon: schoolIcon,
                draggable: false
            }).addTo(map);

            marker.bindPopup(`
                <div style="padding: 10px;">
                    <h3>🏫 EEST N.º 1 "Eduardo Ader"</h3>
                    <p><strong>Dirección:</strong><br>Cerrito 3966<br>Villa Adelina, Buenos Aires</p>
                    <p><strong>Partido:</strong> Vicente López</p>
                </div>
            `).openPopup();

            loadNASAData();
            loadDogImage();
        }

        function playSound() {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            const notes = [
                { freq: 523.25, time: 0 },
                { freq: 659.25, time: 0.15 },
                { freq: 783.99, time: 0.3 }
            ];

            notes.forEach(note => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();

                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);

                oscillator.type = 'sine';
                oscillator.frequency.setValueAtTime(note.freq, audioContext.currentTime + note.time);

                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime + note.time);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + note.time + 0.4);

                oscillator.start(audioContext.currentTime + note.time);
                oscillator.stop(audioContext.currentTime + note.time + 0.4);
            });
        }

        function updateRandomLocation() {
            const randomLat = schoolLocation.lat + (Math.random() - 0.5) * 0.01;
            const randomLng = schoolLocation.lng + (Math.random() - 0.5) * 0.01;

            map.setView([randomLat, randomLng], 17);
            marker.setLatLng([randomLat, randomLng]);

            marker.bindPopup(`
                <div style="padding: 10px;">
                    <h3>📍 Nueva Ubicación</h3>
                    <p><strong>Coordenadas:</strong><br>
                    Lat: ${randomLat.toFixed(6)}<br>
                    Lng: ${randomLng.toFixed(6)}</p>
                    <p>Zona: Villa Adelina</p>
                </div>
            `).openPopup();

            document.getElementById('coordinates').textContent = 
                `🌐 Latitud: ${randomLat.toFixed(4)}, Longitud: ${randomLng.toFixed(4)}`;
            
            document.getElementById('mini-coords').innerHTML = 
                `Lat: ${randomLat.toFixed(4)}<br>Lng: ${randomLng.toFixed(4)}`;

            playSound();
        }

        function backToSchool() {
            map.setView([schoolLocation.lat, schoolLocation.lng], 17);
            marker.setLatLng([schoolLocation.lat, schoolLocation.lng]);
            
            marker.bindPopup(`
                <div style="padding: 10px;">
                    <h3>🏫 EEST N.º 1 "Eduardo Ader"</h3>
                    <p><strong>Dirección:</strong><br>Cerrito 3966<br>Villa Adelina, Buenos Aires</p>
                    <p><strong>Partido:</strong> Vicente López</p>
                </div>
            `).openPopup();

            document.getElementById('coordinates').textContent = 
                `🌐 Latitud: -34.5274, Longitud: -58.5475`;
            document.getElementById('location-info').innerHTML = 
                `<strong>Dirección:</strong> Cerrito 3966, Villa Adelina`;
            document.getElementById('mini-coords').innerHTML = 
                `Lat: -34.5274<br>Lng: -58.5475`;
            
            playSound();
        }

        async function loadNASAData() {
            const apiKey = 'DEMO_KEY';
            try {
                const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${apiKey}`);
                const data = await response.json();
                
                document.getElementById('nasa-info').innerHTML = 
                    `<strong>${data.title}</strong><br><small>${data.date}</small><br>${data.explanation.substring(0, 180)}...`;
                
                const nasaImg = document.getElementById('nasa-image');
                if (data.media_type === 'image') {
                    nasaImg.src = data.url;
                    nasaImg.style.display = 'block';
                }
            } catch (error) {
                document.getElementById('nasa-info').textContent = '⚠️ Error al cargar datos NASA';
                console.error('NASA API Error:', error);
            }
        }

        async function loadDogImage() {
            try {
                const response = await fetch('https://dog.ceo/api/breeds/image/random');
                const data = await response.json();
                
                const dogImg = document.getElementById('dog-image');
                dogImg.src = data.message;
                dogImg.style.display = 'block';
            } catch (error) {
                console.error('Error al cargar imagen de perro:', error);
            }
        }

        window.onload = initMap;
  