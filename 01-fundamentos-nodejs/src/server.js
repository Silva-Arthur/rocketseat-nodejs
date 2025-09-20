// criando um servidor
// import usando module
import http from 'node:http'

const users = []

const server = http.createServer((req, res) => {

    const {method, url} = req

    console.log(method, url)

    if (method == 'POST' && url == '/users') {
        users.push({ //insere um objeto na lista
            id: 1,
            name: 'John Doe',
            email: 'johndoe@example.com'
        })

        return res.writeHead(201).end()
    }

    if (method == 'GET' && url == '/users') {
        return res
            .setHeader('Content-type', 'application/json')
            .end(JSON.stringify(users))    
    }

    return res.writeHead(404).end('Not found!')
})

server.listen(3333) // vai ouvir a porta 3333 do localhost