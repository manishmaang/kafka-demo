const { Kafka } = require(`kafkajs`);

const kafka = new Kafka({
    clientId: "sop-producer",
    brokers: ['localhost:9092']
});

module.exports = { kafka }