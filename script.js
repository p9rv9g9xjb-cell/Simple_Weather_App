const temperatureField = document.querySelector('.temp');
const locationField = document.querySelector('.location');
const dateField = document.querySelector('.date');
const conditionField = document.querySelector('.condition');
const searchField = document.querySelector('.search_area');
const form = document.querySelector('form');

form.addEventListener('submit', searchForlocation); 

let target = 'London';
const fetchResults = async (targetLocation) => {
let url = `http://api.weatherapi.com/v1/current.json?key=ef4584c1e9e2431088a151137260705&q=${targetLocation}&aqi=no`;
const response = await fetch(url);
const data = await response.json();
console.log(data);
let locationName = data.location.name;
let time = data.location.localtime;
let temp = data.current.temp_c;
let condition = data.current.condition.text;
updateFields(locationName, time, temp, condition);      
console.log(locationName);
}

function updateFields(locationName, time, temp, condition) {
    let splitDate = time.split(' ')[0];
    let splitTime = time.split(' ')[1];
    let currentDay = getDayName(new Date(splitDate).getDay());
temperatureField.innerText = temp + '°C';
locationField.innerText = locationName;
dateField.innerText = `${currentDay} ${splitDate} ${splitTime}`;
conditionField.innerText = condition;       
}
function searchForlocation(e) {
    e.preventDefault();
    target = searchField.value;
    fetchResults(target);
}

fetchResults(target);

function getDayName(number){
    switch(number){
        case 0:
            return 'Sunday';
        case 1:
            return 'Monday';
        case 2:
            return 'Tuesday';
        case 3:
            return 'Wednesday';
        case 4:
            return 'Thursday';
        case 5:
            return 'Friday';
        case 6:
            return 'Saturday';
    }
}
