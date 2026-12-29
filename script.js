
let parkingSlots = [
    "A1", "A2", "A3", "A4", "A5",
    "B1", "B2", "B3", "B4", "B5"
];

let vehicles = [];

function displaySlots() {
    let output = "";

    parkingSlots.forEach(slot => {
        let occupied = vehicles.some(
            vehicle => vehicle.slot === slot
        );

        output += `
            <div class="slot ${occupied ? 'occupied' : ''}">
                ${slot}
                <p>${occupied ? 'Occupied' : 'Available'}</p>
            </div>
        `;
    });

    document.getElementById("slots").innerHTML = output;
}

function registerVehicle() {

    let owner = document.getElementById("owner").value.trim();
    let number = document.getElementById("vehicle").value.trim().toUpperCase();
    let type = document.getElementById("type").value;

    if (!owner || !number) {
        alert("Please enter all details");
        return;
    }

    if (vehicles.some(v => v.number === number)) {
        alert("Vehicle already registered");
        return;
    }

    let availableSlot = parkingSlots.find(slot =>
        !vehicles.some(v => v.slot === slot)
    );

    if (!availableSlot) {
        alert("Parking is full!");
        return;
    }

    vehicles.push({
        owner: owner,
        number: number,
        type: type,
        slot: availableSlot
    });

    displayVehicles();
    displaySlots();

    document.getElementById("owner").value = "";
    document.getElementById("vehicle").value = "";

    alert("Vehicle registered! Slot: " + availableSlot);
}

function displayVehicles() {

    let output = "";

    vehicles.forEach((v, index) => {

        output += `
        <tr>
            <td>${v.owner}</td>
            <td>${v.number}</td>
            <td>${v.type}</td>
            <td>${v.slot}</td>
            <td>
                <button onclick="removeVehicle(${index})">
                    Vehicle Exit
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById("vehicleList").innerHTML = output;
}

function removeVehicle(index) {
    let removed = vehicles.splice(index, 1);

    alert(removed[0].number + " parking completed!");

    displayVehicles();
    displaySlots();
}

displaySlots();
displayVehicles();
