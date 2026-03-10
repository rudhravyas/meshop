const loginForm = document.getElementById("login");
loginForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    const email = document.getElementById('logEmail').value;
    const pass = document.getElementById('logPass').value;

    const userData = localStorage.getItem('users');
    const wrongInfo = document.getElementById('wrongCred');
    if(!userData){
        wrongInfo.innerText = "No Records Found!!!";
        return;
    }

    const userInfo = JSON.parse(userData);

    let matchedUser = userInfo.find(user => user.email === email && user.password === pass);
    if(matchedUser){
        const token = Date.now();
        localStorage.setItem('token',token);
        const currUser = JSON.stringify(matchedUser.email);
        localStorage.setItem('currUser',currUser);
        window.location.href = '/shop/index.html';
    }else{
        wrongInfo.innerText = "Wrong Login Credentials!!!";
    }
})
