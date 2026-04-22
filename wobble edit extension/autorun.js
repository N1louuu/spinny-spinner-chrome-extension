

function getRndInteger(min, max) {
    return Math.floor(Math.random() * (max - min + 1) ) + min;
  }



function wobble() {
    // var link = document.createElement('link');
    // link.setAttribute('rel', 'stylesheet');
    // link.setAttribute('href', 'css.css');
    // document.head.appendChild(link);

    var spintypes = getRndInteger(1, 5)

    var styleStr = ""
    var spinanims = []

    styleStr = `@keyframes wobble {
        0%   { transform: rotate(0deg) translateX(0); }

        6,25%  { transform: rotate(-12deg) translateX(-8px); }
        12.5%  { transform: rotate(10deg) translateX(7px); }
        18.75%  { transform: rotate(-9deg) translateX(-6px); }
        25%  { transform: rotate(7deg) translateX(5px); }
        31.25%  { transform: rotate(-6deg) translateX(-4px); }
      
        37.5%  { transform: rotate(4deg) translateX(3px); }
        43.75%  { transform: rotate(-3deg) translateX(-2px); }

        50%  { transform: rotate(4deg) translateX(3px); }
        56.25%  { transform: rotate(-3deg) translateX(-2px); }

        62.5%  { transform: rotate(2deg) translateX(1px); }
        68.75%  { transform: rotate(-1deg) translateX(-0.5px); }

        75%  { transform: rotate(1deg) translateX(0.5px); }

        81.25%  { transform: rotate(-1deg) translateX(-0.5px); }
      
        87.5%  { transform: rotate(0.1deg) translateX(0.2px); }

        93.75%  { transform: rotate(-0.1deg) translateX(-0.2px); }

        100% { transform: rotate(0deg) translateX(0); }
      }
      `

    var all_targets = ['div', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'a', 'img', 'button', 'form', 'input', 'body', 'b', 'i', 'u', 'sub', 'section', 'main', 'article', 'nav', 'header', 'footer', 'span']

    for (let i = 0; i < all_targets.length; i++) {
        var random_target = all_targets[i]
        styleStr += `${random_target} {
        animation: wobble ${getRndInteger(1, 18)*0.1}s ease-in-out;
        }
        `   
    }

    var style = document.createElement('style');
    style.innerHTML += styleStr

    console.log(style.innerHTML)
    document.head.appendChild(style);
}

chrome.storage.local.get(["enabled"], (result) => {
    if (!result.enabled) {
      return; // extension is OFF
    }
  
    console.log("START")
    wobble()
});
