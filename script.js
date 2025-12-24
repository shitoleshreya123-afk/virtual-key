const keys = document.querySelectorAll(".key");
const input = document.getElementById("textInput");

keys.forEach(key => {
  // Click Event
  key.addEventListener("click", () => {
    // Remove active state from all keys
    keys.forEach(k => {
      k.classList.remove("active");
      k.style.backgroundColor = "pink"; // reset default color
      k.style.color = "black";
    });

    // Highlight the clicked key
    key.classList.add("active");
    key.style.backgroundColor = "hotpink";
    key.style.color = "black";

    if (key.classList.contains("space")) {
      input.value += " ";
    } 
    else if (key.classList.contains("backspace")) {
      input.value = input.value.slice(0, -1);
    }
    else if (key.classList.contains("enter")) {
      input.value += "\n";
    }
    else if (key.classList.contains("clear")) {
      input.value = "";
    }
    else {
      input.value += key.textContent;
    }
  });

// Mouse down (press effect)
  key.addEventListener("mousedown", () => {
    key.style.backgroundColor = "pink";
    key.style.color = "#000";
  });
  // Reset after mouse up (but keep active)
  key.addEventListener("mouseup", () => {
    if (key.classList.contains("active")) {
      key.style.backgroundColor = "green";
      key.style.color = "#000";
    } else {
      key.style.backgroundColor = "#333";
      key.style.color = "#fff";
    }

  
  });
});