
// Register a listener for the DOMContentLoaded event. This is triggered when the HTML is loaded and the DOM is constructed.
// We are doing this because the script is loaded in the head of the document, so the DOM is not yet constructed when the script is executed.
document.addEventListener("DOMContentLoaded", (_event) => {
    alert("After DOM has loaded");
        // todo: Add code here that updates the HTML, registers event listeners, calls HTTP endpoints, etc.
    initializeApp();
  });
  
  function initializeApp() {
    const root = document.getElementById("root");
    createBaseUI(root);
  }
  
  function createBaseUI(root) {
    const card = document.createElement("div");
    card.className = "card";
    const header = document.createElement("header");

    const cloudIcon = document.createElement("i");
    cloudIcon.className = "fas fa-cloud";
    cloudIcon.style.fontSize = "50px"; 
    cloudIcon.style.color = "#e1d5e7"; 
    cloudIcon.style.margin = "0 auto";
    cloudIcon.style.display = "block";

    const catchphrase = document.createElement("p");
    catchphrase.textContent = "Discover the weather around you!";
    catchphrase.style.fontSize = "1.8rem";
    catchphrase.style.fontWeight = "bold";
    catchphrase.style.color = "#222";
    catchphrase.style.margin = "0";

    header.appendChild(cloudIcon);
    header.appendChild(catchphrase);

    header.style.textAlign = "center";
    header.style.marginBottom = "20px";

    card.appendChild(header);

    const searchContainer = document.createElement("div");
    searchContainer.className = "search-container";
    const searchInput = document.createElement("input");
    searchInput.setAttribute("type", "text");
    searchInput.setAttribute("placeholder", "Enter city name...");
    searchContainer.appendChild(searchInput);

    const autocompleteResults = document.createElement("ul");
    autocompleteResults.className = "autocomplete-results";
    searchContainer.appendChild(autocompleteResults);

    card.appendChild(searchContainer);

    const weatherContainer = document.createElement("div");
    weatherContainer.className = "weather-container";
    weatherContainer.innerHTML = `<p>Let's catch some clouds!</p>`;
    card.appendChild(weatherContainer);

    const toggleButton = document.createElement("button");
    toggleButton.textContent = "Change City";
    toggleButton.id = "toggle-button";
    toggleButton.style.display = "none";
    toggleButton.addEventListener("click", () => {
      currentDayIndex=0;
      searchInput.value = "";
      searchContainer.style.display = "block";
      toggleButton.style.display = "none";
      prevButton.style.display = "none";
      nextButton.style.display = "none";
      autocompleteResults.innerHTML = "";
      weatherContainer.innerHTML = "<p>Let's catch some clouds!</p>";
      heartButton.style.display = "none";
      favouritesLabel.style.display = "block";

    });
    card.appendChild(toggleButton);

    const prevButton = document.createElement("button");
    prevButton.textContent = "<";
    prevButton.style.display = "none";
    prevButton.className = "prev-button";
    prevButton.id = "prev-button";

    const nextButton = document.createElement("button");
    nextButton.textContent = ">";
    nextButton.style.display = "none";
    nextButton.className = "next-button";
    nextButton.id = "next-button";

    card.appendChild(prevButton);
    card.appendChild(nextButton);

    root.appendChild(card);

     const favouritesLabel = document.createElement("label");
     favouritesLabel.textContent = "Favourites";
     favouritesLabel.style.display = "block";
     favouritesLabel.style.marginBottom = "8px";
     favouritesLabel.style.position = "absolute";
     favouritesLabel.style.left = "50%"; 
    favouritesLabel.style.transform = "translateX(-50%)";
     favouritesLabel.style.bottom = "30px";
     favouritesLabel.style.cursor = "pointer"; 
     favouritesLabel.style.zIndex = "2"; 

     card.appendChild(favouritesLabel);

     const favouritesDropdown = document.createElement("select");
     favouritesDropdown.id = "favourites-dropdown";
     favouritesDropdown.style.width = "60%"; 
     favouritesDropdown.style.padding = "6px"; 
     favouritesDropdown.style.border = "1px solid #ccc";
     favouritesDropdown.style.borderRadius = "6px"; 
     favouritesDropdown.style.boxShadow = "0 2px 4px rgba(206, 57, 57, 0.1)"; 
     favouritesDropdown.style.backgroundColor = "#f9f9f9";
     favouritesDropdown.style.color = "#333";
     favouritesDropdown.style.fontSize = "0.9rem"; 
     favouritesDropdown.style.transition = "all 0.3s ease"; 
     favouritesDropdown.style.position = "absolute";
     favouritesDropdown.style.left = "50%";
     favouritesDropdown.style.transform = "translateX(-50%)";
     favouritesDropdown.style.bottom = "4px";
     favouritesDropdown.style.zIndex = "1"; 
     favouritesDropdown.style.display = "none"; 
     favouritesDropdown.style.className="favourites-dropdown";

     favouritesDropdown.addEventListener("change", (event) => {
      const selectedCity = event.target.value;
  
      if (selectedCity) {
          console.log("Fetching weather forecast for:", selectedCity);
          fetchWeather(selectedCity, document.querySelector(".weather-container"));
          favouritesDropdown.style.display = "none"; 
          toggleButton.style.display = "block";
          searchContainer.style.display = "none";
          favouritesLabel.style.display = "none";
          nextButton.style.display="inline-block";
      }
  });
    
     const placeholderOption = document.createElement("option");
     placeholderOption.textContent = "Select a city...";
     placeholderOption.color="#d27e70";
     placeholderOption.value = "";
     favouritesDropdown.appendChild(placeholderOption);
 
     card.appendChild(favouritesDropdown);
     favouritesLabel.addEventListener("click", () => {
      const currentDisplay = favouritesDropdown.style.display;
      favouritesDropdown.style.display = currentDisplay === "none" ? "block" : "none";
  });

    const heartButton = document.createElement("button");
    heartButton.textContent = "❤️";
    heartButton.className = "heart-button";
    heartButton.style.position = "absolute";
    heartButton.style.bottom = "30px";
    heartButton.style.right = "30px";
    heartButton.style.fontSize = "24px";
    heartButton.style.background = "transparent";
    heartButton.style.border = "none";
    heartButton.style.cursor = "pointer";
    heartButton.style.zIndex = "10";
    heartButton.style.display = "none";

    card.appendChild(heartButton);

    let favoriteCities = [];
    heartButton.addEventListener("click", () => {
      const currentCity = searchInput.value; 
      if (!currentCity) {
        showNotification("No city selected!");
        return;
      }
    
      if (favoriteCities.includes(currentCity)) {
        showNotification(`${currentCity} is already in your favorites!`);
        return;
      }
    
      favoriteCities.push(currentCity);
    
      const cityOption = document.createElement("option");
      cityOption.textContent = currentCity;
      cityOption.value = currentCity;
      favouritesDropdown.appendChild(cityOption);
    
      showNotification(`${currentCity} has been added to your favorites!`);
    });
    
    searchInput.addEventListener("input", () =>
      handleAutocomplete(searchInput.value, autocompleteResults)
    );

    autocompleteResults.addEventListener("click", (event) => {
      if (event.target.tagName === "LI") {
        console.log("City selected: ", event.target.textContent); 
        searchInput.value = event.target.textContent;

        fetchWeather(event.target.textContent, weatherContainer);

        autocompleteResults.innerHTML = ""; 
        searchContainer.style.display = "none"; 
        toggleButton.style.display = "block"; 

        prevButton.style.display = "none";
        nextButton.style.display = "inline-block";     
        heartButton.style.display = "block";
        favouritesLabel.style.display = "none";
        favouritesDropdown.style.display = "none"; 
   
      }
    });

    prevButton.addEventListener("click", () => {
      if (currentDayIndex > 0) {
        currentDayIndex -= 8;
        updateWeatherDisplay(weatherContainer, currentDayIndex);

        if (currentDayIndex === 0) {
          prevButton.style.display = "none";
        }
        nextButton.style.display = "inline-block"; 
      }
    });

    nextButton.addEventListener("click", () => {
      if (currentDayIndex < forecastData.length - 8) {
        currentDayIndex += 8;
        updateWeatherDisplay(weatherContainer, currentDayIndex);

        if (currentDayIndex >= forecastData.length - 8) {
          nextButton.style.display = "none"; 
        }
        prevButton.style.display = "inline-block"; 
      }
    });

    const spinner = document.createElement("div");
    spinner.className = "spinner"; 
    spinner.style.display = "none"; 
    weatherContainer.appendChild(spinner);

    
  }
  
  let prevButton, nextButton;

  async function handleAutocomplete(query, resultsContainer) {
    if (query.length < 3) {
        resultsContainer.innerHTML = "";
        return;
    }
  
    const apiKey = "5aeee12a490d446597bf1c30155a1278"; 
    const url = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(query)}&apiKey=${apiKey}`;
  
    try {
        const response = await fetch(url);
        const data = await response.json();
  
        if (data.features && data.features.length > 0) {
            resultsContainer.innerHTML = data.features
                .map((feature) => {
                    const city = feature.properties.city || feature.properties.name;
                    const country = feature.properties.country || "Unknown Country";
                    return `<li>${city}, ${country}</li>`;
                })
                .join("");
        } else {
            resultsContainer.innerHTML = "<li>No results found</li>";
        }
    } catch (error) {
        console.error("Error fetching autocomplete suggestions:", error);
    }
  }
  
  async function fetchWeather(city, container) {
    const apiKey = "cddfc2bbf432db110f1fd6044650a3c3"; 
    let url = "";
    if (city) {
        url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
    }

    const spinner = container.querySelector(".spinner");
    container.innerHTML = "fetching the weather";


    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data && data.city) {
        forecastData = data.list; 
        currentDayIndex = 0; 
        updateWeatherDisplay(container, currentDayIndex);

        const backgroundImage = await fetchCityPhoto(city);
        if (backgroundImage) {
          document.body.style.backgroundImage = `url(${backgroundImage})`;
          document.body.style.backgroundSize = "cover"; 
          document.body.style.backgroundPosition = "center"; 

          //pink filter
          const overlay = document.createElement("div");
          overlay.classList.add("background-overlay"); 
          document.body.appendChild(overlay);
        } else {
          document.body.style.backgroundImage = "";
        }


      } else {
        container.innerHTML = "<p>Error fetching weather data.</p>";
      }
    } catch (error) {
      console.error("Error fetching weather data:", error);
      spinner.style.display = "none";
      container.innerHTML =
        "<p>Error fetching weather data. Please try again later.</p>";
    }
  }
  
  function updateWeatherDisplay(container, index) {
    const dayData = forecastData[index];
    const timestamp = dayData.dt;
    const date = new Date(timestamp * 1000);
    const formattedDate = date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    });
  
    container.innerHTML = `
        <h2>${formattedDate}</h2> <!-- Only display the formatted date without the time -->
        <img src="https://openweathermap.org/img/wn/${dayData.weather[0].icon}.png" alt="${dayData.weather[0].description}" />
        <p><strong>Temperature:</strong> ${dayData.main.temp}°C</p>
        <p><strong>Weather:</strong> ${dayData.weather[0].description}</p>
    `;
  }

  async function fetchCityPhoto(city) {
    const apiKey = "sbL0LYChRiOhB5ewz1YFREukCFN6wSHFM6jdZhIwwULyy2gnt4O8Jz2T"; 
    let url = "";
    if (city) {
      url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(city)}&per_page=1`;
    }

    try {
      const response = await fetch(url, {
        headers: {
          Authorization: apiKey, 
        },
      });
      const data = await response.json();

      if (data.photos && data.photos.length > 0) {
        return data.photos[0].src.large; 
      } else {
        console.warn("No images found for city:", city);
        return null; 
      }
    } catch (error) {
      console.error("Error fetching background image:", error);
      return null; 
    }
  }
  
  
  let forecastData = [];
  let currentDayIndex = 0;

  function showNotification(message) {

    let container = document.getElementById("notification-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "notification-container";
        container.style.position = "fixed";
        container.style.top = "20px";
        container.style.right = "20px";
        container.style.zIndex = "9999";
        container.style.display = "flex";
        container.style.flexDirection = "column";
        container.style.gap = "10px";
        document.body.appendChild(container);
    }

    const notification = document.createElement("div");
    notification.className = "notification";
    notification.style.backgroundColor = "#F27059"; 
    notification.style.color = "white";
    notification.style.padding = "15px";
    notification.style.borderRadius = "8px";
    notification.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.2)";
    notification.style.fontSize = "1rem";
    notification.style.display = "flex";
    notification.style.justifyContent = "space-between";
    notification.style.alignItems = "center";
    notification.style.animation = "fade-in-out 4s ease";

    notification.textContent = message;

    const closeButton = document.createElement("button");
    closeButton.className = "notification-close";
    closeButton.innerHTML = "&times;"; 
    closeButton.style.background = "transparent";
    closeButton.style.border = "none";
    closeButton.style.color = "white";
    closeButton.style.fontSize = "1.5rem";
    closeButton.style.cursor = "pointer";

    closeButton.addEventListener("click", () => {
        container.removeChild(notification); 
    });

    notification.appendChild(closeButton);
    container.appendChild(notification);

    setTimeout(() => {
        container.removeChild(notification);
    }, 4000);
}
  