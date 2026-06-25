function goToChat(){

    let username =
        document.getElementById("username").value;

    localStorage.setItem(
        "username",
        username
    );

    window.location.href = "second.html";
}