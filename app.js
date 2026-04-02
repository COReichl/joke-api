
const path = require('path')
const express = require('express')
const app = express()
const port = 3000
const root = path.join(__dirname, 'public')

const jokes = [
    {
        id: 1,
        joke: "Why did the scarecrow win an award?",
        punchline: "Because he was outstanding in his field."
    },
    {
        id: 2,
        joke: "Why did the bicycle fall over?",
        punchline: "Because it was two-tired."
    },
    {
        id: 3,
        joke: "What did the horse say after it tripped?",
        punchline: "Help! Ive fallen and I cant giddy-up!"
    },
    {
        id: 4,
        joke: "Where do polar bears keep their money?",
        punchline: "In a snowbank."
    },
    {
        id: 5,
        joke: "Why do cows wear bells?",
        punchline: "Because their horns dont work."
    },
]


//allow us to send json
app.use(express.json())
//allow us to respond with static webpages
app.use(express.static('public'))

//sends the user to an html page with jokes
app.get('/', (request, response) => {
    response.sendFile('index.html', { root })
})

//randomly selects a joke
app.get('/api/v1/random-joke', (request, response) => {
    const r = Math.floor(Math.random() * 5)
    response.send(jokes[r])
})

app.listen(port, () => console.log(`http://localhost:${port}/`))