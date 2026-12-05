"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Icons } from "@/components/icons";

interface Props {
  title: string;
  project: string;
  description: string;
  date?: string;
  href: string;
  status?: string;
  tags?: readonly string[];
}

export function OpenSourceCard({
  title, project, description, date, href, status, tags,
}: Props) {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <li
      className="relative ml-10 py-4 group cursor-pointer"
      onClick={() => description && setIsExpanded(!isExpanded)}
    >
      <div className="flex flex-1 flex-col justify-start gap-1">
        {date && <time className="text-xs text-muted-foreground">{date}</time>}
        <h2 className="font-semibold leading-none flex items-center gap-1">
          {title}
          <ChevronRightIcon
            className={cn(
              "size-4 transition-all duration-300 ease-out opacity-0 group-hover:translate-x-1 group-hover:opacity-100",
              isExpanded ? "rotate-90" : "rotate-0"
            )}
          />
          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="ml-auto inline-flex opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label={`Open ${title} on GitHub`}
          >
            <Icons.github className="size-3.5" />
          </Link>
        </h2>
        <p className="text-sm text-muted-foreground">{project}</p>
        {description && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: isExpanded ? 1 : 0,
              height: isExpanded ? "auto" : 0,
            }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="prose dark:prose-invert text-sm text-muted-foreground overflow-hidden"
          >
            {description}
          </motion.div>
        )}
        <div className="mt-1 flex flex-row flex-wrap gap-1">
          {status && <Badge variant="secondary" className="text-xs">{status}</Badge>}
          {tags?.map((tag) => (
            <Badge key={tag} className="text-xs">{tag}</Badge>
          ))}
        </div>
      </div>
    </li>
  );
}