// Check if a string contains another string
function contains(str, substr) {
  // Make sure both inputs are strings
  if (typeof str !== "string" || typeof substr !== "string") {
    return false;
  }

  // If the substring is empty, return false
  if (substr.length === 0) {
    return false;
  }

  
  return str.includes(substr);
}

// Turn a string into uppercase
function toUpper(str) {
  // If input is not a string, return an empty string
  if (typeof str !== "string") {
    return "";
  }

 
  return str.toUpperCase();
}

// Turn a string into lowercase
function toLower(str) {
  // If input is not a string, return an empty string
  if (typeof str !== "string") {
    return "";
  }


  return str.toLowerCase();
}


module.exports = {
  contains,
  toUpper,
  toLower
};