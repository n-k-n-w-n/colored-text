let input1 = document.getElementById("input1");
let text = document.getElementById("text");
let hex = document.getElementById("hex");
let r_text = document.getElementById("r_text");
let g_text = document.getElementById("g_text");
let b_text = document.getElementById("b_text");
let r_range = document.getElementById("r_range");
let g_range = document.getElementById("g_range");
let b_range = document.getElementById("b_range");
let color_preview = document.getElementById("color_preview");
let setColor = document.getElementById("setColor");
let input2 = document.getElementById("input2");
let copy = document.getElementById("copy");

let arr = [];

function rgbToHex(r, g, b) {
    return ("#" + r.toString(16).padStart(2, "0") + g.toString(16).padStart(2, "0") + b.toString(16).padStart(2, "0")).toUpperCase();
}

function updateHex() {
    let r = Number(r_text.value);
    let g = Number(g_text.value);
    let b = Number(b_text.value);
    let str = rgbToHex(r, g, b);

    hex.value = str;
}

function updateColorPreview() {
    let r = Number(r_text.value);
    let g = Number(g_text.value);
    let b = Number(b_text.value);

    color_preview.style.backgroundColor = "rgb(" + r + ", " + g + ", " + b + ")";
}

function updateTextPreview() {
    if (hex.value[0] == "#" && hex.value.length == 7) {
        let str = "";

        for (let i = 0; i < input1.value.length; i++) {
            str = str + '<span style="color: ' + arr[i] + ';">' + input1.value[i] + '</span>';
        }

        if (str == "") {
            str = "&nbsp;";
        }

        text.innerHTML = str;
    }
}

function coloredText() {
    let prevColor;
    let str = "";

    for (let i = 0; i < input1.value.length; i++) {
        if (arr[i] != prevColor && input1.value[i] != " ") {
            str = str + '&lt;/font&gt;&lt;font color="' + arr[i] + '"&gt;';

            prevColor = arr[i];
        }

        str += input1.value[i];
    }

    if (str != "") {
        input2.value = str.slice(13) + "&lt;/font&gt;";
    } else {
        input2.value = "";
    }
}

hex.oninput = function() {
    hex.value = hex.value.slice(0, 7);

    let str = hex.value;

    if (str[0] == "#" && str.length == 7 && !str.includes("-")) {
        let r = parseInt(str.slice(1, 3), 16);
        let g = parseInt(str.slice(3, 5), 16);
        let b = parseInt(str.slice(5, 7), 16);

        if (!isNaN(r) && !isNaN(g) && !isNaN(b)) {
            r_text.value = r;
            r_range.value = r;
            g_text.value = g;
            g_range.value = g;
            b_text.value = b;
            b_range.value = b;

            updateColorPreview();
        }
    }
}

r_text.oninput = function() {
    r_text.value = Math.min(255, Math.max(0, Math.floor(Number(r_text.value))));

    if (isNaN(r_text.value)) {
        r_text.value = "0";
    }

    r_range.value = Number(r_text.value);

    updateHex();
    updateColorPreview();
}

g_text.oninput = function() {
    g_text.value = Math.min(255, Math.max(0, Math.floor(Number(g_text.value))));

    if (isNaN(g_text.value)) {
        g_text.value = "0";
    }

    g_range.value = Number(g_text.value);

    updateHex();
    updateColorPreview();
}

b_text.oninput = function() {
    b_text.value = Math.min(255, Math.max(0, Math.floor(Number(b_text.value))));

    if (isNaN(b_text.value)) {
        b_text.value = "0";
    }

    b_range.value = Number(b_text.value);

    updateHex();
    updateColorPreview();
}

r_range.oninput = function() {
    r_text.value = r_range.value;

    updateHex();
    updateColorPreview();
}

g_range.oninput = function() {
    g_text.value = g_range.value;

    updateHex();
    updateColorPreview();
}

b_range.oninput = function() {
    b_text.value = b_range.value;

    updateHex();
    updateColorPreview();
}

input1.dataset.prevValue = "";
color_preview.style.backgroundColor = "rgb(255, 255, 255)";

input1.oninput = function() {
    let inputLength = input1.value.length - input1.dataset.prevValue.length;
    let inputPos = input1.selectionStart - Math.max(0, inputLength);
    let isErasing = 0;

    if (inputLength < 0) {
        isErasing = 1;
    }

    inputLength = Math.abs(inputLength);

    if (!isErasing) {
        for (let i = 0; i < inputLength; i++) {
            arr.splice(inputPos, 0, "#FFFFFF");
        }
    } else {
        arr.splice(inputPos, inputLength);
    }

    input1.dataset.prevValue = input1.value;

    updateTextPreview();
    coloredText();
}

setColor.onclick = function() {
    let r = Number(r_text.value);
    let g = Number(g_text.value);
    let b = Number(b_text.value);
    let str = rgbToHex(r, g, b);

    for (let i = input1.selectionStart; i < input1.selectionEnd; i++) {
        arr[i] = str;
    }

    updateTextPreview();
    coloredText();
}

copy.onclick = function() {
    input2.select();
    document.execCommand("copy");
}