"use client";
import { APP_NAME } from "@/lib/constants";
import Image from "next/image";
import { Button } from "@/components/ui/button";

function NotFoundPage() {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen px-4'>
      <Image
        src='/images/logo.svg'
        width={48}
        height={48}
        alt={`${APP_NAME} logo`}
        priority={true}
      />
      <div className='p-6 w-full max-w-md rounded-lg shadow-md text-center mt-6'>
        <h1 className='text-3xl font-bold mb-4'>Not Found</h1>
        <p className='text-destructive mb-4'>
          The page you are looking for does not exist.
        </p>
        <div className='flex justify-center'>
          <Button
            variant='outline'
            onClick={() => (window.location.href = "/")}
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
