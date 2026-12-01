import mqtt from "mqtt";
import * as readline from 'readline';

const client = mqtt.connect("MQTT://mosquitto:1883")


const rl = readline.createInterface(
    {
        input: process.stdin,
        output: process.stdout,
    }
)


const sendClientNotice = (msg: string) => 
{
    const m = "=-= [notice] " + msg.toString() + "=-=-="
    console.log(m)
}


const sendMQTTNotice = (topic: string, msg: string) => 
{
    const m = "=-= [notice] " + msg.toString() + "=-=-="
    client.publish(topic, m)
     
}

const sendMQTTMsg = (topic: string, name: string, msg: string) => 
{
    const m = `${topic}-${name}: ${msg.toString()}`    
    client.publish(topic, m)
}

const receiveMQTT = (t) => {
    client.on("message", (topic, msg) => {
        if ( t == )
        console.log(`\n${topic}: ${msg.toString()}`);
    });
};

client.on(
    "error",
    (err) =>
    {
        console.error(err)
    }
)

client.on(
    "connect",
    ()=>
    {
        console.log("broke inicializou")

        rl.question(
            "qual o seu nome? ",
            (name)=>
            {
                const n = name.trim()
                
                rl.question(
                    "topico a adentrar: ", 
                    (topico) => 
                    {
                        const t = topico.trim();

                        client.subscribe(t, (err)=>{
                            if (err) 
                            {
                                console.error(err)
                                return;
                            }
                            
                        })
                        sendClientNotice(`voce entrou no topico (${t})`)
                        receiveMQTT()
                        const dialog = ()=>{
                            rl.question(
                                `${t}-${n}: `, 
                                (input)=>{
                                    sendMQTTMsg(t, n, input.trim())
                                    dialog()
                                }
                            )
                        }
                        dialog()
                    }
                )
            }
        )
    }
)
