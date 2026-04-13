import { RequestPriority } from "@/types/requests";

interface Props {
  priority: RequestPriority;
}

export default function Priority(props: Props) {
  return (
    <div
      className="ml-[6px] p-[4px] rounded-md"
      style={
        props.priority === "Low"
          ? {
              background:
                "linear-gradient(0deg, rgba(255, 255, 255, 0.48) 0%, rgba(255, 255, 255, 0.48) 100%), #AAB0B1",
            }
          : props.priority === "Medium"
          ? {
              background:
                "linear-gradient(0deg, rgba(255, 255, 255, 0.48) 0%, rgba(255, 255, 255, 0.48) 100%), #F2B705",
            }
          : props.priority === "High"
          ? {
              background:
                "linear-gradient(0deg, rgba(255, 255, 255, 0.48) 0%, rgba(255, 255, 255, 0.48) 100%), #F24405",
            }
          : { background: "#00b4b6" }
      }
    >
      <div className="text-xs text-op-black">{props.priority}</div>
    </div>
  );
}
