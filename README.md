# Weather App 🌦️

## Overview

This project is a simple **Weather Web Application** that allows users
to check the current weather conditions of any city. The application
fetches real-time weather data using the **OpenWeatherMap API** and
displays important weather information such as temperature, humidity,
wind speed, and weather description.

The project is built using **HTML, CSS, and JavaScript** and is
designed to be simple, clean, and easy to use.

------------------------------------------------------------------------

## Features

-   Search weather by entering a city name
-   Displays real-time weather information
-   Shows:
    -   City Name
    -   Weather Description
    -   Temperature (°C)
    -   Humidity (%)
    -   Wind Speed
-   Error message if the city is not found
-   Press **Enter key** to search quickly
-   Clean and minimal user interface

------------------------------------------------------------------------

## Technologies Used

This project uses the following technologies:

-   **HTML5** -- For structuring the webpage
-   **CSS3** -- For styling and layout
-   **JavaScript (Vanilla JS)** -- For handling logic and API requests
-   **OpenWeatherMap API** -- For retrieving weather data

------------------------------------------------------------------------

## Project Structure

weather-app/ 
│ 
├── index.html \# Main HTML file containing the UI structure 
├── style.css \# Styles for layout and design 
├── script.js \#JavaScript logic and API integration 
└── README.md \# Project documentation

------------------------------------------------------------------------

## How the Application Works

1.  The user enters the name of a city in the input field.
2.  When the **Search** button is clicked or the **Enter key** is
    pressed:
    -   A request is sent to the **OpenWeatherMap API**.
3.  The API returns weather data in JSON format.
4.  The JavaScript code processes the data and displays:
    -   City name
    -   Weather description
    -   Temperature
    -   Humidity
    -   Wind speed
5.  If the city name is invalid, an error message is displayed.

------------------------------------------------------------------------

## Installation and Setup

Follow these steps to run the project locally:

### 1. Clone the repository

git clone https://github.com/DebashisX1/Weather-monitor

### 2. Navigate to the project folder

cd weather-app

### 3. Open the project

Simply open **index.html** in your browser.

No additional installations are required.

------------------------------------------------------------------------

## API Configuration

This project uses the **OpenWeatherMap API**.

If you want to use your own API key:

1.  Visit the OpenWeatherMap website and create an account.
2.  Generate your API key.
3.  Replace the API key inside `script.js`:

const api = "YOUR_API_KEY";

------------------------------------------------------------------------

## Error Handling

The application handles several possible errors:

-   Invalid city name
-   Failed API request
-   Network issues
-   Empty search input

When an error occurs, a clear message is shown to the user.

This project is open-source and free to use for learning and educational
purposes.
