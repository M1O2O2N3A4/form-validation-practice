let reg_form = document.getElementById("reg_form");
let txt_username = document.getElementById("txt_username");
let txt_email = document.getElementById("txt_email");
let txt_password = document.getElementById("txt_password");
let txt_re_type = document.getElementById("txt_re_type");

let btn_reset = document.getElementById("btn_reset");
let btn_submit = document.getElementById("btn_submit");

let msg_user_name = document.getElementById("msg_user_name");
let msg_email = document.getElementById("msg_email");
let msg_password = document.getElementById("msg_password");
let msg_re_type = document.getElementById("msg_re_type");

reg_form.addEventListener("submit", function (e) {

        if (txt_username.value.trim() === "") {
                msg_user_name.innerText = "username cannot be empty!";
                msg_user_name.style.backgroundColor = "red";
                txt_username.classList.remove("success!");
                txt_username.classList.add("error");
        } else if (txt_username.value.trim().length<10) {
                msg_user_name.innerText = "username must be less than 10 characters!";
                msg_user_name.style.backgroundColor = "red";
                txt_username.classList.remove("success!");
                txt_username.classList.add("error");
        } else {
                txt_username.classList.remove("error!");
                txt_username.classList.add("success");
                msg_user_name.innerText = "";
        }
        //----------------------------------------
        // email validation
        const emailRegex = /^[zA-Z0-9._%+-]+@[a-zA-Z0-9._-]+\.[a-zA-Z]{2,}$/;
        let isEmail = emailRegex.test(txt_email.value)
        if (txt_email.value.trim() === "") {
                msg_email.innerText = "email cannot be empty";
                msg_email.style.background = "red";
                txt_email.classList.remove("success");
                txt_email.classList.add("remove");
        } else if (!isEmail) {
                msg_email.innerText = "email is not in valid format";
                msg_email.style.background = "red";
                txt_email.classList.remove("success");
                txt_email.classList.add("remove");
        } else {
                txt_email.classList.remove("error");
                txt_email.classList.add("success");
                msg_email.innerText = "";
        }
        //----------------------------------
        // password validaion
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/;
        let isPassword=passwordRegex.test(txt_password.value)
        if (txt_password.value.trim() === "") {
                msg_password.innerText = "password cannot be empty!";
                msg_password.style.backgroundColor = "red";
                txt_password.classList.remove("success!");
                txt_password.classList.add("error");
        }else if(txt_password.value.trim().length<8){
                msg_password.innerText ="Password must be at least 8 characters";
                msg_password.style.backgroundColor = "red";
                txt_password.classList.remove("success!");
                txt_password.classList.add("error");
        }
        else if(!isPassword){
                msg_password.innerText ="At least one special character";
                msg_password.style.backgroundColor = "red";
                txt_password.classList.remove("success!");
                txt_password.classList.add("error");
        }
        else {
                txt_password.classList.remove("error!");
                txt_password.classList.add("success");
                msg_password.innerText = "correct password";
        }
        //------------------------------
        // Re-type password validation
        if (txt_re_type.value.trim() === "") {
                msg_re_type.innerText = "Re-write password!";
                msg_re_type.style.backgroundColor = "red";
                txt_re_type.classList.remove("success!");
                txt_re_type.classList.add("error");
        }else if(txt_password.value.trim()===txt_re_type.value.trim()){
                msg_re_type.innerText ="Password must be same";
                msg_re_type.style.backgroundColor = "green";
                txt_re_type.classList.remove("error");
                txt_re_type.classList.add("success");
        }
         else {
                txt_re_type.classList.remove("success");
                txt_re_type.classList.add("error");
                msg_re_type.innerText = "Incorrect password";
        }
        e.preventDefault();
});