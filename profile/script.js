const token = localStorage.getItem("token");
if (token) {
  const currEmail = JSON.parse(localStorage.getItem("currUser"));
  const currUsersData = JSON.parse(localStorage.getItem("users"));
  const currUserData = currUsersData.find((ele) => {
    return ele.email === currEmail;
  });
  const currName = currUserData.name;

  const showName = document.getElementById("userName");
  showName.textContent = currName;
  const showEmail = document.getElementById("userEmail");
  showEmail.textContent = currEmail;

  const changeName = document.getElementById("updateNameBtn");
  changeName.addEventListener("click", () => {
    const newName = document.getElementById("nameInput");
    let newNameValue = newName.value;
    currUserData.name = newNameValue;
    localStorage.setItem("users", JSON.stringify(currUsersData));
    showName.textContent = newNameValue;
    newName.value = "";
  });

  const updatePass = document.getElementById("updatePasswordBtn");
  updatePass.addEventListener("click", () => {
    let oldPassInput = document.getElementById("oldPassword")
    let oldPass = oldPassInput.value;
    if (currUserData.password === oldPass) {
        let newPassInput = document.getElementById('newPassword');
        let newPass = newPassInput.value;
        let ConfirmPassInput = document.getElementById('confirmPassword');
        let ConfirmPass = ConfirmPassInput.value;

        if(newPass === ConfirmPass){
            currUserData.password = newPass;
            localStorage.setItem('users',JSON.stringify(currUsersData));
            newPassInput.value = '';
            oldPassInput.value = '';
            ConfirmPass.value = '';
        }else{
            alert('Passwords do not match');
            newPass.value = '';
            oldPass.value = '';
            ConfirmPass.value = '';
        }

    } else {
        alert('Old password incorrect');
        oldPass = '';
    }
  });
} else {
  window.location.href = "../login.html";
}

const logOut = document.getElementById('logoutBtn');
logOut.addEventListener('click',()=>{
    localStorage.removeItem('token');
    localStorage.removeItem('currUser');
    window.location.href = '../login.html';
})
