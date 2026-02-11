const fs = require('fs')
const path = require('path')

const dirPath = path.join(__dirname, 'test')
const filePath = path.join(dirPath, 'test.txt')

// Criar pasta
fs.mkdir(dirPath, { recursive: true }, (error) => {
    if (error) {
        return console.log('Erro ao criar pasta:', error)
    }

    console.log('Pasta criada com sucesso!')

    // Criar arquivo
    fs.writeFile(filePath, 'hello node!', (error) => {
        if (error) {
            return console.log('Erro ao criar arquivo:', error)
        }

        console.log('Arquivo criado com sucesso!')

        // Adicionar texto
        fs.appendFile(filePath, ' hello world!', (error) => {
            if (error) {
                return console.log('Erro ao modificar arquivo:', error)
            }

            console.log('Arquivo modificado com sucesso!')

            // Ler arquivo (AGORA sim, com tudo escrito)
            fs.readFile(filePath, 'utf8', (error, data) => {
                if (error) {
                    return console.log('Erro ao ler arquivo:', error)
                }

                console.log(data)
            })
        })
    })
})
