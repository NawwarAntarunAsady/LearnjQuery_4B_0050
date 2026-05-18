const inputNama = $("#nama");
const inputEmail = $("#email");
const inputNim = $("#nim");
const btnSimpan = $("#btnSimpanid");

const result = $("#hasiltugas");

btnSimpan.click(function(){
    console.log("hello world")

    let newName = inputNama.val()
    let newEmail = inputEmail.val()
    let newNim = inputNim.val()

    let pName = $("<p></p>")
    pName.html(newName)
    pName.addClass("nama")

    let pEmail = $("<p></p>")
    pEmail.html(newEmail)
    pEmail.addClass("email")

    let pNim = $("<p></p>")
    pNim.html(newNim)
    pNim.addClass("nim")

    result.append(pName)
    result.append(pEmail)
    result.append(pNim)
}) 