import { useSession } from "next-auth/react";

export default function CheckUser() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <p>Loading...</p>; // Show a loading state
  }

  if (status === "authenticated") {
    return <p>Signed in as {session.user?.name || session.user?.email}</p>;
  }

  return <p>Not signed in</p>;
}
