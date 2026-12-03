import express from "express"
import morgan from "morgan"
let app = express()
app.use(morgan("dev"))
app.use(express.urlencoded({ extended: true }))
async function homepage(request, response) {
    if (request.method == "GET") {
        console.log("Someone visited the page")
    }
    else if (request.method == "POST") {
        console.log("Someone posted a message")
        let link = "https://api.weatherapi.com/v1/current.json?key=bd26d67b26574a89812133340252502&q=" + request.body.city
        console.log(link)
        //visit link 
        let weatherresponse = await fetch(link)
        let weatherjson = await weatherresponse.json()
        console.log(weatherjson)
        return response.send(`
            
            <head>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Sora:wght@200;300;400;600&display=swap" rel="stylesheet">
</head>
<body>
    <div id="toppart">
        <h1>${weatherjson["location"]["name"]}</h1>
        <section>
            <h1>${weatherjson["current"]["temp_c"]} <sup>oC</sup></h1>
            <p>${weatherjson["current"]["condition"]["text"]}</p>
        </section>
    </div>

    <!--card-->
    <div id="allcards"></div>
    <div id="card">
        <p>Humidity</p>
        <h2>${weatherjson["current"]["humidity"]}</h2>
    </div>

    <div id="card">
        <p>Wind</p>
        <h2>${weatherjson["current"]["wind_kph"]}/h</h2>
    </div>

    <div id="card">
        <p>Cloud cover</p>
        <h2>${weatherjson["current"]["cloud"]}</h2>
    </div>
</div>

</body>

<style>

    html{
        min-height: 100%;
        background: linear-gradient(180deg, #07163f 0%, #1456b8 55%, #4fb3ff 100%) fixed;
    }

    body{
        font-family: "Sora", system-ui, sans-serif;
        color: #fff;
        margin: 0 auto;
        max-width: 560px;
        min-height: 100vh;
        box-sizing: border-box;
        padding: 24px;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
        align-content: center;
    }

    #toppart{
        grid-column: 1 / -1;
        display:flex;
        flex-wrap: wrap;
        gap: 12px 48px;
        align-items: center;
        justify-content: center;
        text-align: center;
        margin-bottom: 24px;
    }

    #toppart > h1{
        margin: 0;
        font-size: 2rem;
        font-weight: 300;
        letter-spacing: 0.02em;
    }

    #toppart section h1{
        margin: 0;
        font-size: clamp(4rem, 16vw, 6.5rem);
        font-weight: 200;
        line-height: 1;
    }

    #toppart sup{
        font-size: 0.3em;
        font-weight: 300;
        vertical-align: top;
        position: relative;
        top: 0.5em;
        margin-left: 4px;
        opacity: 0.8;
    }

    #toppart section p{
        margin: 8px 0 0;
        font-size: 1.1rem;
        font-weight: 300;
        color: #bfe8ff;
    }

    #allcards{
        display: none;
    }

    #card{
        background: rgba(255, 255, 255, 0.09);
        border: 1px solid rgba(255, 255, 255, 0.18);
        -webkit-backdrop-filter: blur(14px);
        backdrop-filter: blur(14px);
        border-radius: 24px;
        padding: 20px 12px;
        text-align: center;
        transition: transform 0.2s ease, background 0.2s ease;
    }

    #card:hover{
        transform: translateY(-4px);
        background: rgba(255, 255, 255, 0.15);
    }

    #card p{
        margin: 0 0 10px;
        font-size: 0.8rem;
        font-weight: 300;
        opacity: 0.75;
    }

    #card h2{
        margin: 0;
        font-size: 1.6rem;
        font-weight: 400;
    }

    /* humidity and cloud cover are percentages */
    #card:nth-of-type(3) h2::after,
    #card:nth-of-type(5) h2::after{
        content: "%";
        font-size: 0.6em;
        margin-left: 2px;
        opacity: 0.8;
    }

    @media (prefers-reduced-motion: reduce){
        #card{ transition: none; }
    }
</style>`)

    }
    return response.send(`
        <head>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Sora:wght@200;300;400;600&display=swap" rel="stylesheet">
</head>
<body>

    <div>
        <h1>MY COOL WEATHER APP</h1>
        <form method="post">
            <input name="city" id="city" placeholder="Enter a city" autocomplete="off" autofocus>
            <br>
            <button>Check weather</button>
        </form>
    </div>

</body>
<style>
    html{
        min-height: 100%;
        background: linear-gradient(180deg, #07163f 0%, #1456b8 55%, #4fb3ff 100%) fixed;
    }

    div{
        background: rgba(255, 255, 255, 0.09);
        border: 1px solid rgba(255, 255, 255, 0.18);
        -webkit-backdrop-filter: blur(14px);
        backdrop-filter: blur(14px);
        width: min(88vw, 400px);
        box-sizing: border-box;
        padding: 56px 32px;
        border-radius: 40px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        box-shadow: 0 24px 60px rgba(4, 18, 60, 0.45);
    }

    h1{
        margin: 0 0 32px;
        font-size: 1.7rem;
        font-weight: 600;
        line-height: 1.2;
        text-align: center;
        letter-spacing: 0.04em;
    }

    form{
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 100%;
    }

    br{
        display: none;
    }

    input{
        width: 100%;
        max-width: 260px;
        height: 52px;
        box-sizing: border-box;
        padding: 0 20px;
        border-radius: 20px;
        border: 1px solid rgba(255, 255, 255, 0.25);
        background: rgba(255, 255, 255, 0.12);
        color: #fff;
        font-family: inherit;
        font-size: 1rem;
        outline: none;
        transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    input::placeholder{
        color: rgba(255, 255, 255, 0.6);
    }

    input:focus{
        border-color: #7fd6ff;
        box-shadow: 0 0 0 4px rgba(127, 214, 255, 0.28);
    }

    button{
        width: 100%;
        max-width: 260px;
        height: 48px;
        margin-top: 16px;
        background: #7fd6ff;
        color: #08204d;
        font-family: inherit;
        font-size: 1rem;
        font-weight: 600;
        border: none;
        border-radius: 16px;
        cursor: pointer;
        transition: transform 0.15s ease, background 0.15s ease;
    }

    button:hover{
        background: #a6e4ff;
        transform: translateY(-2px);
    }

    button:focus-visible{
        outline: 3px solid #fff;
        outline-offset: 3px;
    }

    body{
        font-family: "Sora", system-ui, sans-serif;
        color: #fff;
        margin: 0;
        min-height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
    }

</style>
        `)
}

//attatch links
app.get("/homepage", homepage)
app.post("/homepage", homepage)

//run our app
app.listen(3000)