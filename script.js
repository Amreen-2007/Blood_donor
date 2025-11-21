// -------------------------------
//  SAVE DONOR DATA (Registration)
// -------------------------------
document.addEventListener("DOMContentLoaded", () => {

const donorForm = document.getElementById("donerForm");

if (donorForm) {
    donorForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let district = document.getElementById("district").value;
        let blood = document.getElementById("blood").value;
        let name = document.getElementById("name").value;
        let ph = document.getElementById("ph").value;
        let wph = document.getElementById("wph").value;
        let pin = document.getElementById("pincode").value;

        let donorData = { district, blood, name, ph, wph, pin };

        let oldData = JSON.parse(localStorage.getItem("donors")) || [];
        oldData.push(donorData);

        localStorage.setItem("donors", JSON.stringify(oldData));

        alert("Your registration is successful!");
        donorForm.reset();
    });
}



// -------------------------------
//  SEARCH FORM → GO TO donor.html
// -------------------------------
const searchForm = document.getElementById("finder");

if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let sDistrict = document.getElementById("searchDistrict").value;
        let sBlood = document.getElementById("searchBlood").value;

        localStorage.setItem("searchDistrict", sDistrict);
        localStorage.setItem("searchBlood", sBlood);

        window.location.href = "donor.html";
    });
}



// -------------------------------
//  donor.html → Show Matching Donors
// -------------------------------
if (window.location.pathname.includes("donor.html")) {

    let box = document.getElementById("donorContainer");

    let district = localStorage.getItem("searchDistrict");
    let blood = localStorage.getItem("searchBlood");

    let donors = JSON.parse(localStorage.getItem("donors")) || [];

    let matched = donors.filter(d => d.district === district && d.blood === blood);

    if (matched.length === 0) {
        box.innerHTML = `<h2 style="color:red;text-align:center;">No Blood Donor Found</h2>`;
        return;
    }

    matched.forEach(d => {
        let card = document.createElement("div");
        card.className = "donorBox";
        card.innerHTML = `
            <p><b>Name:</b> ${d.name}</p>
            <p><b>Blood Group:</b> ${d.blood}</p>
            <p><b>District:</b> ${d.district}</p>
            <p><b>Contact:</b> ${d.ph}</p>
            <p><b>WhatsApp:</b> ${d.wph}</p>
            <p><b>Pincode:</b> ${d.pin}</p>
        `;
        box.appendChild(card);
    });
}

});

function goToDonor(e) {
    e.preventDefault();

    let d = document.getElementById("searchDistrict").value;
    let b = document.getElementById("searchBlood").value;

    localStorage.setItem("searchDistrict", d);
    localStorage.setItem("searchBlood", b);

    window.location.href = "donor.html";
}