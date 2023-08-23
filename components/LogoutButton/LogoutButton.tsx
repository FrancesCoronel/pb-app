export default function LogoutButton() {
  return (
    <form action="/auth/logout" method="post">
      <button className="py-2 px-4 rounded-md no-underline bg-black text-white hover:text-black hover:bg-white border-2 border-black">
        Logout
      </button>
    </form>
  );
}
