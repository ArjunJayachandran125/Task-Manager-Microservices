import amqp from 'amqplib';

let channel;

export const connectQueue = async() => {
    const connection = await amqp.connect("amqp://localhost");
    channel = await connection.createChannel();
    console.log("Channel has been created successfully");

    await channel.assertQueue("taskEvents");
};

export const sendToQueue = async(messageObj) => {
    await channel.sendToQueue("taskEvents", Buffer.from(JSON.stringify(messageObj)));
};