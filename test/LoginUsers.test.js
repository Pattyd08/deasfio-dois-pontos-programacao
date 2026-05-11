import { novoLogin } from '../src/LoginUsers.js';
import assert from 'node:assert';

// Escreva 4 testes: 1) Sucesso, 2) Credencial expirada, 3) Usuario não encontrado e 4) Senha incorreta para o usuário encontrado.

describe('Testes de Login no site', () => {
    describe('Testes da Função novoLogin', () => {
        it('Usuário "Logado com sucesso." com login e senha válidos', function () {
            // Act
            const resultado = novoLogin('aline.dias@gmail.com', '102030');

            // Assert
            assert.equal(resultado, 'Login foi realizado com sucesso!');
        });

        it('Deve informar que as credenciais expiraram', () => {
            const resultado = novoLogin('gabriel2025@outlook.com', 506070)
            assert.equal(resultado,'Suas credenciais Expiraram!');
        });

        it('Retornar "Usuário não encontrado." quando login e senha não for encontrado', function () {
            // Act
            const resultado = novoLogin('juliana.s@gmail.com', '304050');

            // Assert
            assert.equal(resultado, 'Usuário não econtrado, tente novamente.');
        });

        it('Retornar "Usuário não encontrado." quando o usuário com login válido e senha for inválida', function () {
            // Act
            const resultado = novoLogin('juliana.silva@gmail.com', '123456');

            // Assert
            assert.equal(resultado, 'Usuário não econtrado, tente novamente.');
        });
    });
});