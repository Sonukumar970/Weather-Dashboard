const form = document.getElementById('weather-form');
const cityInput = document.getElementById('city');
const output = document.getElementById('output');
const toggleBtn = document.getElementById('toggle-theme');

const API_KEY = '04c6866d96a2dc11c26a111035932f6c'; 

/* 🌙 Theme Load */
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  document.body.classList.remove('light', 'dark');
  document.body.classList.add(savedTheme);
  toggleBtn.textContent = savedTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
}

/* 🌗 Toggle Theme */
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  document.body.classList.toggle('light');

  const currentTheme = document.body.classList.contains('dark') ? 'dark' : 'light';
  localStorage.setItem('theme', currentTheme);

  toggleBtn.textContent = currentTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
});

/* Weather Fetch */
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const city = cityInput.value.trim();

  if (!city) {
    output.innerHTML = `<p style="color:red;">Enter city name</p>`;
    return;
  }

  output.innerHTML = `<p>Loading... ⏳</p>`;

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!res.ok) {
      throw new Error('City not found');
    }

    const data = await res.json();

    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    output.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <img src="${iconUrl}" />
      <p>🌡 Temp: ${data.main.temp} °C</p>
      <p>🌥 Condition: ${data.weather[0].main}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬 Wind: ${data.wind.speed} m/s</p>
    `;

    cityInput.value = '';

  } catch (err) {
    output.innerHTML = `<p style="color:red;">${err.message}</p>`;
  }
});