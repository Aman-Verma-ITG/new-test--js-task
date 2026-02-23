// //////////////////////////////////////////////////////////////////////v1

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

//         // Clone the dragged section
//         var clonedSection = draggedElement.cloneNode(true);

//         // Check if the cloned section contains an image
//         var imageElement = clonedSection.querySelector('img');

//         if (imageElement) {
//             // Replace image with input file element
//             var inputElement = document.createElement('input');
//             inputElement.type = 'file';
//             inputElement.accept = 'image/*';
//             inputElement.addEventListener('change', function (event) {
//                 // handleImageUpload(event, imageElement);
//             });
//             imageElement.parentNode.replaceChild(inputElement, imageElement);
//         }

//         // Append the cloned section to the right div
//         rightDiv.appendChild(clonedSection);
//     }
// }

// function handleImageUpload(event, imageElement) {
//     var file = event.target.files[0];
//     if (file) {
//         var reader = new FileReader();
//         reader.onload = function (e) {
//             // Create a new image element with the uploaded image
//             var newImageElement = document.createElement('img');
//             newImageElement.src = e.target.result;
//             newImageElement.classList = imageElement.classList;
//             newImageElement.alt = imageElement.alt;
//             newImageElement.title = imageElement.title;

//             // Replace the input file element with the uploaded image
//             imageElement.parentNode.replaceChild(newImageElement, imageElement);
//         };
//         reader.readAsDataURL(file);
//     }
// }
// //////////////////////////////////////////////////////////////////////////////////////////////////////end v1








// //////////////////////////////////////////////////////////////////////////////////////////////////////start v2
/ ////////////////////////////////////////////////////////////////////////////////////////////////// image txt prblm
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

//         // Clone the dragged section
//         var clonedSection = draggedElement.cloneNode(true);

//         // Check if the cloned section contains an image
//         var imageElement = clonedSection.querySelector('img');

//         if (imageElement) {
//             // Replace image with input file element
//             var inputElement = document.createElement('input');
//             inputElement.type = 'file';
//             inputElement.accept = 'image/*';
//             inputElement.addEventListener('change', function (event) {
//                 handleImageUpload(event, imageElement);
//             });
//             imageElement.parentNode.replaceChild(inputElement, imageElement);
//         }

//         // Preserve contenteditable attribute for text elements
//         var textElements = clonedSection.querySelectorAll('[contenteditable="true"]');
//         textElements.forEach(function (element) {
//             element.contentEditable = true;
//         });

//         // Append the cloned section to the right div
//         rightDiv.appendChild(clonedSection);
//     }
// }

// function handleImageUpload(event, imageElement) {
//     var file = event.target.files[0];
//     if (file) {
//         var reader = new FileReader();
//         reader.onload = function (e) {
//             // Create a new image element with the uploaded image
//             var newImageElement = document.createElement('img');
//             newImageElement.src = e.target.result;
//             newImageElement.classList = imageElement.classList;
//             newImageElement.alt = imageElement.alt;
//             newImageElement.title = imageElement.title;

//             // Replace the input file element with the uploaded image
//             imageElement.parentNode.replaceChild(newImageElement, imageElement);
//         };
//         reader.readAsDataURL(file);
//     }
// }
// //////////////////////////////////////////////////////////////////////////////////////////end v2










//  ///////////////////////////////////////////////////////////////////////////////////////v3 start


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

//         // Clone the dragged section
//         var clonedSection = draggedElement.cloneNode(true);

//         // Check if the cloned section contains an image
//         var imageElement = clonedSection.querySelector('img');

//         if (imageElement) {
//             // Replace image with input file element
//             var inputElement = document.createElement('input');
//             inputElement.type = 'file';
//             inputElement.accept = 'image/*';
//             inputElement.addEventListener('change', function (event) {
//                 handleImageUpload(event, imageElement);
//             });
//             imageElement.parentNode.replaceChild(inputElement, imageElement);
//         }

//         // Preserve contenteditable attribute for text elements
//         var textElements = clonedSection.querySelectorAll('[contenteditable="true"]');
//         textElements.forEach(function (element) {
//             element.contentEditable = true;
//         });

//         // Append the cloned section to the right div
//         rightDiv.appendChild(clonedSection);
//     }
// }

// function handleImageUpload(event, imageElement) {
//     var file = event.target.files[0];
//     if (file) {
//         var reader = new FileReader();
//         reader.onload = function (e) {
//             // Create a new image element with the uploaded image
//             var newImageElement = document.createElement('img');
//             newImageElement.src = e.target.result;
//             newImageElement.classList = imageElement.classList;
//             newImageElement.alt = imageElement.alt;
//             newImageElement.title = imageElement.title;

//             // Replace the input file element with the uploaded image
//             imageElement.parentNode.replaceChild(newImageElement, imageElement);
//         };
//         reader.readAsDataURL(file);
//     }
// }
/////////////////////////////////////////////////////////////////////////////////v3  end
















// //////////////////////////////////////////////////////v4 start


// // Function to allow drop event
// function allowDrop(ev) {
//     ev.preventDefault();
// }

// // Function to handle drag event
// function drag(ev) {
//     ev.dataTransfer.setData("text/plain", ev.target.id);
// }

// // Function to handle drop event
// function drop(ev) {
//     ev.preventDefault();
//     var data = ev.dataTransfer.getData("text/plain");
//     var draggedElement = document.getElementById(data);

//     if (draggedElement) {
//         var rightDiv = document.querySelector('.right');

//         // Clone the dragged section
//         var clonedSection = draggedElement.cloneNode(true);

//         // Check if the cloned section contains an image
//         var imageElement = clonedSection.querySelector('img');

//         if (imageElement) {
//             // Replace image with input file element
//             var inputElement = document.createElement('input');
//             inputElement.type = 'file';
//             inputElement.accept = 'image/*';
//             inputElement.addEventListener('change', function (event) {
//                 handleImageUpload(event, imageElement);
//             });
//             imageElement.parentNode.replaceChild(inputElement, imageElement);
//         }

//         // Preserve contenteditable attribute for text elements
//         var textElements = clonedSection.querySelectorAll('[contenteditable="true"]');
//         textElements.forEach(function (element) {
//             element.contentEditable = true;
//         });

//         // Append the cloned section to the right div
//         rightDiv.appendChild(clonedSection);
//     }
// }

// // Function to handle image upload
// function handleImageUpload(event, imageElement) {
//     var file = event.target.files[0];
//     if (file) {
//         var reader = new FileReader();
//         reader.onload = function (e) {
//             // Create a new image element with the uploaded image
//             var newImageElement = document.createElement('img');
//             newImageElement.src = e.target.result;
//             newImageElement.classList = imageElement.classList;
//             newImageElement.alt = imageElement.alt;
//             newImageElement.title = imageElement.title;

//             // Replace the input file element with the uploaded image
//             imageElement.parentNode.replaceChild(newImageElement, imageElement);
//         };
//         reader.readAsDataURL(file);
//     }
// }

// // Function to handle print button click event
// function handlePrint() {
//     window.print();
// }

// // Adding a print button to the right div
// var printButton = document.createElement('button');
// printButton.textContent = 'Print';
// printButton.addEventListener('click', handlePrint);
// document.querySelector('.right').appendChild(printButton);
// //////////////////////////////////////////////////////////////////end v4