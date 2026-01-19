function openfeature() {
    let elems = document.querySelectorAll(".elem")
    let fullelem = document.querySelectorAll(".fullelem")
    let closebtn = document.querySelectorAll(".fullelem .close")

    elems.forEach(function (elem) {
        elem.addEventListener("click", function () {
            fullelem[elem.id].style.display = "block"
        })
    })

    closebtn.forEach(function (back) {
        back.addEventListener("click", function () {
            fullelem[back.id].style.display = "none"
        })
    })
}
openfeature()



function todo() {
    let currenttask = []

    if (localStorage.getItem('currenttask')) {
        currenttask = JSON.parse(localStorage.getItem('currenttask'))
    }
    else {
        console.log("empty task");

    }

    function rendertask() {
        let alltask = document.querySelector(".alltask")

        let sum = ""
        currenttask.forEach(function (elem, idx) {
            sum = sum + ` <div class="task">
                       <h3>${elem.task}<span class=${elem.imp}>imp</span></h3>
                     <button id=${idx}>Mark as complete</button>
                  </div>`
        })
        alltask.innerHTML = sum

        let markbtn = document.querySelectorAll(".task button")
        markbtn.forEach(function (btn) {
            btn.addEventListener("click", function () {
                currenttask.splice(btn.id, 1)
                rendertask()
            })
        })

    }

    rendertask()

    let form = document.querySelector(".addtask form")
    let forminput = document.querySelector(".addtask form input")
    let formtextarea = document.querySelector(".addtask form textarea")
    let check = document.querySelector(".addtask form #check")

    form.addEventListener("submit", function (e) {
        e.preventDefault()

        currenttask.push({
            task: forminput.value,
            details: formtextarea.value,
            imp: check.checked
        })

        localStorage.setItem('currenttask', JSON.stringify(currenttask))

        rendertask()
        forminput.value = ""
        formtextarea.value = ""
        check.checked = false


    })

}
todo()


function dailyplanning() {

    let dayplanner = document.querySelector(".day-planner")

    let dayplandata = JSON.parse(localStorage.getItem("dayplandata")) || {}
    let hours = Array.from({ length: 18 }, (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`)

    let wholeday = ""
    hours.forEach(function (elem, ind) {
        let saveddata = dayplandata[ind] || ''
        wholeday = wholeday + `<div class="dayplanner-time">
                       <p>${elem}</p>
                       <input id=${ind} type="text" placeholder="..." value=${saveddata}>
                       </div>`
    })

    dayplanner.innerHTML = wholeday
    let dayplaninput = document.querySelectorAll(".dayplanner-time input")


    dayplaninput.forEach(function (elem) {

        elem.addEventListener("input", function () {
            dayplandata[elem.id] = elem.value

            localStorage.setItem('dayplandata', JSON.stringify(dayplandata))

        })
    })

}
dailyplanning()


function motivational() {

    let motivequote = document.querySelector(".motivationalquote h2")
    let motiveauthor = document.querySelector(".motivationalquote h3")


    async function fetchquote() {
        let quote = await fetch("https://motivational-spark-api.vercel.app/api/quotes/random")

        let quotedata = await quote.json()

        motivequote.innerHTML = quotedata.quote
        motiveauthor.innerHTML = quotedata.author


    }

    fetchquote()
}

motivational()


function pomodorotimer() {


    let timer = document.querySelector(".pomotimer h1")
    let startbtn = document.querySelector(".controls .start-timer")
    let pausebtn = document.querySelector(".controls .pause-timer")
    let resetbtn = document.querySelector(".controls .reset-timer")
    let session = document.querySelector(".pomotimer h4")
    let worksession = true
    let totalseconds = 25 * 60
    let timerInterval = null


    function updatetime() {

        let minute = Math.floor(totalseconds / 60)
        let second = totalseconds % 60
        timer.innerHTML = `${String(minute).padStart('2', '0')}:${String(second).padStart('2', '0')}`

    }
    updatetime()


    function startTimer() {
        clearInterval(timerInterval)
        if (worksession) {
            totalseconds = 25 * 60
            timerInterval = setInterval(function () {

                if (totalseconds > 0) {
                    totalseconds--
                    updatetime()
                }
                else {
                    worksession = false
                    clearInterval(timerInterval)
                    session.innerHTML = 'Break'
                    session.style.backgroundColor = 'var(--sec)'
                    session.style.color = 'var(--text)'
                    timer.innerHTML = "05:00"
                    totalseconds = 5 * 60
                }


            }, 1000)

        }
        else {


            timerInterval = setInterval(function () {

                if (totalseconds > 0) {
                    totalseconds--
                    updatetime()
                }
                else {
                    worksession = true
                    clearInterval(timerInterval)

                    session.innerHTML = 'Work Session'
                    session.style.backgroundColor = 'var(--text)'
                    session.style.color = 'var(--sec)'

                    timer.innerHTML = "25:00"
                    totalseconds = 25 * 60
                }


            }, 1000)

        }
    }

    function pausetimer() {
        clearInterval(timerInterval)
    }

    function resettimer() {
        clearInterval(timerInterval)
        totalseconds = 25 * 60
        updatetime()
    }


    startbtn.addEventListener("click", startTimer)
    pausebtn.addEventListener("click", pausetimer)
    resetbtn.addEventListener("click", resettimer)
}
pomodorotimer()


function weatherdate() {
    let temp = document.querySelector(".weather h1")
    let Type = document.querySelector(".weather h3")
    let wind = document.querySelector(".weather h4")
    let cityname = document.querySelector(".weather h2")

    async function fetchweather(city) {
        let apikey = "2a9b81cb77ed6c68a9e1a4d682087ae8"
        let row = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`)

        let realdata = await row.json()

        temp.innerHTML = `${realdata.main.temp}°C`
        Type.innerHTML = `${realdata.weather[0].description}`
        wind.innerHTML = `Wind:${realdata.wind.speed}km/h`
        cityname.innerHTML = `${realdata.name}`

    }
    fetchweather('takali')



    function datetime() {
       
        let timing=document.querySelector(".timing")
        let greeth2 = document.querySelector(".greet h2")

        let Time = document.querySelector(".time .currenttime")
        let dayDate = document.querySelector(".time h3")
        let spanday = document.querySelector(".time h3 .week")
        let spanDate = document.querySelector(".time h3 .date")
        const week = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

        const shortMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];


        let date = new Date()
        let month = shortMonths[date.getMonth()]
        let dayname = week[date.getDay()]
         spanday.innerHTML = dayname
        spanDate.innerHTML = `${month}${date.getDate()}`

        setInterval(function () {
            let now = new Date()
            let hours = now.getHours()
            let minute = String(now.getMinutes()).padStart(2, '0')
            let ampm = hours >= 12 ? 'PM' : 'AM'


            Time.innerHTML = `${hours}:${minute} ${ampm}`;


            if (hours >= 5 && hours < 12){
                 greeth2.innerText = "Good Morning";
            }
            else if (hours >= 12 && hours < 18){ greeth2.innerText = "Good Afternoon";
                timing.style.backgroundImage = "url('https://images.unsplash.com/photo-1600262912301-d288169c6cda?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1vcm5pbmclMjBza3l8ZW58MHwwfDB8fHww')"
            }
            else if (hours >= 18 && hours < 22){ greeth2.innerText = "Good Evening";
                timing.style.backgroundImage = "url('https://images.unsplash.com/photo-1567304441104-d7a7d3e4bc1b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3Vuc2V0JTIwc2t5fGVufDB8MHwwfHx8MA%3D%3D')"
            }
            else{ greeth2.innerText = "Good Night";
                timing.style.backgroundImage = "url('https://images.unsplash.com/photo-1654458471324-fccfed1e24aa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG5pZ2h0JTIwc2t5JTIwbW9vbnxlbnwwfDB8MHx8fDA%3D')"

                timing.style.color="#f0f0f0"
            }

            let displayHours = hours % 12 || 12
            Time.innerHTML = `${displayHours}:${minute} ${ampm}`


        }, 1000)
    }
    datetime()

}
weatherdate()


function theme(){
    let theme= document.querySelector(".simplelogo .theme")
let rootelem=document.documentElement
let flag=0
theme.addEventListener("click",function(){
    
if(flag==0){
    rootelem.style.setProperty("--pri","#3e5344")
    
    rootelem.style.setProperty("--sec","#90AB8B")

       rootelem.style.setProperty("--text","#5A7863")
    
    rootelem.style.setProperty("--tri1","#EBF4DD")

    rootelem.style.setProperty("--tri2","#e0e3da")

     rootelem.style.setProperty("--pomo","#3b495353")
    flag=1
}

else if(flag==1){
    rootelem.style.setProperty("--pri","#37353E")
    
    rootelem.style.setProperty("--sec","#715A5A")

       rootelem.style.setProperty("--text","#44444E")
    
    rootelem.style.setProperty("--tri1","#cccdcb")

    rootelem.style.setProperty("--tri2","#D3DAD9")

     rootelem.style.setProperty("--pomo","#5b5a6179")
    flag=2
}

else if(flag==2){
    rootelem.style.setProperty("--pri","#57564F")
    
    rootelem.style.setProperty("--sec","#a7a395")

       rootelem.style.setProperty("--text","#7A7A73")
    
    rootelem.style.setProperty("--tri1","#c1c0be")

    rootelem.style.setProperty("--tri2","#e9e5cd")

     rootelem.style.setProperty("--pomo","#6a696274")
    flag=3
}

else if(flag==3){
    rootelem.style.setProperty("--pri","#3d3148")
    
    rootelem.style.setProperty("--sec","#C8AAAA")

       rootelem.style.setProperty("--text","#9F8383")
    
    rootelem.style.setProperty("--tri1","#5a4d66")

    rootelem.style.setProperty("--tri2","#e2d4c5")

     rootelem.style.setProperty("--pomo","#6b5b7b76")
    flag=4
}

else if(flag==4){
    rootelem.style.setProperty("--pri","#352F44")
    
    rootelem.style.setProperty("--sec","#72688b")

       rootelem.style.setProperty("--text","#5C5470")
    
    rootelem.style.setProperty("--tri1","#B9B4C7")

    rootelem.style.setProperty("--tri2","#FAF0E6")

     rootelem.style.setProperty("--pomo","#3c3749a1")
    flag=5
}
    
})

}

theme()

// modal open
document.body.classList.add("modal-open");

// modal close
document.body.classList.remove("modal-open");
