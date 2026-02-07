function loginValidation()
{

    var username=document.getElementById('user').value;
    var password=document.getElementById('password').value;
    if(username==""||password=="")
    {
        alert("enter the data first")
    }
    else
    {
        window.location.href="indexn.html";
    }
}