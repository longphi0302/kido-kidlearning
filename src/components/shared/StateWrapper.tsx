"use client"

import React, { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { AlertCircle, WifiOff, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StateWrapperProps {
  state: 'loading' | 'empty' | 'error' | 'loaded';
  children: React.ReactNode;
  loadingComponent?: React.ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyActionLabel?: string;
  onEmptyAction?: () => void;
  errorTitle?: string;
  errorDescription?: string;
  onRetry?: () => void;
  className?: string;
}

export function StateWrapper({
  state,
  children,
  loadingComponent,
  emptyTitle = "No data found",
  emptyDescription = "There's nothing to show here yet.",
  emptyActionLabel,
  onEmptyAction,
  errorTitle = "Something went wrong",
  errorDescription = "We couldn't load the content. Please try again.",
  onRetry,
  className
}: StateWrapperProps) {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!isOnline) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center bg-yellow-50 border border-yellow-200 rounded-lg">
        <WifiOff className="h-12 w-12 text-yellow-600 mb-4" />
        <h3 className="text-lg font-semibold text-yellow-900 font-headline">Offline Mode</h3>
        <p className="text-yellow-700 max-w-md mx-auto mt-2">
          You are currently disconnected. Some features like AI Tutor and generating new lessons require an internet connection.
        </p>
      </div>
    );
  }

  if (state === 'loading') {
    return (
      <div className={cn("space-y-4 w-full", className)}>
        {loadingComponent || (
          <div className="space-y-4">
            <Skeleton className="h-[200px] w-full rounded-xl" />
            <div className="grid grid-cols-2 gap-4">
              <Skeleton className="h-[150px] rounded-xl" />
              <Skeleton className="h-[150px] rounded-xl" />
            </div>
            <Skeleton className="h-[100px] w-full rounded-xl" />
          </div>
        )}
      </div>
    );
  }

  if (state === 'empty') {
    return (
      <div className={cn("flex flex-col items-center justify-center p-12 text-center border-2 border-dashed rounded-xl bg-muted/30", className)}>
        <LayoutGrid className="h-12 w-12 text-muted-foreground mb-4 opacity-50" />
        <h3 className="text-xl font-bold font-headline">{emptyTitle}</h3>
        <p className="text-muted-foreground max-w-sm mx-auto mt-2 mb-6">
          {emptyDescription}
        </p>
        {emptyActionLabel && onEmptyAction && (
          <Button onClick={onEmptyAction} size="lg" className="rounded-full shadow-lg">
            {emptyActionLabel}
          </Button>
        )}
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className={cn("flex flex-col items-center justify-center p-12 text-center bg-destructive/5 border border-destructive/20 rounded-xl", className)}>
        <AlertCircle className="h-12 w-12 text-destructive mb-4" />
        <h3 className="text-xl font-bold font-headline text-destructive">{errorTitle}</h3>
        <p className="text-muted-foreground max-w-sm mx-auto mt-2 mb-6">
          {errorDescription}
        </p>
        {onRetry && (
          <Button onClick={onRetry} variant="outline" className="rounded-full border-destructive text-destructive hover:bg-destructive hover:text-white">
            Try Again
          </Button>
        )}
      </div>
    );
  }

  return <div className={className}>{children}</div>;
}
