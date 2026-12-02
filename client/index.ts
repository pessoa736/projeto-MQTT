import mqtt from "mqtt";
import * as readline from "readline";
import { randomUUID } from "crypto";

const VERDE = "\x1b[32m";
const AMARELO = "\x1b[33m";
const RESET = "\x1b[0m";


const client = mqtt.connect(process.env.MQTT_URL ?? "mqtt://mosquitto:1883");

interface Msg {
    id: string,      
    user: string,
    topico: string,
    msg: string
}

const ID = randomUUID();

const rl = readline.createInterface(
    {
        input: process.stdin,
        output: process.stdout,
    }
);


const publish = (m: Msg) => client.publish(m.topico, JSON.stringify(m));



const sendMQTTNotice = (topic: string, msg: string) =>
    publish(
        { 
            id: ID, 
            user: "sistema", 
            topico: topic, 
            msg: `=-= [notice] ${msg} =-=` 
        }
    );

const sendMQTTMsg = (topic: string, name: string, msg: string) =>
    publish(
        { 
            id: ID, 
            user: name, 
            topico: topic, 
            msg 
        }
    );



const printAbovePrompt = (text: string) => 
{
    readline.clearLine(process.stdout, 0);
    readline.cursorTo(process.stdout, 0);
    console.log(text);
    rl.prompt(true);
};

const receiveMQTT = () =>
{
    client.on("message", (_topic, payload) =>
    {
        let obj: Msg;
        
        try 
        {
            obj = JSON.parse(payload.toString());
        } 
        catch 
        {
            return;
        }

        if (obj.id === ID) return; 
        const cor = obj.user === "sistema" ? AMARELO : VERDE;
        printAbovePrompt(`${cor}[${obj.topico}]${obj.user}: ${obj.msg}${RESET}`);
    });
};

client.on("error", (err) => console.error(err));


client.once("connect", () =>
{
    console.log("conectado ao broker");

    rl.question("qual o seu nome? ", (name) =>
    {
        const n = name.trim() || "anonimo";

        rl.question("topico a adentrar: ", (topico) =>
        {
            const t = topico.trim() || "DEFAULT";

            client.subscribe(t, 
                (err) =>
                {
                    if (err) 
                    {
                        console.error(err);
                        return;
                    }
                    sendMQTTNotice(t, `${n} entrou`);
                }
            );

            receiveMQTT();
            rl.setPrompt(`[${t}]${n}: `);
            rl.prompt();

            rl.on(
                "line", 
                (input) =>
                {
                    const texto = input.trim();
                    if (texto) sendMQTTMsg(t, n, texto);
                    rl.prompt();
                }
            );

            const sair = () => 
            {
                sendMQTTNotice(t, `${n} saiu`);
                client.end(false, {}, () => process.exit(0));
            };
            rl.on("close", sair);
            process.on("SIGHUP", sair);
        });
    });
});
