const countryList = [
	"Afghanistan",
	"Albania",
	"Algeria",
	"American Samoa",
	"Andorra",
	"Angola",
	"Anguilla",
	"Antarctica",
	"Antigua and Barbuda",
	"Argentina",
	"Armenia",
	"Aruba",
	"Australia",
	"Austria",
	"Azerbaijan",
	"Bahamas (the)",
	"Bahrain",
	"Bangladesh",
	"Barbados",
	"Belarus",
	"Belgium",
	"Belize",
	"Benin",
	"Bermuda",
	"Bhutan",
	"Bolivia (Plurinational State of)",
	"Bonaire, Sint Eustatius and Saba",
	"Bosnia and Herzegovina",
	"Botswana",
	"Bouvet Island",
	"Brazil",
	"British Indian Ocean Territory (the)",
	"Brunei Darussalam",
	"Bulgaria",
	"Burkina Faso",
	"Burundi",
	"Cabo Verde",
	"Cambodia",
	"Cameroon",
	"Canada",
	"Cayman Islands (the)",
	"Central African Republic (the)",
	"Chad",
	"Chile",
	"China",
	"Christmas Island",
	"Cocos (Keeling) Islands (the)",
	"Colombia",
	"Comoros (the)",
	"Congo (the Democratic Republic of the)",
	"Congo (the)",
	"Cook Islands (the)",
	"Costa Rica",
	"Croatia",
	"Cuba",
	"Curaçao",
	"Cyprus",
	"Czechia",
	"Côte d'Ivoire",
	"Denmark",
	"Djibouti",
	"Dominica",
	"Dominican Republic (the)",
	"Ecuador",
	"Egypt",
	"El Salvador",
	"Equatorial Guinea",
	"Eritrea",
	"Estonia",
	"Eswatini",
	"Ethiopia",
	"Falkland Islands (the) [Malvinas]",
	"Faroe Islands (the)",
	"Fiji",
	"Finland",
	"France",
	"French Guiana",
	"French Polynesia",
	"French Southern Territories (the)",
	"Gabon",
	"Gambia (the)",
	"Georgia",
	"Germany",
	"Ghana",
	"Gibraltar",
	"Greece",
	"Greenland",
	"Grenada",
	"Guadeloupe",
	"Guam",
	"Guatemala",
	"Guernsey",
	"Guinea",
	"Guinea-Bissau",
	"Guyana",
	"Haiti",
	"Heard Island and McDonald Islands",
	"Holy See (the)",
	"Honduras",
	"Hong Kong",
	"Hungary",
	"Iceland",
	"India",
	"Indonesia",
	"Iran (Islamic Republic of)",
	"Iraq",
	"Ireland",
	"Isle of Man",
	"Israel",
	"Italy",
	"Jamaica",
	"Japan",
	"Jersey",
	"Jordan",
	"Kazakhstan",
	"Kenya",
	"Kiribati",
	"Korea (the Democratic People's Republic of)",
	"Korea (the Republic of)",
	"Kuwait",
	"Kyrgyzstan",
	"Lao People's Democratic Republic (the)",
	"Latvia",
	"Lebanon",
	"Lesotho",
	"Liberia",
	"Libya",
	"Liechtenstein",
	"Lithuania",
	"Luxembourg",
	"Macao",
	"Madagascar",
	"Malawi",
	"Malaysia",
	"Maldives",
	"Mali",
	"Malta",
	"Marshall Islands (the)",
	"Martinique",
	"Mauritania",
	"Mauritius",
	"Mayotte",
	"Mexico",
	"Micronesia (Federated States of)",
	"Moldova (the Republic of)",
	"Monaco",
	"Mongolia",
	"Montenegro",
	"Montserrat",
	"Morocco",
	"Mozambique",
	"Myanmar",
	"Namibia",
	"Nauru",
	"Nepal",
	"Netherlands (the)",
	"New Caledonia",
	"New Zealand",
	"Nicaragua",
	"Niger (the)",
	"Nigeria",
	"Niue",
	"Norfolk Island",
	"Northern Mariana Islands (the)",
	"Norway",
	"Oman",
	"Pakistan",
	"Palau",
	"Palestine, State of",
	"Panama",
	"Papua New Guinea",
	"Paraguay",
	"Peru",
	"Philippines (the)",
	"Pitcairn",
	"Poland",
	"Portugal",
	"Puerto Rico",
	"Qatar",
	"Republic of North Macedonia",
	"Romania",
	"Russian Federation (the)",
	"Rwanda",
	"Réunion",
	"Saint Barthélemy",
	"Saint Helena, Ascension and Tristan da Cunha",
	"Saint Kitts and Nevis",
	"Saint Lucia",
	"Saint Martin (French part)",
	"Saint Pierre and Miquelon",
	"Saint Vincent and the Grenadines",
	"Samoa",
	"San Marino",
	"Sao Tome and Principe",
	"Saudi Arabia",
	"Senegal",
	"Serbia",
	"Seychelles",
	"Sierra Leone",
	"Singapore",
	"Sint Maarten (Dutch part)",
	"Slovakia",
	"Slovenia",
	"Solomon Islands",
	"Somalia",
	"South Africa",
	"South Georgia and the South Sandwich Islands",
	"South Sudan",
	"Spain",
	"Sri Lanka",
	"Sudan (the)",
	"Suriname",
	"Svalbard and Jan Mayen",
	"Sweden",
	"Switzerland",
	"Syrian Arab Republic",
	"Taiwan",
	"Tajikistan",
	"Tanzania, United Republic of",
	"Thailand",
	"Timor-Leste",
	"Togo",
	"Tokelau",
	"Tonga",
	"Trinidad and Tobago",
	"Tunisia",
	"Turkey",
	"Turkmenistan",
	"Turks and Caicos Islands (the)",
	"Tuvalu",
	"Uganda",
	"Ukraine",
	"United Arab Emirates (the)",
	"United Kingdom of Great Britain and Northern Ireland (the)",
	"United States Minor Outlying Islands (the)",
	"United States of America (the)",
	"Uruguay",
	"Uzbekistan",
	"Vanuatu",
	"Venezuela (Bolivarian Republic of)",
	"Viet Nam",
	"Virgin Islands (British)",
	"Virgin Islands (U.S.)",
	"Wallis and Futuna",
	"Western Sahara",
	"Yemen",
	"Zambia",
	"Zimbabwe",
	"Åland Islands"
];
// Populate country dropdown

let countrySelect = document.getElementById('Country');
countryList.forEach(country => {
    let option = document.createElement('option');
    option.value = country;
    option.textContent = country;
    countrySelect.appendChild(option);
}); 

//To fill the form and generate card, generates an id card and stores at the img tag with id card_sample       


let form = document.querySelector('form');
let cardSample = document.getElementById('card_sample');

form.addEventListener('submit', function(event) { 
    event.preventDefault();

    let firstName = document.getElementById('fname').value;
    let lastName = document.getElementById('lname').value;
    let gender = document.getElementById('Gender').value;
    let dob = document.getElementById('Date').value;
    let address = document.getElementById('Address').value;
    let country = document.getElementById('Country').value;
    let telephone = document.getElementById('tel').value;
    let imageUpload = document.getElementById('photo').files[0];

    let fullName = firstName + ' ' + lastName;

    // Create a canvas to draw the ID card

    let canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 250;
    let ctx = canvas.getContext('2d');

    // Draw background

    ctx.fillStyle = '#74D4FF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw shadow background

    ctx.fillStyle = 'rgba(255, 165, 0, 1)'; // semi-transparent black
    ctx.fillRect(10, 10, canvas.width - 20, canvas.height - 20);

    // Draw text

    ctx.fillStyle = '#000';
    ctx.font = '16px calibri';
    ctx.fillText(`Full Name: ${fullName}`, 20, 50);
    ctx.fillText(`Gender: ${gender}`, 20, 80);
    ctx.fillText(`Date of Birth: ${dob}`, 20, 110);
    ctx.fillText(`Address: ${address}`, 20, 140);
    ctx.fillText(`Country: ${country}`, 20, 170);
    ctx.fillText(`Telephone: ${telephone}`, 20, 200);

    // Draw uploaded image

    if (imageUpload) {
        let reader = new FileReader();
        reader.onload = function(e) {
            let img = new Image();
            img.onload = function() {
                ctx.drawImage(img, 270, 30, 100, 100);
                cardSample.src = canvas.toDataURL('image/png');
            }
            img.src = e.target.result;
        }
        reader.readAsDataURL(imageUpload);
    } else {
        cardSample.src = canvas.toDataURL('image/png');
    }
});  

//using local storage to store generated card sample and retrieve it when the page is reloaded on the id - cardStoreCanvas one after another. 


// Save cardSample.src to localStorage when "Save Card" button is clicked

document.getElementById('save-card-btn').addEventListener('click', function() {
    let cardSample = document.getElementById('card_sample');
    if (cardSample.src) {
        
        // Get existing cards or create a new array

        let cards = JSON.parse(localStorage.getItem('generatedCards')) || [];

        // Add the new card src

        cards.push(cardSample.src);

        // Save back to localStorage

        localStorage.setItem('generatedCards', JSON.stringify(cards));
        alert('Card saved!');
    } else {
        alert('No card to save!');
    }
});

// On page load, retrieve saved cards and display them on canvases

window.onload = function() {
    let cards = JSON.parse(localStorage.getItem('generatedCards')) || [];
    let canvases = document.querySelectorAll('#cardStoreCanvas');
    cards.forEach((src, i) => {
        if (canvases[i]) {
            let ctx = canvases[i].getContext('2d');
            let img = new Image();
            img.onload = function() {
                ctx.clearRect(0, 0, canvases[i].width, canvases[i].height);
                ctx.drawImage(img, 0, 0, canvases[i].width, canvases[i].height);
            }
            img.src = src;
        }
    });
}









