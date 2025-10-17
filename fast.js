const input = document.getElementById("input");
const button = document.getElementById("button");
const todolist = document.getElementById("list");

let inputvalue = "";
let data = [];

function addTodo(task){
     const newTodo = {
          id : data.length + 1,
          task : task
     }
     data.push(newTodo);
     renderTodo();

     input.value = "";
}
function renderTodo(){
     todolist.innerHTML = "";
     data.map((todo) => {
          const ptag = document.createElement("p");
          ptag.innerText = `${todo.id} : ${todo.task}`;

          //delet button create and style
          const deleteBtn = document.createElement("button");
          deleteBtn.innerText = " ❌";
          deleteBtn.style.marginLeft = "15px";
          deleteBtn.style.backgroundColor = "transparent";
          deleteBtn.style.color = "red";
          deleteBtn.style.border = "none";
          deleteBtn.style.fontSize = "16px";
          deleteBtn.style.cursor = "pointer";



          deleteBtn.addEventListener("click", () => {
               deleteTodo(todo.id);
          });

          ptag.appendChild(deleteBtn);
          todolist.appendChild(ptag);

     });
};

function deleteTodo(id){
     data = data.filter((todo) => todo.id !== id);
     data = data.map((todo, index) => ({
          id: index + 1,
          task: todo.task
     }));
     renderTodo();
;}

input.addEventListener("change", (e) => {
     inputvalue = e.target.value;
});
button.addEventListener("click", (e) => {
     addTodo(inputvalue);
});