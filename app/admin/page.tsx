'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isLoggedIn } from '@/lib/admin-auth';

export default function AdminRoot() {
  const router = useRouter();
  useEffect(() => {
    if (isLoggedIn()) {
      router.replace('/admin/dashboard');
    } else {
      router.replace('/admin/login');
    }
  }, [router]);
  return null;
}
