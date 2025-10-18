attemps=3;
function logincheck() {
    let user = document.getElementById("uid").value;
    let pass = document.getElementById("password").value;

    let correctuser = "admin";
    let correctpass = "1234";

    while (attempts > 0) {
        if (user == correctuser && pass == correctpass) {
            alert("Login Successful. Welcome " + user);
            return;
        } else {
          attempts--;
          if (attempts > 0) {
                alert("Invalid login. You have " + attempts + " attempts left.");
                
            } else {
                alert("Too many attempts. Login disabled.");
                document.getElementById("user").disabled = true;
                document.getElementById("password").disabled = true;
                document.getElementById("login").disabled = true;
                
            }
            break
        }
    }
}



