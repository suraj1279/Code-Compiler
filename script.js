let BASE_URL = "https://emkc.org/api/v2/piston/execute"; // Piston public API
let languageSelector = document.querySelector("#languageSelector");
var editor = ace.edit("editor");
let compileBtn = document.querySelector("#compile");
let h2 = document.querySelector("#h2");
let toggleInputBtn = document.querySelector("#toggleInput");
let customInputContainer = document.querySelector("#customInputContainer");
let customInput = document.querySelector("#customInput");

var languageId;
var writtenCode;
var isCustomInputVisible = false;
toggleInputBtn.addEventListener("click", () => {
  isCustomInputVisible = !isCustomInputVisible;
  customInputContainer.style.display = isCustomInputVisible ? "block" : "none";
  toggleInputBtn.textContent = isCustomInputVisible
    ? "Disable Custom Input"
    : "Enable Custom Input";
});

compileBtn.addEventListener("click", function () {
  setLanguageID();
  getCode();
  sendCodeForCompilation();
});

function sendCodeForCompilation() {
  h2.innerHTML = "Compiling ... 📀📀📀";

  fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      language: languageId,
      version: "*", 
      files: [
        {
          name: `main.${getFileExtension(languageId)}`,
          content: writtenCode,
        },
      ],
      stdin: isCustomInputVisible ? customInput.value : "", 
    }),
  })
    .then((res) => res.json())
    .then((response) => {
      console.log(response);
      if (response.run && response.run.output !== undefined) {
        h2.innerHTML = `<pre>${response.run.output}</pre>`;
      } else {
        h2.innerHTML = "Something went wrong.";
      }
    })
    .catch((err) => {
      console.error("Error:", err);
      h2.innerHTML = "Error running code.";
    });
}

function getCode() {
  writtenCode = editor.getValue();
  console.log(writtenCode);
}

function setLanguageID() {
  let selectedLang = languageSelector.value;

  switch (selectedLang) {
    case "Java":
      languageId = "java";
      break;
    case "C":
      languageId = "c";
      break;
    case "C++":
      languageId = "cpp";
      break;
    case "JavaScript":
      languageId = "javascript";
      break;
    case "Python":
      languageId = "python";
      break;
  }
  console.log("Language: " + languageId);
}

function getFileExtension(lang) {
  switch (lang) {
    case "java":
      return "java";
    case "c":
      return "c";
    case "cpp":
      return "cpp";
    case "javascript":
      return "js";
    case "python":
      return "py";
    default:
      return "txt";
  }
}
