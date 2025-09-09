async function getWeather() {
  const city = document.getElementById('city').value.trim(); // إزالة المسافات الزائدة
  const apiKey = '8f357eb032f04c79be6173446253001'; // من موقع WeatherAPI
  const url = `https://api.weatherapi.com/v1/current.json?q=${encodeURIComponent(city)}&key=${apiKey}`;

  try {
      const response = await fetch(url);

      // طباعة الاستجابة في وحدة التحكم للتحقق من حالتها
      console.log(response);

      // تحقق من حالة الاستجابة
      if (!response.ok) {
          throw new Error(`City not found. Response status: ${response.status}`);
      }

      const data = await response.json();
      
      // تحقق من البيانات
      if (data.error) {
          throw new Error(`Error: ${data.error.message}`);
      }

      // عرض البيانات
      document.getElementById('city-name').textContent = data.location.name;
      document.getElementById('temperature').textContent = `Temperature: ${data.current.temp_c}°C`;
      document.getElementById('description').textContent = `Weather: ${data.current.condition.text}`;
      document.getElementById('weather').style.display = 'block';

  } catch (error) {
      console.error(error); // طباعة الخطأ في وحدة التحكم
      alert(error.message); // عرض رسالة الخطأ للمستخدم
  }
}

