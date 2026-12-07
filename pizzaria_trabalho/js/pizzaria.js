alert("Bem Vindo! 👋😁")

var nome
nome=prompt("Como devemos te chamar? 🤔")

var valortamanho, valorpizzapequena, valorpizzamedia, valorpizzagrande, valorpizzafamilia, tamanho, tentarnovamentetamanho
valorpizzapequena = parseFloat(30.00)
valorpizzamedia = parseFloat(45.00)
valorpizzagrande = parseFloat(60.00)
valorpizzafamilia = parseFloat(80.00)

valortamanho=prompt("Olá " + nome + "!" + " 😄." + " Poderia nos informar qual tamanho de Pizza você deseja? 😊. 1 para Pizza Pequena (R$30,00), 2 para Pizza Média (R$45,00), 3 para Pizza Grande (R$60,00) e 4 para Pizza Família (R$80,00)")
switch(valortamanho)
{
    case"1":
    {
        alert("Ótima escolha! 😋")
        valortamanho = valorpizzapequena
        tamanho = "Pequena"
        break
    }
    case"2":
    {
        alert("Ótima escolha! 😋")
        valortamanho = valorpizzamedia
        tamanho = "Média"
        break
    }
    case"3":
    {
        alert("Ótima escolha! 😋")
        valortamanho = valorpizzagrande
        tamanho = "Grande"
        break
    }
    case"4":
    {
        alert("Ótima escolha! 😋")
        valortamanho = valorpizzafamilia
        tamanho = "Familia"
        break
    }
    default:
    {
        tentarnovamentetamanho=prompt("Opção Inválida... 😕. Digite uma opção correta (CASO OPÇÃO SEJA INVÁLIDA NOVAMENTE, IREMOS CONSIDERAR UMA PIZZA PEQUENA!!!). 1 para Pizza Pequena (R$30,00), 2 para Pizza Média (R$45,00), 3 para Pizza Grande (R$60,00) e 4 para Pizza Família (R$80,00)")
        switch(tentarnovamentetamanho)
        {
            case"1":
            {
                alert("Ótima escolha! 😋")
                valortamanho = valorpizzapequena
                tamanho = "Pequena"
                break
            }
            case"2":
            {
                alert("Ótima escolha! 😋")
                valortamanho = valorpizzamedia
                tamanho = "Média"
                break
            }
            case"3":
            {
                alert("Ótima escolha! 😋")
                valortamanho = valorpizzagrande
                tamanho = "Grande"
                break
            }
            case"4":
            {
                alert("Ótima escolha! 😋")
                valortamanho = valorpizzafamilia
                tamanho = "Familia"
                break
            }
            default:
            {
                alert("Você digitou uma Opção Inválida novamente ☹️... Iremos considerar uma Pizza Pequena")
                valortamanho = valorpizzapequena
                tamanho = "Pequena"
            }
        }
    }
}

var valorsabor, valormucarela, valorcalabresa, valorfrangoccatupiry, valorportuguesa, sabor, tentarnovamentesabor
valormucarela = parseFloat(0.00)
valorcalabresa = parseFloat(0.00)
valorfrangoccatupiry = parseFloat(5.00)
valorportuguesa = parseFloat(8.00)

valorsabor=prompt("Agora, poderia nos informar qual sabor de Pizza que você deseja " + nome + "? 😋🍕" + "1 para Pizza de Muçarela (Acréscimo de R$0,00), 2 para Pizza de Calabresa (Acréscimo de R$0,00), 3 para Pizza de Frango com Catupiry (Acréscimo de R$5,00) e 4 para Pizza de Portuguesa (Acréscimo de R$8,00)")

switch(valorsabor)
{
    case"1":
    {
        alert("Escolha Perfeita! 🍕")
        valorsabor = valormucarela
        sabor = "Muçarela"
        break
    }
    case"2":
    {
        alert("Escolha Perfeita! 🍕")
        valorsabor = valorcalabresa
        sabor = "Calabresa"
        break
    }
    case"3":
    {
        alert("Escolha Perfeita! 🍕")
        valorsabor = valorfrangoccatupiry
        sabor = "Frango com Catupiry"
        break
    }
    case"4":
    {
        alert("Escolha Perfeita! 🍕")
        valorsabor = valorportuguesa
        sabor = "Portuguesa"
        break
    }
    default:
    {
        tentarnovamentesabor=prompt("Opção Inválida... 😕. Digite uma opção correta (CASO OPÇÃO SEJA INVÁLIDA NOVAMENTE, IREMOS CONSIDERAR UMA PIZZA DE MUÇARELA!!!). 1 para Pizza de Muçarela (Acréscimo de R$0,00), 2 para Pizza de Calabresa (Acréscimo de R$0,00), 3 para Pizza de Frango com Catupiry (Acréscimo de R$5,00) e 4 para Pizza de Portuguesa (Acréscimo de R$8,00)")
        switch(tentarnovamentesabor)
        {
            case"1":
            {
                alert("Escolha Perfeita! 🍕")
                valorsabor = valormucarela
                sabor = "Muçarela"
                break
            }
            case"2":
            {
                alert("Escolha Perfeita! 🍕")
                valorsabor = valorcalabresa
                sabor = "Calabresa"
                break
            }
            case"3":
            {
                alert("Escolha Perfeita! 🍕")
                valorsabor = valorfrangoccatupiry
                sabor = "Frango com Catupiry"
                break
            }
            case"4":
            {
                alert("Escolha Perfeita! 🍕")
                valorsabor = valorportuguesa
                sabor = "Portuguesa"
                break
            }
            default:
            {
                alert("Você digitou uma Opção Inválida novamente ☹️... Iremos considerar uma Pizza de Muçarela")
                valorsabor = valormucarela
                sabor = "Muçarela"
            }
        }
    }
}

var escolhaborda, escolharefrigerante, pizza

pizza = valorsabor + valortamanho

escolhaborda=confirm(nome + ", " + "Você deseja adicionar borda recheada? 🤔")
if (escolhaborda === true)
{
    alert("Vamos adicionar Borda Recheada ao seu Pedido! 😁")
    pizza = pizza + parseFloat(10)
}
else
{
    pizza = pizza + parseFloat(0)
}

escolharefrigerante=confirm(nome + ", " + "Você deseja adicionar um Refrigerante? 🤔")
if (escolharefrigerante === true)
{
    alert("Vamos adicionar um Refrigerante ao seu Pedido! 😁")
    pizza = pizza + parseFloat(8)
}
else
{
    pizza = pizza + parseFloat(0)
}

var escolharetirada, endereco,escolharetiradatentarnovamente
escolharetirada=prompt("Você deseja receber a Pizza em seu Domicílio ou retirar em nossa Pizzaria? 🤔. Digite 1 para Entrega em Domicílio (Taxa de R$7.00) e 2 para Retirar em nossa Pizzaria (Sem taxa) ")
switch (escolharetirada)
{
    case"1":
    {
        endereco=prompt("Digite o seu Endereço 🏠🏍 (Ex: Rua das Flores, 150) ")
        alert("Sua Pizza será entregue! 😁")
        pizza = pizza + parseFloat(7)
        break
    }
    case"2":
    {
        alert("Sua Pizza irá te aguardar! 😁")
        pizza = pizza + parseFloat(0)
        break
    }
    default:
    {
        escolharetiradatentarnovamente = prompt("Você digitou uma Opção Inválida ☹️... Digite uma opção correta (CASO OPÇÃO SEJA INVÁLIDA NOVAMENTE, IREMOS CONSIDERAR RETIRADA NA PIZZARIA!!!). Digite 1 para Entrega em Domicílio (Taxa de R$7.00) e 2 para Retirar em nossa Pizzaria (Sem taxa) ")
        switch (escolharetiradatentarnovamente)
        {
            case"1":
            {
                endereco=prompt("Digite o seu Endereço 🏠🏍 (Ex: Rua das Flores, 150) ")
                alert("Sua Pizza será entregue! 😁")
                pizza = pizza + parseFloat(7)
                escolharetirada = "1"
                break
            }
            case"2":
            {
                alert("Sua Pizza irá te aguardar! 😁")
                pizza = pizza + parseFloat(0)
                escolharetirada = "2"
                break
            }
            default:
            {
                alert("Você digitou uma Opção Inválida Novamente ☹️... Iremos considerar Retirada na Pizzaria")
                pizza = pizza + parseFloat(0)
                escolharetirada = "2"
            }
        }
    }
}

var escolhapagamento, escolhapagamentonovamente, desconto, acrescimo, total
escolhapagamento=prompt("Poderia nos informar a forma de pagamento " + nome + "? 🤔. Digite 1 para Pagamento no PIX (Desconto de 10%), 2 para Pagamento no Dinheiro (Desconto de 5%), 3 para Pagamento no Cartão de Débito (Sem alteração) e 4 para Pagamento no Cartão de Crédito (Acréscimo de 3%)")
switch(escolhapagamento)
{
    case"1":
    {
        alert("Seu pagamento será feito no PIX! 📱")
        desconto = pizza * (10 / 100)
        total = pizza - desconto
        break
    }
    case"2":
    {
        alert("Seu pagamento será feito no Dinheiro! 💵")
        desconto = pizza * (5 / 100)
        total = pizza - desconto
        break
    }
    case"3":
    {
        alert("Seu pagamento será feito no Cartão de Débito! 💳")
        desconto = pizza * (0 / 100)
        total = pizza - desconto
        break
    }
    case"4":
    {
        alert("Seu pagamento será feito no Cartão de Crédito! 💳")
        acrescimo = pizza * (3 / 100)
        total = pizza + acrescimo
        break
    }
    default:
    {
        escolhapagamentonovamente=prompt("Você digitou uma Opção Inválida ☹️... Digite uma opção correta (CASO OPÇÃO SEJA INVÁLIDA NOVAMENTE, IREMOS CONSIDERAR PAGAMENTO NO PIX!!!). Digite 1 para Pagmento no PIX (Desconto de 10%), 2 para Pagamento no Dinheiro (Desconto de 5%), 3 para Pagamento no Cartão de Débito (Sem alteração) e 4 para Pagamento no Cartão de Crédito (Acréscimo de 3%)")
        switch(escolhapagamentonovamente)
        {
            case"1":
            {
                alert("Seu pagamento será feito no PIX! 📱")
                desconto = pizza * (10 / 100)
                total = pizza - desconto
                escolhapagamento = "1"
                break
            }
            case"2":
            {
                alert("Seu pagamento será feito no Dinheiro! 💵")
                desconto = pizza * (5 / 100)
                total = pizza - desconto
                escolhapagamento = "2"
                break
            }
            case"3":
            {
                alert("Seu pagamento será feito no Cartão de Débito! 💳")
                desconto = pizza * (0 / 100)
                total = pizza - desconto
                escolhapagamento = "3"
                break
            }
            case"4":
            {
                alert("Seu pagamento será feito no Cartão de Crédito! 💳")
                acrescimo = pizza * (3 / 100)
                total = pizza + acrescimo
                escolhapagamento = "4"
                break
            }
            default:
            {
                alert("Você digitou uma Opção Inválida Novamente ☹️... Iremos considerar pagamento no PIX")
                desconto = pizza * (10 / 100)
                total = pizza - desconto
                escolhapagamento = "1"
            }
        }
    }
}

alert("Agora, vamos te mostrar o Resumo do seu Pedido! 😄")

alert("Cliente: " + nome)

alert("Tamanho: " + tamanho)

alert("Sabor: " + sabor)

if (escolhaborda === true)
{
    alert("Borda Recheada: Sim ")
}
else
{
    alert("Borda Recheada: Não")
}


if (escolharefrigerante === true)
{
    alert("Refrigerante: Sim")
}
else
{
    alert("Refrigerante: Não")
}


switch (escolharetirada)
{
    case"1":
    {
        alert("Recebimento: Entrega")
        alert("Endereço: " + endereco)
        break
    }
    default:
    {
        alert("Recebimento: Retirada")
    }
}


switch (escolhapagamento)
{
    case"2":
    {
        alert("Pagamento: Dinheiro")
        break
    }
    case"3":
    {
        alert("Pagamento: Cartão de Débito")
        break
    }
    case"4":
    {
        alert("Pagamento: Cartão de Crédito")
        break
    }
    default:
    {
        alert("Pagamento: PIX")
    }
}


alert("Subtotal: R$" + pizza)

switch (escolhapagamento)
{
    case"4":
    {
        alert("Acréscimo: R$" + acrescimo)
        break
    }
    default:
    {
        alert("Desconto: R$" + desconto)
    }
}

alert("Total: R$" + total)

var finalizarpedido
finalizarpedido=confirm("Deseja Confirmar o Pedido? 🤔")

if (finalizarpedido === true)
{
    alert("O Pedido foi confirmado com Sucesso! 😆")
}
else
{
    alert("O Pedido foi Cancelado... 😕")
}
