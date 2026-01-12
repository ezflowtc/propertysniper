
import { useSession } from "next-auth/react";
import Layout from '../components/Layout';

export default function Dashboard() {
  const { data: session } = useSession();

  if (!session) return <Layout><p>Access Denied</p></Layout>;

  return (
    <Layout>
      <h1>Dashboard</h1>
      <p>Welcome, {session.user.email}</p>
    </Layout>
  );
}
