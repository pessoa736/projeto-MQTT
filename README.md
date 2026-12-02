# projeto-MQTT

Chat de terminal sobre MQTT que roda no navegador. Quem estiver na mesma rede abre um link e já conversa, sem instalar nada.

## Requisitos

Só na máquina que vai hospedar o chat:

- Docker com Docker Compose
- Linux, para usar o `ip.sh`

Quem só vai conversar precisa apenas de um navegador.

## Subindo o chat

```bash
git clone https://github.com/pessoa736/projeto-MQTT.git
cd projeto-MQTT
docker compose up -d --build
```

Depois descubra o link para passar à turma:

```bash
./ip.sh
```

A saída é parecida com esta:

```
IP desta máquina: 192.168.0.8

Links do chat:
  http://192.168.0.8:7681
```

## Conversando

1. Abra o link no navegador.
2. Digite seu nome e aperte Enter.
3. Digite o tópico e aperte Enter. Só conversam entre si as pessoas que estiverem no mesmo tópico.
4. Escreva as mensagens e aperte Enter para enviar.

Se deixar o nome ou o tópico em branco, entram `anonimo` e `DEFAULT`.

Para sair, feche a aba ou aperte `Ctrl+D`. Os outros participantes recebem um aviso de saída.

Cada aba aberta é um participante diferente, então dá para testar sozinho abrindo duas abas.

## Parando

```bash
docker compose down
```

## Problemas comuns

**O link não abre em outra máquina.** Confira se as duas estão na mesma rede e se o firewall libera a porta 7681. Algumas redes isolam os computadores entre si, e nesse caso o acesso só funciona na própria máquina.

**O `ip.sh` mostra "fora do ar".** O container não está rodando. Execute `docker compose up -d` e veja os logs com `docker compose logs client1`.

**Mudei o `index.ts` e nada mudou.** O código é lido quando cada aba conecta, então basta abrir uma aba nova. Se mexeu no `dockerfile` ou nas dependências, rode `docker compose up -d --build`.

## Portas

| Porta | Serviço |
|-------|---------|
| 7681  | chat no navegador |
| 1883  | broker MQTT, para clientes MQTT externos |
