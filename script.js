const contactField = document.getElementById("contactField");
const contactError = document.getElementById("contactError");

contactField.addEventListener("input", () => {
    const input = contactField.value.trim();
    const numbers = input.split(',').map(num => num.trim());

    const isValid = numbers.every(num => /^\d{10}$/.test(num));

    if (input === "" || !isValid) {
        contactError.classList.remove("d-none");
    } else {
        contactError.classList.add("d-none");
    }
});

const emailField = document.getElementById("emailField");
const emailError = document.getElementById("emailError");

emailField.addEventListener("input", () => {
    const email = emailField.value.trim();

    // Basic email regex (covers most valid emails)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "" || !emailRegex.test(email)) {
        emailError.classList.remove("d-none");
    } else {
        emailError.classList.add("d-none");
    }
});










function addNewWEField() {
    // Create a new textarea element
    let newNode = document.createElement("textarea");

    // Add classes and attributes
    newNode.classList.add("form-control", "weField", "mt-2");
    newNode.setAttribute("rows", 3);
    newNode.setAttribute("placeholder", "Enter here");

    // Get the parent container
    let weOb = document.getElementById("we");

    // Get the "Add" button container (so we can insert before it)
    let weAddButtonOb = document.getElementById("weAddButton");

    // Insert the new textarea above the button
    if (weOb && weAddButtonOb) {
        weOb.insertBefore(newNode, weAddButtonOb);
    } else {
        console.error("Either #we or #weAddButton is missing in the DOM.");
    }
}

function addNewAQField(){
    let NewNode= document.createElement("textarea");

    NewNode.classList.add("form-control", "aqField", "mt-2");
    NewNode.setAttribute("rows", 3);
    NewNode.setAttribute("placeholder", "Enter here");
    

    let aqOb = document.getElementById("aq");

    let aqAddButtonOb = document.getElementById("aqAddButton");

    if(aqOb && aqAddButtonOb){
        aqOb.insertBefore(NewNode,aqAddButtonOb);
    }
    else{
        console.error("Either #aq or #aqAddButton is missing in the DOM");
    }

}
// hobbies
function addNewHBField(){
    let NewNode= document.createElement("textarea");

    NewNode.classList.add("form-control", "hbField", "mt-2");
    NewNode.setAttribute("rows", 1);
    NewNode.setAttribute("placeholder", "Enter here");
    

    let hbOb = document.getElementById("hb");

    let hbAddButtonOb = document.getElementById("hbAddButton");

    if(hbOb && hbAddButtonOb){
        hbOb.insertBefore(NewNode,hbAddButtonOb);
    }
    else{
        console.error("Either #aq or #aqAddButton is missing in the DOM");
    }

}
// skills

function addNewSKField(){
    let NewNode= document.createElement("textarea");

    NewNode.classList.add("form-control", "skField", "mt-2");
    NewNode.setAttribute("rows", 1);
    NewNode.setAttribute("placeholder", "Enter here");
    

    let skOb = document.getElementById("sk");

    let skAddButtonOb = document.getElementById("skAddButton");

    if(skOb && skAddButtonOb){
        skOb.insertBefore(NewNode,skAddButtonOb);
    }
    else{
        console.error("Either #aq or #aqAddButton is missing in the DOM");
    }

}

// generate cv

function generateCV() {
    const nameField = document.getElementById('nameField');
    const nameError = document.getElementById('nameError');
    const imgField = document.getElementById('imgField');
    const imgT = document.getElementById('imgT');
    const imgError = document.getElementById('imgError');

    // Hide errors first
    nameError.classList.add('d-none');
    imgError.classList.add('d-none');

    // Check if name is empty
    if (nameField.value.trim() === '') {
        nameError.classList.remove('d-none');
        return;
    }

    // Check image
    if (imgField.files.length === 0) {
        imgError.textContent = 'Please add a photo to generate CV.';
        imgError.classList.remove('d-none');
        return;
    }

    const file = imgField.files[0];
    const fileType = file.type;
    const validImageTypes = ["image/jpeg", "image/jpg", "image/png"];

    if (!validImageTypes.includes(fileType)) {
        imgError.textContent = 'Only JPG, JPEG, and PNG files are supported.';
        imgError.classList.remove('d-none');
        imgField.value = "";
        return;
    }

    // If valid, show the uploaded image
    const reader = new FileReader();
    reader.onload = function (e) {
        imgT.src = e.target.result;
    };
    reader.readAsDataURL(file);
    















    // Basic Info
    document.getElementById("nameT1").innerHTML = document.getElementById("nameField").value;
    document.getElementById("nameT2").innerHTML = document.getElementById("nameField").value;
    document.getElementById("contactT").innerHTML = document.getElementById("contactField").value;
    document.getElementById("emailT").innerHTML = document.getElementById("emailField").value;
    document.getElementById("addressT").innerHTML = document.getElementById("addressField").value;

    // Social Links
    document.getElementById("fbT").innerHTML = document.getElementById("fbField").value;
    document.getElementById("instaT").innerHTML = document.getElementById("instaField").value;
    document.getElementById("linkedinT").innerHTML = document.getElementById("linkedinField").value;
    document.getElementById("objectiveT").innerHTML=document.getElementById('objectiveField').value;
    // hobbies
    let hbs = document.getElementsByClassName("hbField");
    let hbList = "";
    for (let e of hbs) {
        if (e.value.trim() !== "") {
            hbList += `<li>${e.value.trim()}</li>`;
        }
    }
    
    document.getElementById("hbT").innerHTML = hbList;

    // Work Experience
    let wes = document.getElementsByClassName("weField");
    let weList = "";
    for (let e of wes) {
        if (e.value.trim() !== "") {
            weList += `<li>${e.value.trim()}</li>`;
        }
    }
    document.getElementById("weT").innerHTML = weList;

    // Academic Qualification
    let aqs = document.getElementsByClassName("aqField");
    let aqList = "";
    for (let e of aqs) {
        if (e.value.trim() !== "") {
            aqList += `<li>${e.value.trim()}</li>`;
        }
    }
    document.getElementById("aqT").innerHTML = aqList;

    
    let sks = document.getElementsByClassName("skField");
    let skList = "";
    for (let e of sks) {
        if (e.value.trim() !== "") {
            skList += `<li>${e.value.trim()}</li>`;
        }
    }
    document.getElementById("skT").innerHTML=skList;

    // code for setting image

    
    

    document.getElementById('cv-form').style.display='none';
    document.getElementById('cv-template').style.display='block';

    document.getElementById("footer").style.display = "none";

}

function printCV(){
    alert("Before printing, please uncheck 'Headers and Footers' in the Print dialog for a clean layout.");
    window.print();
}