import RequestNoPic from "@/components/Request/Request";

export default {
  title: "Components/RequestNoPic",
  component: RequestNoPic,
  argTypes: {
    className: { control: "text" },
    text: { control: "text" },
  },
};

export const Default = {
  args: {
    className: {},
    text: "3 min • Transportation",
  },
};
