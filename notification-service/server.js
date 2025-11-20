import ampq from 'amqplib';

const run = async() => {
    const connection = await ampq.connect("amqp://localhost");
    const channel = await connection.createChannel();
    channel.assertQueue("taskEvents");

    console.log("notification service loading......");

    channel.consume("taskEvents", (msg) => {
        const data = JSON.parse(msg.content.toString());
        console.log("Event recieved", data);

        channel.ack(msg);
    });
};

run();