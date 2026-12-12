var selector = document.querySelector(".selector_box");
selector.addEventListener('click', () => {
    if (selector.classList.contains("selector_open")) {
        selector.classList.remove("selector_open");
    } else {
        selector.classList.add("selector_open");
    }
});

document.querySelectorAll(".date_input").forEach((element) => {
    element.addEventListener('click', () => {
        document.querySelector(".date").classList.remove("error_shown");
    });
});

var sex = "m";

document.querySelectorAll(".selector_option").forEach((option) => {
    option.addEventListener('click', () => {
        sex = option.id;
        document.querySelector(".selected_text").innerHTML = option.innerHTML;
    });
});

var upload = document.querySelector(".upload");

var imageInput = document.getElementById("uploadInput");

document.querySelectorAll(".input_holder").forEach((element) => {
    var input = element.querySelector(".input");
    input.addEventListener('click', () => {
        element.classList.remove("error_shown");
    });
});

upload.addEventListener('click', () => {
    imageInput.click();
    upload.classList.remove("error_shown");
});

imageInput.addEventListener('change', (event) => {
    var file = imageInput.files[0];
    if (!file) return;
    var previousKey = upload.getAttribute("selected");

    upload.classList.remove("upload_loaded");
    upload.classList.add("upload_loading");
    upload.removeAttribute("selected");

    shrinkImage(file, (dataUrl) => {
        upload.classList.remove("upload_loading");
        if (!dataUrl) {
            upload.classList.add("error_shown");
            return;
        }

        var key = "photo-" + Date.now() + "-" + Math.random().toString(36).slice(2);
        try {
            if (previousKey) localStorage.removeItem(previousKey);
            localStorage.setItem(key, dataUrl);
        } catch (err) {
            console.error("Photo storage failed:", err);
            upload.classList.add("error_shown");
            return;
        }

        upload.classList.remove("error_shown");
        upload.setAttribute("selected", key);
        upload.classList.add("upload_loaded");
        upload.querySelector(".upload_uploaded").src = dataUrl;
    });
});

// Zdjęcia z telefonu są zbyt duże na localStorage, więc zmniejszamy je przed zapisem.
function shrinkImage(file, done) {
    var reader = new FileReader();

    reader.onload = function() {
        var img = new Image();
        img.onload = function() {
            var scale = Math.min(1, 900 / Math.max(img.width, img.height));
            var canvas = document.createElement("canvas");
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
            done(canvas.toDataURL("image/jpeg", 0.8));
        };
        img.onerror = function() { done(null); };
        img.src = reader.result;
    };

    reader.onerror = function() { done(null); };
    reader.readAsDataURL(file);
}

document.querySelector(".go").addEventListener('click', () => {
    var empty = [];
    var params = new URLSearchParams();

    params.set("sex", sex);
    if (!upload.hasAttribute("selected")) {
        empty.push(upload);
        upload.classList.add("error_shown");
    } else {
        params.set("image", upload.getAttribute("selected"));
    }

    var birthday = "";
    var dateEmpty = false;
    document.querySelectorAll(".date_input").forEach((element) => {
        birthday += "." + element.value;
        if (isEmpty(element.value)) dateEmpty = true;
    });
    birthday = birthday.substring(1);

    if (dateEmpty) {
        var dateElement = document.querySelector(".date");
        dateElement.classList.add("error_shown");
        empty.push(dateElement);
    } else {
        params.set("birthday", birthday);
    }

    document.querySelectorAll(".input_holder").forEach((element) => {
        var input = element.querySelector(".input");
        if (isEmpty(input.value)) {
            empty.push(element);
            element.classList.add("error_shown");
        } else {
            params.set(input.id, input.value);
        }
    });

    if (empty.length != 0) {
        empty[0].scrollIntoView();
    } else {
        forwardToId(params);
    }
});

function isEmpty(value) {
    let pattern = /^\s*$/;
    return pattern.test(value);
}

function forwardToId(params) {
    location.href = "/vhsbywatel/id?" + params;
}

var guide = document.querySelector(".guide_holder");
guide.addEventListener('click', () => {
    if (guide.classList.contains("unfolded")) {
        guide.classList.remove("unfolded");
    } else {
        guide.classList.add("unfolded");
    }
});


