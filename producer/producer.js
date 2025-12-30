const { kafka } = require(`../config/kafka`);
const readline = require('readline');

async function kafka_producer() {
    const producer = kafka.producer();
    await producer.connect();
    console.log(`✓ Producer connected to Kafka\n`);

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    function askQuestion(query) {
        return new Promise(resolve => {
            rl.question(query, resolve);
        });
    }

    let continueLoop = true;
    while (continueLoop) {
        try {
            const partitionInput = await askQuestion('Enter partition (0 or 1): ');
            const partition = parseInt(partitionInput);

            if (isNaN(partition) || (partition !== 0 && partition !== 1)) {
                console.log(`❌ Invalid partition. Please enter 0 or 1.\n`);
                continue;
            }

            const key = await askQuestion('Enter message key: ');
            if (!key.trim()) {
                console.log(`❌ Key cannot be empty.\n`);
                continue;
            }

            const value = await askQuestion('Enter message value: ');
            if (!value.trim()) {
                console.log(`❌ Value cannot be empty.\n`);
                continue;
            }

            await producer.send({
                topic: 'sop-demo',
                messages: [
                    { key: key.trim(), value: value.trim(), partition: partition }
                ]
            });

            console.log(`✓ Message sent to partition ${partition}\n`);

            const again = await askQuestion('Send another message? (yes/no): ');
            if (again.toLowerCase() !== 'yes' && again.toLowerCase() !== 'y') {
                continueLoop = false;
            }
            console.log('');
        } catch (error) {
            console.error(`❌ Error sending message:`, error.message, '\n');
        }
    }

    await producer.disconnect();
    console.log(`✓ Producer disconnected`);
    rl.close();
}

(async () => {
    await kafka_producer();
})();