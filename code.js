function tear_down_grid() {
    const container_div = document.querySelector("#container");
    while (container_div.hasChildNodes()) {
        container_div.removeChild(container_div.firstChild);
        console.log(container_div.childNodes);
    }
}

function setup_grid(divisions) {
    tear_down_grid();
    const container_div = document.querySelector("#container");
    for (i = 0; i < divisions; i++) {
        const row_div = document.createElement("div");
        row_div.classList.add("row");
        row_div.style["height"] = `${100 / divisions}%`;
        for (j = 0; j < divisions; j++) {
            const square_div = document.createElement("div");
            square_div.classList.add("square");
            square_div.style["width"] = `${100 / divisions}%`;
            square_div.addEventListener("mouseenter", (e) => {
                e.target.style["background-color"] = "black";
            });
            row_div.appendChild(square_div);
        }
        container_div.appendChild(row_div);
    }
}

function setup_button() {
    const btn = document.querySelector("#btn");
    btn.addEventListener("click", (e) => (prompt_new_resolution()));
}

function prompt_new_resolution() {
    let res = -1;
    do {
        res = Number.parseInt(prompt("Enter new resolution (width * height):"));
    } while (res < 1 || res > 100);
    setup_grid(res);
}

setup_grid(16);
setup_button();
