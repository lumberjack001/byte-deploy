import type { NextPage } from 'next';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

const Home: NextPage = () => {
  const router = useRouter();

  useEffect(() => {
    // Redirect to dashboard or login based on auth
    router.replace('/auth/login');
  }, [router]);

  return null;
};

export default Home;
