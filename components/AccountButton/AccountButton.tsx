import Link from "next/link";

export default function AccountButton() {
  return (
    <Link href="/account">
      <button className="py-2 px-4 rounded-md no-underline bg-btn-background hover:bg-btn-background-hover">
        Account
      </button>
    </Link>
  );
}
