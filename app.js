const form = document.getElementById("form")
const formInput = document.querySelector(".form_input")
const formList = document.querySelector(".form_list")

form.addEventListener("submit", (e) => {
    e.preventDefault()


    if (formInput.value.trim().length === 0) {
        formInput.value = ""
        return
    }

    const formItem = document.createElement("li");
    formItem.className = "form_item"
    // formItem.classList.add("form_item")
    formItem.innerHTML = `
    ${formInput.value.trim().length > 25 ? `${formInput.value.trim().slice(0, 25)}...` : formInput.value.trim()}
    <div class="form_list_control">
        <button id="form_item_delete_btn" type="button">O'chirish</button>
        <button id="form_item_save_btn" type="button">Bajarildi</button>
    </div>
    `
    formList.appendChild(formItem)
    // formList.append(formItem)

    formInput.value = ""
})

// preventDefault() - doim form da addEventListener bo'lganda ishlatiladi va vazifasi formni jo'natishni oldini oladi va sahifa yangilanib ketmaydi

// Event
// submit

// Dom Manipulation
// createElement - javascriptda yangi html element yaratish uchun ishlatiladi
// appendChild - javascriptda yaratilgan html elementni htmlga 1ta elementni qayta yuborish uchun ishlatiladi
// append - javascriptda yaratilgan html elementni htmlga 1 nechta elementni qayta yuborish uchun ishlatiladi
// className - javascriptda html elementga class berish, bunda shunchaki class tenglab qo'yiladi
// classList - javascriptda html elementga metod orqali class berish
