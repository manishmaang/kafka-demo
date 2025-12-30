# Kafka Raft Demo

A simple Node.js + Kafka setup demonstrating KRaft mode (no ZooKeeper) with interactive producer and consumer scripts.

## Prerequisites

- Docker & Docker Compose
- Node.js 14+
- Dependencies: `npm install` (installs kafkajs)

## Getting Started

### 1. Start Kafka
```bash
sudo docker compose up -d
```

The Kafka broker will start on `localhost:9092` with KRaft enabled.

### 2. Create Topics (Admin)
```bash
node index.js
```

This creates the `sop-demo` topic with 2 partitions.

### 3. Start Consumer
```bash
node consumer/consumer.js [groupId]
```

Examples:
```bash
node consumer/consumer.js                  # Uses default groupId: 'sop-group'
node consumer/consumer.js group-1          # Uses custom groupId: 'group-1'
node consumer/consumer.js my-consumer-app  # Uses custom groupId: 'my-consumer-app'
```

The consumer will start listening and print all messages (past and new) with timestamps, keys, and values.

### 4. Send Messages with Producer
```bash
node producer/producer.js
```

The producer runs in interactive mode:
- **Prompts for partition**: Enter `0` or `1` (sop-demo has 2 partitions)
- **Prompts for message key**: Any non-empty string
- **Prompts for message value**: Any non-empty string
- **Send another?**: Type `yes` or `y` to send more messages, or anything else to exit

Example session:
```
✓ Producer connected to Kafka

Enter partition (0 or 1): 0
Enter message key: order-123
Enter message value: {"status": "pending"}
✓ Message sent to partition 0

Send another message? (yes/no): yes

Enter partition (0 or 1): 1
Enter message key: order-456
Enter message value: {"status": "completed"}
✓ Message sent to partition 1

Send another message? (yes/no): no
✓ Producer disconnected
```

## Architecture

- **docker-compose.yml**: Kafka service configuration with KRaft mode
- **config/kafka.js**: Kafka client configuration
- **index.js**: Admin script to create topics
- **producer/producer.js**: Interactive producer (partition & message selection)
- **consumer/consumer.js**: Consumer with custom group ID support

## Features

- ✅ KRaft mode (no ZooKeeper required)
- ✅ Interactive producer with partition targeting
- ✅ Consumer with custom group IDs
- ✅ Message key and value support
- ✅ Timestamp logging on consumption

## Troubleshooting

**Group Coordinator Not Available**: Wait a few seconds after starting consumer; KRaft cluster needs time to stabilize.

**Port 9092 in use**: Change `KAFKA_ADVERTISED_LISTENERS` in docker-compose.yml and update `brokers` in config/kafka.js.

**Cleanup**: Stop Kafka with `sudo docker compose down && sudo docker volume rm kafka-raft-demo_kafka_data`
