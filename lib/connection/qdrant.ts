import "server-only";

import { QdrantClient } from "@qdrant/js-client-rest";

const clientQdrant =
  process.env.NODE_ENV === "production"
    ? new QdrantClient({
        host: "xyz-example.eu-central.aws.cloud.qdrant.io",
        apiKey: process.env.QDRANT_SECRET,
      })
    : new QdrantClient({ host: "localhost", port: 6333 });

export { clientQdrant };
