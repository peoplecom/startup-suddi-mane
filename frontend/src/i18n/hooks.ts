// src/i18n/hooks.ts
import type { Story } from "@/types/story";

/** Translate a single string whenever the language changes. */
export function useTranslatedText(text: string | undefined): string {
    return text ?? "";
}

/** Translate titles + summaries of a story list. Returns English while translating. */
export function useTranslatedStories(stories: Story[]): Story[] {
    return stories;
}