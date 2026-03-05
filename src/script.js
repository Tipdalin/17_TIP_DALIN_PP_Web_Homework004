
//declare elements
const modal = document.getElementById("modal")
const openModal = document.getElementById("openModal")
const cancelBtn = document.getElementById("cancelBtn")
const taskInput = document.getElementById("taskInput")
const addBtn = document.getElementById("addBtn")
const priority = document.querySelectorAll(".priority")
const statuses = document.querySelectorAll(".status")
const taskList = document.getElementById("taskList")

// declare variables
let selectedPriority = "Medium"
let selectedStatus = "To do"
let editTask = null


//open modal
openModal.onclick = () => {
modal.classList.remove("hidden")
}
//close modal
cancelBtn.onclick = () => {
modal.classList.add("hidden")
}

// priority 
priority.forEach(btn => {
btn.onclick = () => {

selectedPriority = btn.innerHTML

}
})

//status
statuses.forEach(btn => {

btn.onclick = () => {

selectedStatus = btn.innerHTML

}
})

// add task
addBtn.onclick = () => {
const taskName = taskInput.value

if(taskName === ""){
alert("Please enter task name!")
return
}


//edit task
if(editTask){

    editTask.children[0].innerText = taskName
    editTask.children[1].innerText = selectedPriority
    editTask.children[2].innerText = selectedStatus

    editTask = null

}else{
    createTask(taskName, selectedPriority, selectedStatus)
}

taskInput.value = ""

modal.classList.add("hidden")

}

// create task function
function createTask(task, priority, status){

const taskItem = document.createElement("div")

    taskItem.className =
    "flex justify-evenly bg-pink-100 text-blue-500 font-bold p-4 rounded-2xl mb-4 items-center"


    taskItem.innerHTML = `

        <div>${task}</div>

        <div class="${getPriorityColor(priority)}">${priority}</div>

        <div class="${getStatusColor(status)}">${status}</div>
        <div class="flex gap-2">

            <button class="edit  text-green-600 px-3 py-1 rounded">
                <i class="fa-regular fa-pen-to-square"></i>
            </button>

            <button class="delete  text-red-500 px-3 py-1 rounded">
                <i class="fa-regular fa-trash-can"></i>
            </button>

        </div>
    `
    taskList.appendChild(taskItem)

    // delete task
    taskItem.querySelector(".delete").onclick = () => {
        alert("Are you sure you want to delete this task?")
        if(!confirm){
            return
        }else{
            taskItem.remove()
        }
    }

    // edit task 
    taskItem.querySelector(".edit").onclick = () => {

        modal.classList.remove("hidden")

        taskInput.value = task
        selectedPriority = priority
        selectedStatus = status

        editTask = taskItem

    }

    
}

function getPriorityColor(priority){

if(priority === "High") return "text-red-600"
if(priority === "Medium") return "text-yellow-600"
if(priority === "Low") return "text-green-600"

return ""

}

function getStatusColor(status){

if(status === "Todo") return "text-blue-400"
if(status === "Progress") return "text-yellow-400"
if(status === "Done") return "text-cyan-400" 
return ""

}