

const changeColorButton = document.getElementById('gobutton');



changeColorButton.addEventListener('click', (event) => {
  const color = event.target.value;

  // Query the active tab before injecting the content script
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    // Use the Scripting API to execute a script
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: startSpinning
    });
  });
});



function startSpinning() {
    console.log("HI!!!")
    // var link = document.createElement('link');
    // link.setAttribute('rel', 'stylesheet');
    // link.setAttribute('href', 'css.css');
    // document.head.appendChild(link);

    var style = document.createElement('style');
    style.innerHTML = `
    * {
    transition: 0.2s;
    }
    p:hover {
        transform: scale(1.1);
    }
    h1:hover {
        transform: scale(1.1);
    }
    h2:hover {
        transform: scale(1.1);
    }
    h3:hover {
        transform: scale(1.1);
    }
    h4:hover {
        transform: scale(1.1);
    }
    h5:hover {
        transform: scale(1.1);
    }
    button:hover {
        transform: scale(1.1);
    }
    a:hover {
        transform: scale(1.1);
    }
    `;
    document.head.appendChild(style);
}
