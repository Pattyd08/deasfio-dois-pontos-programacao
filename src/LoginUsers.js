// Declare um vetor contendo informações sobre usuários de um site, 
// contendo as propriedades: id, nome, email, senha e expirado (boleano, pode ser true ou false). 
// Adicione ao menos um dos usuarios como expirado sendo true.

const loginUsers = [
    {
        id: 1,
        nome: 'Aline',
        email: 'aline.dias@gmail.com',
        senha: 102030,
        expirado: false
    },
    {
        id: 2,
        nome: 'Juliana',
        email: 'juliana.silva@gmail.com',
        senha: 304050,
        expirado: false
    },
    {
        id: 3,
        nome: 'Gabriel',
        email: 'gabriel2025@outlook.com',
        senha: 506070,
        expirado: true
    }
]

// Construa uma função de para realizar login. 
// Quem usar a função deverá receber uma mensagem dizendo que o login foi realizado com sucesso caso exista um usuário com email e senha iguais aos informados.
// A função deve dizer que as credenciais expiraram caso expirado for true. 
// A função também tem que dizer que as credenciais estão incorretas caso o email não exista ou a senha esteja incorreta para aquele email.

export function novoLogin(email, senha) {
    for (let login of loginUsers) {
        if(login.email == email && login.senha == senha) {
            if (login.expirado == true) {
                return 'Suas credenciais Expiraram!'
            }
            return 'Login foi realizado com sucesso!'
        }
    }

    return 'Usuário não econtrado, tente novamente.'
}