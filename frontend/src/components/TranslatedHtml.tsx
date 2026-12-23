import { cn } from "@/lib/utils";

export function TranslatedHtml({ html, className }: { html: string; className?: string }) {
    return (
        <div
            className={cn(
                "story-content",
                className
            )}
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
}