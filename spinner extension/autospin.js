
console.log("autospin!")

function getRndInteger(min, max) {
    return Math.floor(Math.random() * (max - min + 1) ) + min;
  }

function startSpinning() {
    // var link = document.createElement('link');
    // link.setAttribute('rel', 'stylesheet');
    // link.setAttribute('href', 'css.css');
    // document.head.appendChild(link);

    var spintypes = getRndInteger(1, 5)

    var styleStr = ""
    var spinanims = []

    for (let spinntype = 0; spinntype < spintypes; spinntype++) {
        var points = getRndInteger(2, 10)
        
        styleStr += `@keyframes spinny${spinntype} {\n`
        spinanims.push(`spinny${spinntype}`)
        
        var prosent = 0
        for (let i = 0; i < points; i++) {

            var x = getRndInteger(-30, 30) * 0.1
            var y = getRndInteger(-30, 30) * 0.1
            var z = getRndInteger(-30, 30) * 0.1
            var deg = getRndInteger(0, 359)
            styleStr += `   ${prosent}% {transform: rotate3d(${x}, ${y}, ${z}, ${deg}deg);}\n`
            
            console.log((100-prosent)/(points-i))
            prosent += getRndInteger(1, (100-prosent)/(points-i))

        }
        styleStr += `}\n`
    }

    var all_targets = ['div', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'a', 'img', 'button', 'form', 'input', 'body', 'b', 'i', 'u', 'sub', 'section', 'main', 'article', 'nav', 'header', 'footer', 'span']
    var targets_amount = getRndInteger(4, 15)

    for (let i = 0; i < targets_amount; i++) {
        var random_target = all_targets[getRndInteger(0, all_targets.length-1)]
        var random_anim = spinanims[getRndInteger(0, spinanims.length-1)]
        styleStr += `${random_target} {
animation: ${random_anim} ${getRndInteger(1, 20)}s infinite;
}`   
    }

    var style = document.createElement('style');
    style.innerHTML += styleStr
//     style.innerHTML += `
// div {
//     transition: 0.2s;
//     animation: spinny0 ${getRndInteger(1, 20)}s infinite;
// }
//     `;
    console.log(style.innerHTML)
    document.head.appendChild(style);
}

startSpinning()

