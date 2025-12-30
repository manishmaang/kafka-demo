const { kafka } = require(`../config/kafka`)

async function kafka_consumer() {
    // Get groupId from command-line argument or use default
    const groupId = process.argv[2] || 'sop-group';
    console.log(`✓ Starting consumer with groupId: ${groupId}`);

    const consumer = kafka.consumer({ groupId: groupId });

    await consumer.connect();
    console.log(`✓ Consumer connected to Kafka`);
    
    await consumer.subscribe({ topic: 'sop-demo', fromBeginning: true });
    console.log(`✓ Subscribed to topic: sop-demo`);
    console.log(`\nWaiting for messages (press Ctrl+C to exit)...\n`);

    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            console.log(`[${new Date().toISOString()}] topic: ${topic}, partition: ${partition}, key: ${message.key?.toString() || 'null'}, message: ${message.value.toString()}`)
        }
    })
}

(async () => {
  await kafka_consumer();
})();