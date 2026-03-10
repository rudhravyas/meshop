
const submitForm = document.getElementById("signUp");
submitForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    const userInput = document.getElementById('uName');
    const userName = userInput.value;
    const userEmail = document.getElementById('uEmail');
    const email = userEmail.value;
    const userPassword = document.getElementById('uPass');
    const password = userPassword.value;
    const userConfirmPassword = document.getElementById('uCPass');
    const confirmPassword = userConfirmPassword.value;

    if(password !== confirmPassword){
        const warn = document.getElementById('pass');
        warn.textContent = "Password do not match !!!";
        return ;
    }

    let userObj = {
        name : userName,
        email : email,
        password : password
    }

    const usersData = JSON.parse(localStorage.getItem('users'));
    if(usersData === null){
        let arr=[];
        arr.push(userObj)
        localStorage.setItem('users' , JSON.stringify(arr));
        window.location.href = "login.html"
    }else{
        if(usersData.find(user => user.email === userObj.email)){
            alert('User already exist');
        }else{
            usersData.push(userObj);
            localStorage.setItem('users', JSON.stringify(usersData));
            window.location.href = "login.html";
        }

    }
})
