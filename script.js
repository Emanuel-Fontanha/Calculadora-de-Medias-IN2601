function add_grade_to_grades(grades) {

    let grade = document.querySelector("#grade-input").value.replace(',', '.')
    let isOk = true

    if (grade == "") {
        alert("Por favor, insira uma nota.")
        isOk = false
    }
    if (isNaN(grade)) {
        alert("A nota digitada é inválida, por favor, insira uma nota válida.")
        isOk = false
    }
    if (grade > 10 || grade < 0) {
        alert("A nota digitada é inválida, por favor, insira uma nota no intervalo de 0 a 10.")
        isOk = false
    }

    if (isOk) {
        grades.push(parseFloat(grade))
        let i = grades.length
        let history_text = document.createElement("p")
        history_text.innerText = "A nota " + i + " foi " + grade
        document.querySelector("#history").append(history_text)
    }

    document.querySelector("#grade-input").value = ""
}

function compute_final_grade(grades) {
    
    if (grades.length == 0) {
        alert("Por favor, insira no mínimo uma nota.")
    } else {
        let final_grade = 0.0
        for (let i = 0; i < grades.length; i++)
            final_grade += grades[i]
        final_grade = parseFloat((final_grade / grades.length).toFixed(2))
    
        document.querySelector(".average-text").innerText = ("A média é... " + final_grade)
    }
}

let grades = []
let add_btn = document.getElementById("grade-add-btn")
let average_btn = document.getElementById("average-btn")

add_btn.addEventListener("click", ()=> {
    add_grade_to_grades(grades)
})
average_btn.addEventListener("click", ()=> {
    compute_final_grade(grades)
})