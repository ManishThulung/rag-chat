import { ChatInterface } from "@/components/chat/chat-interface";
import { isCollectionExist } from "@/data-access/indexing";

const page = async () => {
  const data = await isCollectionExist();

  return (
    <ChatInterface indexingExist={data.success} history={data.data ?? []} />
  );
};

export default page;
