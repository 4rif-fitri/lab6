let inpName;
let inpMatrik;
let inpPass;
let inpLabTest;
let inpProject;
let inpFinal;

let avgStudent;
let grade;
let status;

let no = 0;

document.addEventListener("submit", (e) => {
  e.preventDefault();
  inpName = document.querySelector("#inpName").value;
  inpMatrik = document.querySelector("#inpMatriknumber").value;
  inpPass = parseFloat(document.querySelector("#inpPass").value);
  inpLabTest = parseFloat(document.querySelector("#inpLabTest").value);
  inpProject = parseFloat(document.querySelector("#inpProject").value);
  inpFinal = parseFloat(document.querySelector("#inpFinal").value);

  let sum = inpPass + inpLabTest + inpProject + inpFinal;
  let avg = sum / 4;
  let grade = "E";
  let status = "Pass"

  if (avg > 80) {
    grade = "A";
  } else if (avg > 60) {
    grade = "C";
  } else if (avg > 40) {
    grade = "D";
  } else if (avg > 0) {
    status = "Fail"
    grade = "E";
  }

  addDate(no+1,inpName,inpMatrik,avg,grade,status);
});

let gatData = () => {
  let data = localStorage.getItem("data");
  if (data == null) {
    return localStorage.setItem("data", []);
  } else {
    return localStorage.getItem("data");
  }
};


let addDate = (noo,inpNamee,inpMatrikk,avgg,gradee,statuss) => {
  let data = 
    {
      no: noo,
      name: inpNamee,
      matric: inpMatrikk,
      avg:avgg,
      grade:gradee,
      status: statuss,
    }

let dataStorage = localStorage.getItem("dataa")

if (dataStorage == null) {
    console.log("add Kosong");
    let storage = localStorage.getItem("dataa") || []
    storage.push(data)
    console.log(storage);
    localStorage.setItem("dataa",[JSON.stringify(storage)])
    
  } else {
    let storage = JSON.parse(localStorage.getItem("dataa"))
    storage.push(data)
    localStorage.setItem("dataa",[JSON.stringify(storage)])
  }


  let table = document.getElementById("table")
  if(document.getElementById("kosong")){
      document.getElementById("kosong").remove()
    }

let DATA = JSON.parse(localStorage.getItem("dataa"))

DATA.forEach(dta => {
    let tr = document.createElement("tr")
    console.log(dta);
    let td1 = document.createElement("td")
    td1.textContent = dta.no 

        let td2 = document.createElement("td")
    td2.textContent = dta.name 

        let td3 = document.createElement("td")
    td3.textContent = dta.avg

        let td4 = document.createElement("td")
    td4.textContent = dta.grade

        let td5 = document.createElement("td")
    td5.textContent = dta.status

            let td6 = document.createElement("td")
    td6.textContent = dta.matric

    let td7 = document.createElement("td")

    let btn1 = document.createElement("button")
    btn1.textContent = "View"
    btn1.classList.add()

    let btn2 = document.createElement("button")
    btn2.textContent = "Delete"

    btn2.classList.add()

    td7.appendChild(btn1)
    td7.appendChild(btn2)

    tr.appendChild(td1)
    tr.appendChild(td2)
    tr.appendChild(td6)
    tr.appendChild(td3)
    tr.appendChild(td4)
    tr.appendChild(td5)
    tr.appendChild(td7)

    document.querySelector("tbody").appendChild(tr)

});

};
