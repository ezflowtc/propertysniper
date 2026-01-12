
import Layout from '../components/Layout';

export default function Analyze() {
  return (
    <Layout>
      <h1>Analyze a Property</h1>
      <p>Enter property details below:</p>
      <form>
        <input type="text" placeholder="Address" style={{ padding: '0.5rem', width: '100%' }} />
        <br /><br />
        <button disabled>AI Scoring Coming Soon</button>
      </form>
    </Layout>
  );
}
