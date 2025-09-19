import http from "http";

const getJoke = () => {
    const url = "http://www.official-joke-api.appspot.com/random_joke";

    http.get(url, (response) => {
        let data = "";
        response.on('data', (item) => {
            data += item;
        });

        response.on('end',() => {
            const joke = JSON.parse(data);
            console.log(`joke header: ${joke.setup}`);
            console.log(`joke punchline: ${joke.punchline}`);
        });

        response.on('error', (err) => {
            console.log("Error fetching the joke ",err.message);          
        })
    })
}
getJoke();