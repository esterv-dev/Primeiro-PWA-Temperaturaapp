import { gerarTemperatura, listar } from "./crud.js";


const lista = document.getElementById("lista");
let grafico;

window.addEventListener("load" , () =>{ //vai funciona quando abrir a página
  gerarTemperatura()
  atualizarTela()
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => console.log("PWA ativo 😎"))
    .catch(err => console.log("Erro:", err));
}

setInterval(() => {  //vai gerar temperatura sozinho a cada 10 segundossss
  gerarTemperatura();
  atualizarTela();
}, 10000);

function atualizarTela() {
  lista.innerHTML = "";

  const dados = listar();

  dados.forEach((temp, i) => {
    const li = document.createElement("li");
    li.textContent = `Leitura ${i + 1}: ${temp.toFixed(2)} °C`;
    lista.appendChild(li);
  });

  if (dados.length > 0) {
    document.getElementById("max").textContent = Math.max(...dados).toFixed(2);
    document.getElementById("min").textContent = Math.min(...dados).toFixed(2);
    document.getElementById("media").textContent =
      (dados.reduce((a, b) => a + b, 0) / dados.length).toFixed(2);
  }

  criarGrafico(dados);
}



function criarGrafico(dados) {
  const ctx = document.getElementById("grafico");    

  if (grafico){
    grafico.destroy();  //limpa o grafico pra dps criar outro
  }

grafico = new Chart(ctx , {
  type: "line",
  data:{
    labels: dados.map((_, i) => i+1),
    datasets: [{
      label: "Temperatura (°C)",
      data: dados,
      borderWidth: 5,
      tension: 0.4,
      fill: true,

      borderColor: (context) => {
        const ctx = context.chart.ctx;
        const gradient = ctx.createLinearGradient(0, 0, 600, 0);

        gradient.addColorStop(0, "#ff4da6");
        gradient.addColorStop(0.5, "#ff99dd");
        gradient.addColorStop(1, "#ff4da6");

        return gradient;
      },

      backgroundColor: (context) => {
        const ctx = context.chart.ctx;
        const gradient = ctx.createLinearGradient(0, 0, 0, 500);

        gradient.addColorStop(0, "rgba(255, 77, 166, 0.6)");
        gradient.addColorStop(1, "rgba(255, 77, 166, 0)");

        return gradient;
      },

      pointRadius: 0,
      pointHoverRadius: 8,
      pointBackgroundColor: "#ffffff"
    }]
  },

  options: {
    responsive: true,
    maintainAspectRatio: false,

    interaction: {
      mode: "index",
      intersect: false
    },

    plugins: {
      tooltip: {
        backgroundColor: "#ff4da6",
        titleColor: "#fff",
        bodyColor: "#fff"
      },
      legend: {
        labels: {
          color: "#ffffff"
        }
      }
    },

    scales: {
      x: {
        ticks: {
          color: "#ffffff"
        },
        grid: {
          color: "rgba(255,255,255,0.1)"
        }
      },
      y: {
        ticks: {
          color: "#ffffff"
        },
        grid: {
          color: "rgba(255,255,255,0.1)"
        }
      }
    }
  }
});
}

