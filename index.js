const { kafka } = require(`./config/kafka`);

async function kafka_admin() {
  const admin = kafka.admin();
  await admin.connect();
  await admin.createTopics({
    topics: [{ topic: "sop-demo", numPartitions: 2 }],
  });
  await admin.disconnect();
}

(async () => {
  await kafka_admin();
})();