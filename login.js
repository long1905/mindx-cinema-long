function login(){

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;


    let users =
    JSON.parse(localStorage.getItem("users")) || [];


    let user = users.find(
        item =>
        item.username === username &&
        item.password === password
    );


    if(user){

        alert("Đăng nhập thành công!");

        // lưu người dùng hiện tại
        localStorage.setItem(
            "currentUser",
            username
        );

        // chuyển trang
        // window.location.href = "index.html";

    }else{

        alert("Sai tài khoản hoặc mật khẩu!");

    }

}