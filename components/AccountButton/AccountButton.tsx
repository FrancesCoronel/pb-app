import Link from "next/link";

export default function AccountButton() {
  return (
    <Link href="/account">
      <button className="py-2 px-4 rounded-md no-underline bg-black text-white hover:text-black hover:bg-white border-2 border-black">
        Manage Account
      </button>
    </Link>
  );
}
