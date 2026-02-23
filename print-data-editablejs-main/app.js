// function allowDrop(ev) {
//     ev.preventDefault();
// }

// function drag(ev) {
//     ev.dataTransfer.setData("text/plain", ev.target.id);
// }

// function drop(ev) {
//     ev.preventDefault();
//     var data = ev.dataTransfer.getData("text/plain");
//     var draggedElement = document.getElementById(data);
//     if (draggedElement) {
//         var rightDiv = document.querySelector('.right');
//         rightDiv.appendChild(draggedElement.cloneNode(true));
//     }
// }


//  correct also ///////////////////////////////////////////////////////////////////
function allowDrop(ev) {
    ev.preventDefault();
}

function drag(ev) {
    ev.dataTransfer.setData("text/plain", ev.target.id);
}

function drop(ev) {
    ev.preventDefault();
    var data = ev.dataTransfer.getData("text/plain");
    var draggedElement = document.getElementById(data);
    if (draggedElement) {
        var rightDiv = document.querySelector('.right');
        var clonedElement = draggedElement.cloneNode(true);
        rightDiv.appendChild(clonedElement);
        clonedElement.setAttribute('contenteditable', 'true');
    }

    const logoImage = document.querySelector(".right .secondImg");
    logoImage.addEventListener("click", function() {
        const fileInput = document.createElement("input");
        fileInput.type = "file";
        fileInput.accept = "image/*";
        fileInput.style.display = "none";

        fileInput.addEventListener("change", function(event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const newImage = document.createElement("img");
                    newImage.src = e.target.result;
                    newImage.classList.add("image-logo")
                    
                    // console.log(e.target.result)
                    newImage.alt = "User Selected Image";
                    logoImage.parentNode.replaceChild(newImage, logoImage);
                };
                reader.readAsDataURL(file);
            }
        });
        fileInput.click();
    });

}

function handlePrint() {
    var left= document.querySelector('.left')
    left.style.display="none";
    window.print();
}

var printButton = document.querySelector('button');
// printButton.textContent = 'Print';
printButton.style.padding = "10px 25px";
printButton.style.backgroundColor = "black";
printButton.style.color = "white";
// printButton.style.bottom = "0";
printButton.addEventListener('click', handlePrint);
// document.querySelector('.right').appendChild(printButton);










// const logoImage = document.querySelector(".right .secondImg");

    // logoImage.addEventListener("click", function() {
    //     const fileInput = document.createElement("input");
    //     fileInput.type = "file";
    //     fileInput.accept = "image/*";
    //     fileInput.style.display = "none";

    //     fileInput.addEventListener("change", function(event) {
    //         const file = event.target.files[0];
    //         if (file) {
    //             const reader = new FileReader();
    //             reader.onload = function(e) {
    //                 const newImage = document.createElement("img");
    //                 newImage.src = e.target.result;
    //                 // console.log(e.target.result)
    //                 newImage.alt = "User Selected Image";
    //                 logoImage.parentNode.replaceChild(newImage, logoImage);
    //             };
    //             reader.readAsDataURL(file);
    //         }
    //     });
    //     fileInput.click();
    // });



























// const header = document.getElementById("header");
// const droped = document.getElementById('droped');
// const print_btn = document.getElementById('print_btn');
// const input = document.getElementById('input');
// d = '';
// header.addEventListener('dragstart', function (e) {
//     d = e.target.cloneNode(true);
//     droped.addEventListener('dragover', function (e) {
//         e.preventDefault();
//     });
//     droped.addEventListener('drop', function (e) {
//         droped.append(d);

//     })
// })

// droped.setAttribute('contentEditable', true)

// print_btn.addEventListener('click', () => {
//     window.print();

// })
// input.addEventListener('click', function () {
//     ab = document.createElement('input');
//     ab.setAttribute("type", "text")
//     ab.setAttribute("placeholder", "enter Text Here")
//     input.appendChild(droped);
//     document.getElementById('')
// })








