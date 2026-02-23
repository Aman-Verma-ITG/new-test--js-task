$(document).ready(function () {
   
    var users = ['user1', 'user2'];
    var currentUser = users[0];
    const queryString = window.location.search;
    console.log(queryString);
    let res = queryString.split("=")[1];
    console.log(res) 
    var align;
    if(res == "User2"){ 
        currentUser=users[1]
        alignright="User2"
    }
    else{
        alignrleft="User2"
    }
    if(res=="User1"){
        currentUser=users[0];
        alignright="User1"
    }
    else{
        align="User1"
    }

   
    function displayMessages() {    
        if(res == "User2" ) {
            var messages = JSON.parse(localStorage.getItem('messages')) || [];
            $('#message-container').empty();
            messages.forEach(function (msg) {
                $('#message-container').append(`<div class="main-d-flex ${msg.username == "user2" ? "right" : "left"}"> <div class="msg-user-box " id=${msg.username} >
                <strong>`+ msg.username + ': </strong>' + msg.message + '</div> </div>');
            });
            $('#message-container').scrollTop($('#message-container')[0].scrollHeight);
        }
            if(res=="User1"){
                var messages = JSON.parse(localStorage.getItem('messages')) || [];
            $('#message-container').empty();
            messages.forEach(function (msg) {
                $('#message-container').append(`<div class="main-d-flex ${msg.username == "user1" ? "right" : "left"}"> <div class="msg-user-box " id=${msg.username} >
                <strong>`+ msg.username + ': </strong>' + msg.message + '</div> </div>');
            });
            $('#message-container').scrollTop($('#message-container')[0].scrollHeight);
            }
    }
         
    function sendMessage(message) {
        var messages = JSON.parse(localStorage.getItem('messages')) || [];
        messages.push({ message: message, username: currentUser });
        localStorage.setItem('messages', JSON.stringify(messages));
        displayMessages();
    }

    displayMessages();

    $('#send-button').click(function () {
        var message = $('#message-input').val();
        sendMessage(message);
        $('#message-input').val('');
    });

    $('#message-input').keypress(function (event) {
        if (event.which == 13) {
            $('#send-button').click();
        }
    });
});




