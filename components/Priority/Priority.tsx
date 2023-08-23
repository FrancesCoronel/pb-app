import { RequestPriority } from "@/types/requests";

interface Props {
  priority: RequestPriority;
}

export default function Priority(props: Props) {
  return (
    <div className="py-1 px-2 bg-gradient-to-r from-white to-white bg-opacity-48 bg-[#aab0b1] rounded-md">
      <div className="text-sm text-op-black">{props.priority}</div>
    </div>
  );
}
