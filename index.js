const form = document.getElementById("form")
const formInput = document.querySelector(".form_input")
const formList = document.querySelector(".form_list")
const emptyItem = document.querySelector(".empty_item")

let todos = []
let count = 1;

readTodos()

function readTodos() {
    if (!todos.length) {
        emptyItem.style.display = "block"
        return
    }
    emptyItem.style.display = "none"

    todos.forEach((todo) => {
        if (document.getElementById(todo.id)) {
            return
        }

        const listItem = document.createElement("li")
        listItem.className = "form_item"
        listItem.id = todo.id

        listItem.innerHTML = `
        ${todo.title.length > 25 ? `${todo.title.slice(0, 25)}...` : todo.title}
        <div class="form_list_control">
            <button class="form_item_delete_btn" type="button">O'chirish</button>
            <button class="form_item_save_btn" type="button">Bajarildi</button>
        </div>`

        const deleteTodoBtn = listItem.querySelector(".form_item_delete_btn")
        deleteTodoBtn.addEventListener("click", () => deleteTodo(todo.id))

        const doneTodoBtn = listItem.querySelector(".form_item_save_btn")
        doneTodoBtn.addEventListener("click", () => doneTodo(todo.id))

        formList.appendChild(listItem)
    })
}


form.addEventListener("submit", createTodo)

function createTodo(e) {
    e.preventDefault()

    if (formInput.value.trim().length === 0) {
        formInput.value = ""
        return
    }

    let newTodo = {
        id: `item-${count++}`,
        title: formInput.value.trim(),
        isDone: false
    }

    todos.push(newTodo)

    readTodos()

    formInput.value = ""
}

function deleteTodo(todoId) {
    const elementToRemove = document.getElementById(todoId)
    if (elementToRemove) {
        elementToRemove.remove()
    }

    todos = todos.filter(todo => todo.id !== todoId)

    if (!todos.length) {
        emptyItem.style.display = "block"
    }
}

function doneTodo(todoId) {
    const todo = todos.find(todo => todo.id === todoId)
    if (todo) {
        todo.isDone = !todo.isDone
    }

    const element = document.getElementById(todoId)
    if (element) {
        if (todo.isDone) {
            element.classList.add("done")
        } else {
            element.classList.remove("done")
        }
    }
}
