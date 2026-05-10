function checkStatus() {
  let id = document.getElementById("appId").value.trim();
  let dob = document.getElementById("dob").value;

  if (id === "" || dob === "") {
    alert("Please enter Application ID and Date of Birth");
    return;
  }

  let statusList = [
    "Application Submitted",
    "Document Verification",
    "Police Verification",
    "Passport Approved",
    "Passport Delivered"
  ];

  let faceList = [
    "Face Verification Pending",
    "Face Matched Successfully"
  ];

  let deliveryList = [
    "Not Dispatched",
    "In Transit",
    "Out for Delivery",
    "Delivered"
  ];

  let index = Math.floor(Math.random() * statusList.length);

  document.getElementById("status").innerHTML = statusList[index];

  document.getElementById("face").innerHTML =
    "Face Verification: " + faceList[Math.floor(Math.random() * faceList.length)];

  document.getElementById("delivery").innerHTML =
    "Delivery Status: " + deliveryList[Math.floor(Math.random() * deliveryList.length)];

  document.getElementById("bar").style.width = ((index + 1) * 20) + "%";
}

function generateID() {
  document.getElementById("appId").value = "IND1001";
  document.getElementById("dob").value = "2003-06-01";
}