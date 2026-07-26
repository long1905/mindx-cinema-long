function register(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let confirmPassword =
        document.getElementById("confirmPassword").value;


    if(username === "" || password === ""){
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }


    if(password !== confirmPassword){
        alert("Mật khẩu không khớp!");
        return;
    }


    let users =
    JSON.parse(localStorage.getItem("users")) || [];


    let checkUser =
    users.find(user => user.username === username);


    if(checkUser){
        alert("Tên tài khoản đã tồn tại!");
        return;
    }


    users.push({
        username:username,
        password:password
    });


    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );


    alert("Đăng ký thành công!");

    window.location.href = "login.html";

}