let no = 0
let globalData = JSON.parse(localStorage.getItem("studentDatas"))

document.getElementById("ClearSavedData").addEventListener("click", e => {
	if(!confirm("Are you sore?"))return

	let tbody = document.querySelector(".table tbody")
	tbody.innerHTML = ""

	let tr = document.createElement("tr")
	tr.classList.add("kosong")

	let td = document.createElement("td")
	td.setAttribute("colspan", 7)
	td.textContent = "No Data Yet"

	tr.appendChild(td)
	tbody.appendChild(tr)

	console.log(tbody);
	

	localStorage.removeItem("studentDatas")

	document.getElementById("countStudent").textContent = 0
	document.getElementById("countPass").textContent = 0
	document.getElementById("classFail").textContent = 0
	document.getElementById("classAvg").textContent = 0
	document.getElementById("heightAvg").textContent = 0
	document.getElementById("lowAvg").textContent = 0
	document.getElementById("countStudent").textContent = 0

	document.getElementById("stdName").textContent = ""
	document.getElementById("stdMactic").textContent = ""
	document.getElementById("stdAss").textContent = ""
	document.getElementById("stdLabtest").textContent = ""
	document.getElementById("stdProject").textContent = ""
	document.getElementById("stdAverage").textContent = ""
	document.getElementById("stdGrade").textContent = ""
	document.getElementById("stdStatus").textContent = ""
})

document.getElementById("status").addEventListener("change", e =>{

	document.getElementById("searchBox").value = null


	globalData = JSON.parse(localStorage.getItem("studentDatas"))
	console.log(globalData);
	console.log(e.target.value);
	
	let dats = globalData.filter(data => data.status == e.target.value)
	console.log(dats);

	renderTable(dats)
	
})

document.addEventListener("submit", e => {
	e.preventDefault()
	let datas = e.target.querySelectorAll("input")
	let isValid = true;

	for (let data of datas){
		if (data.value.trim() == ""){
			data.focus()
			isValid = false;
			break
		}
	}

	if(!isValid) return
	let grade = "E";
	let status = "Fail"
	let validateData = []
	datas.forEach(data => validateData.push(data.value) );
	let sum = parseFloat(validateData[2]) + parseFloat(validateData[3]) + parseFloat(validateData[4]) + parseFloat(validateData[5])
	let average = sum / 4  

	if (average > 80) grade = "A"
	else if (average > 70) grade = "B"
	else if (average > 60) grade = "C"
	else if (average > 50) grade = "D"
	else grade = "F"

	status = (average > 50) ? "PASS" : "FAIL"

	no++

	addData(
		no, 
		validateData[0], 
		validateData[1], 
		average, 
		grade, 
		status,
		parseFloat(validateData[2]),
		parseFloat(validateData[3]),
		parseFloat(validateData[4]),
		parseFloat(validateData[5]),
		sum
	)
	
})

let addData = (no,name,matric,average,grade,status,ass,labtest,project,finalExam,sum) => {
	let datas = JSON.parse(localStorage.getItem("studentDatas")) || []
	let indexPass = datas.length > 0 ? datas[datas.length-1].no + 1 : 1

	let student = {
		no: indexPass,
		name:name,
		matric:matric,
		average:average,
		grade:grade,
		status:status,
		ass:ass,
		labtest:labtest,
		project:project,
		finalExam:finalExam,
		sum:sum
	}
	// console.log(student);
	

	datas.push(student)
	localStorage.setItem("studentDatas", JSON.stringify(datas))

	renderTable([])
	renderStatistics()
}

let deleteStudent = e => {
	let idx = e.target.dataset.id
	let datas = JSON.parse(localStorage.getItem("studentDatas"))

	// console.log(datas);
	let updateData = datas.filter(data => data.no != idx)
	// console.log(updateData);

	localStorage.removeItem("studentDatas")
	localStorage.setItem("studentDatas", JSON.stringify(updateData))
	renderTable([])
	renderStatistics()
}

let showStudent = e =>{
	let idx = e.target.dataset.id
	let datas = JSON.parse(localStorage.getItem("studentDatas"))
	
	datas.forEach(data => {
		if (idx == data.no){
			document.getElementById("stdName").textContent = data.name
			document.getElementById("stdMactic").textContent = data.matric
			document.getElementById("stdAss").textContent = data.ass
			document.getElementById("stdLabtest").textContent = data.labtest
			document.getElementById("stdProject").textContent = data.project
			document.getElementById("stdAverage").textContent = data.average
			document.getElementById("stdGrade").textContent = data.grade
			document.getElementById("stdStatus").textContent = data.status 
		}
	})
	
}

let renderTable = (dt) => {
	if (document.querySelector('.kosong') != null) {
		document.querySelector('.kosong').remove()
	}
	
	let tbody = document.querySelector(".table tbody")
	tbody.innerHTML = "" 
	let datas

	if (dt.length > 0){
		datas = dt
	}else{
		datas = JSON.parse(localStorage.getItem("studentDatas")) || []
	}

	if (datas.length == 0){
		let tbody = document.querySelector(".table tbody")
		tbody.innerHTML = ""

		let tr = document.createElement("tr")
		tr.classList.add("kosong")

		let td = document.createElement("td")
		td.setAttribute("colspan", 7)
		td.textContent = "No Data Yet"

		tr.appendChild(td)
		tbody.appendChild(tr)

		return
	}

	datas.forEach(data => {
		let tr = document.createElement("tr")
		
		let td1 = document.createElement("td")
		let td2 = document.createElement("td")
		let td3 = document.createElement("td")
		let td4 = document.createElement("td")
		let td5 = document.createElement("td")
		let td6 = document.createElement("td")
		let td7 = document.createElement("td")
		
		let btn1 = document.createElement("button")
		btn1.dataset.id = data.no
		btn1.classList.add("submit")
		btn1.textContent = "Show"
		btn1.addEventListener("click", showStudent)
		let btn2 = document.createElement("button")
		btn2.dataset.id = data.no
		btn2.classList.add("red")
		btn2.textContent = "Delete"
		btn2.addEventListener("click", deleteStudent)

		td1.textContent = data.no
		td2.textContent = data.name
		td3.textContent = data.matric
		td4.textContent = data.average
		td5.textContent = data.status
		td7.textContent = data.grade

		td6.appendChild(btn1)
		td6.appendChild(btn2)

		tr.appendChild(td1)
		tr.appendChild(td2)
		tr.appendChild(td3)
		tr.appendChild(td4)
		tr.appendChild(td7)
		tr.appendChild(td5)
		tr.appendChild(td6)
		
		tbody.appendChild(tr)
		HighlightTopStudent()
	});
	
}
let renderStatistics = () => {
	datas = JSON.parse(localStorage.getItem("studentDatas")) || []
	console.log(datas);

	document.getElementById("countStudent").textContent = datas.length
	document.getElementById("countPass").textContent = (datas.filter(data => data.status == "PASS")).length
	document.getElementById("classFail").textContent = (datas.filter(data => data.status == "FAIL")).length
	document.getElementById("classAvg").textContent = (datas.reduce((acc, data) => acc + data.average, 0) / datas.length).toFixed(2)
	document.getElementById("heightAvg").textContent = Math.max(...datas.map(data => data.average))
	document.getElementById("lowAvg").textContent = Math.min(...datas.map(data => data.average))
}
let HighlightTopStudent = () => {
	let trs = document.querySelectorAll(".table tbody > tr")

	if (trs.length === 0) return
	if (trs[0].classList.contains("kosong")) return

	let max = -Infinity
	let maxRow = null

	trs.forEach(tr => {
		let avg = parseFloat(tr.querySelectorAll("td")[3].textContent)

		if (avg > max) {
			max = avg
			maxRow = tr
		}
	})

	trs.forEach(tr => tr.classList.remove("highlight"))

	if (maxRow) {
		maxRow.classList.add("highlight")
	}
}


document.getElementById("searchBox").addEventListener("input", function () {
	let keyword = this.value.toLowerCase()
	let rows = document.querySelectorAll(".table tbody tr")

	rows.forEach(row => {
		let name = row.querySelectorAll("td")[1].textContent.toLowerCase()
		let matric = row.querySelectorAll("td")[2].textContent.toLowerCase()

		if (name.includes(keyword) || matric.includes(keyword)) {
			row.style.display = ""
		} else {
			row.style.display = "none"
		}
	})
})
HighlightTopStudent()
renderStatistics()
renderTable([])