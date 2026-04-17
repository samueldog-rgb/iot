// URL da sua API real iria aqui. Ex: 'https://sua-api.com/sensores'
const API_URL = 'SIMULADOR'; 

// Referência ao container onde os cards vão ficar
const gridContainer = document.getElementById('sensor-grid');

// Função para SIMULAR o retorno de uma API (remova isso quando tiver a API real)
function simulateAPI() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 1, location: "Armazém Principal", temp: (20 + Math.random() * 5).toFixed(1), hum: Math.floor(40 + Math.random() * 20) },
                { id: 2, location: "Câmara Fria", temp: (-5 + Math.random() * 3).toFixed(1), hum: Math.floor(80 + Math.random() * 10) },
                { id: 3, location: "Escritório Central", temp: (22 + Math.random() * 2).toFixed(1), hum: Math.floor(50 + Math.random() * 10) },
                { id: 4, location: "Estufa de Testes", temp: (35 + Math.random() * 5).toFixed(1), hum: Math.floor(70 + Math.random() * 15) }
            ]);
        }, 500); // Simula o tempo de rede
    });
}

// Função principal que busca os dados
async function fetchSensorData() {
    try {
        let data;
        
        if (API_URL === 'SIMULADOR') {
            data = await simulateAPI();
        } else {
            // CÓDIGO REAL PARA CONSUMIR SUA API FUTURA:
            // const response = await fetch(API_URL);
            // data = await response.json();
        }

        renderDashboard(data);

    } catch (error) {
        console.error("Erro ao buscar dados da API:", error);
        gridContainer.innerHTML = `<div style="color: #ef4444;">Erro ao carregar os dados. Tente novamente mais tarde.</div>`;
    }
}

// Função para desenhar os cartões na tela
function renderDashboard(sensores) {
    gridContainer.innerHTML = ''; // Limpa o "Carregando"

    sensores.forEach(sensor => {
        // Lógica visual: se a temperatura passar de 30, o indicador fica vermelho
        let statusColor = sensor.temp > 30 ? '#ef4444' : (sensor.temp < 0 ? '#3b82f6' : '#22c55e');

        const card = document.createElement('div');
        card.className = 'sensor-card updated'; // A classe 'updated' aciona o brilho via CSS
        
        card.innerHTML = `
            <div class="card-header">
                <h2>${sensor.location}</h2>
                <div class="status-indicator" style="background-color: ${statusColor}; box-shadow: 0 0 10px ${statusColor};"></div>
            </div>
            
            <div class="data-row">
                <div class="data-icon temp-icon">
                    <i class="fa-solid fa-temperature-half"></i>
                </div>
                <div class="data-info">
                    <h3>Temperatura</h3>
                    <p>${sensor.temp} °C</p>
                </div>
            </div>

            <div class="data-row">
                <div class="data-icon hum-icon">
                    <i class="fa-solid fa-droplet"></i>
                </div>
                <div class="data-info">
                    <h3>Umidade</h3>
                    <p>${sensor.hum} %</p>
                </div>
            </div>
        `;

        gridContainer.appendChild(card);
    });

    // Remove a classe de animação após ela terminar para poder rodar de novo na próxima atualização
    setTimeout(() => {
        document.querySelectorAll('.sensor-card').forEach(el => el.classList.remove('updated'));
    }, 1000);
}

// Inicia buscando os dados imediatamente
fetchSensorData();

// Configura o site para bater na API a cada 5 segundos para atualizar os dados
setInterval(fetchSensorData, 5000);