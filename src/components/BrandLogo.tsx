import Link from 'next/link';
import { BookOpen } from 'lucide-react';

interface BrandLogoProps {
    className?: string;
}

export function BrandLogo({ className = '' }: BrandLogoProps) {
    return (
        <Link
            href="/"
            className={`group inline-flex items-center gap-2.5 text-stone-900 transition-opacity hover:opacity-85 ${className}`}
            aria-label="FictionBlog — Home"
        >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-900 text-stone-50 shadow-sm transition-transform duration-200 group-hover:-rotate-3">
        <BookOpen className="h-4 w-4 stroke-[2.2]" />
      </span>
            <span className="text-lg font-bold tracking-tight">
        Fiction<span className="font-normal text-stone-500">Blog</span>
      </span>
        </Link>
    );
}