// ELEMENTOS
const form = document.querySelector('.busca');
const input = document.querySelector('input');
const button = document.querySelector('button');
const resultElement = document.querySelector('.resultado');
const titleElement = document.querySelector('.titulo');
const tempInfoElement = document.querySelector('.tempInfo');
const ventoInfoElement = document.querySelector('.ventoInfo');
const warning = document.querySelector('.aviso');
const img = document.querySelector('.temp img');
const ventoDeg = document.querySelector('.ventoPonto');

const API_KEY = 'cf538753cb66a1377bc5ef50259d5048'; // visível no client (ok para estudo)

// Helpers
const showWarning = (msg) => { warning.textContent = msg || ''; };
const showTemp = (data) => {
  showWarning('');
  resultElement.style.display = 'block';
  titleElement.textContent = `${data.name}, ${data.country}`;
  tempInfoElement.innerHTML = `${Math.round(data.temp)} <sup>ºC</sup>`;
  ventoInfoElement.innerHTML = `${Math.round(data.windKmh)} <span>km/h</span>`;
  img.setAttribute('src', `https://openweathermap.org/img/wn/${data.icon}@2x.png`);
  ventoDeg.style.transform = `rotate(${data.windDeg}deg)`;
};

const callAPI = async () => {
  const q = input.value.trim();
  resultElement.style.display = 'none';

  if (!q) {
    showWarning('Digite o nome de uma cidade.');
    input.focus();
    return;
  }

  try {
    showWarning('Carregando...');

    // 1) Geocoding
    const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(q)}&limit=1&appid=${API_KEY}`;
    const geoResp = await fetch(geoUrl);
    if (!geoResp.ok) throw new Error(`Geo falhou (${geoResp.status})`);
    const geo = await geoResp.json();
    if (!Array.isArray(geo) || geo.length === 0) {
      showWarning('Localização não encontrada. Tente outra cidade.');
      return;
    }

    const { lat, lon, name, country } = geo[0];

    // 2) Weather
    const wxUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&lang=pt_br&units=metric`;
    const wxResp = await fetch(wxUrl);
    if (!wxResp.ok) throw new Error(`Weather falhou (${wxResp.status})`);
    const wx = await wxResp.json();

    const windMs = wx.wind?.speed ?? 0;       // m/s
    const windKmh = windMs * 3.6;             // km/h

    showTemp({
      name: wx.name || name,
      country: wx.sys?.country || country,
      temp: wx.main?.temp ?? 0,
      windKmh,
      windDeg: wx.wind?.deg ?? 0,
      icon: wx.weather?.[0]?.icon || '01d'
    });
  } catch (err) {
    console.error(err);
    showWarning('Não foi possível obter os dados agora. Verifique a cidade e tente novamente.');
  }
};

// Eventos
form.addEventListener('submit', (e) => { e.preventDefault(); callAPI(); });
button.addEventListener('click', callAPI);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && document.activeElement === input) callAPI();
});
