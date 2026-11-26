

const mqtt = require("mqtt");


const client = mqtt.connect("mqtt://resenha.local")



client.on("connect",
    ()=> 
    {
        client.subscribe("presence", 
            (err) => 
            {
                if (!err) 
                { 
                    client.publish("presence", "hello mqtt")
                }
            }
        );
    }
);


client.on("message", 
    (topic, message)=>
    {
        
        console.log(message.toString(), topic.toString())

    }
)