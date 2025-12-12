//Exercise 3
// Ternary Operator
let lightBulbStatus = "Off";

//Start coding here
lightBulbStatus === "On" || "Off"
  ? lightBulbStatus === "On"
    ? console.log("Light bulb is On.")
    : console.log("Light bulb is Off.")
  : console.log(`Please choose the correct input (On/Off)`);
