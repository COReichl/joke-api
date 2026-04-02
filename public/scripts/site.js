    //gets the h2, h3, and button elements on the page
    const h2 = document.querySelector('h2')
    const h3 = document.querySelector('h3')
    const button = document.querySelector('button')
    //the url for the joke request
    const url = '/api/v1/random-joke'
    //when button is clicked fetch the url, wait for the results, and then display the results
    button.addEventListener('click', async () => 
    {
        const result = await fetch(url)
        const { joke, punchline } = await result.json()
        h2.textContent = joke
        h3.textContent = punchline
    })