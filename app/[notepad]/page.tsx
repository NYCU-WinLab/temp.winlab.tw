"use client";

import { supabase } from "@/lib/supabase";
import { useEffect, useRef, useState, use } from "react";

export default function NotepadPage({
  params,
}: {
  params: Promise<{ notepad: string }>;
}) {
  const { notepad: notepadId } = use(params);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const contentRef = useRef("");
  const lastLocalEdit = useRef(0);

  useEffect(() => {
    async function init() {
      const { data } = await supabase
        .from("notepads")
        .select("content")
        .eq("id", notepadId)
        .single();

      if (data) {
        setContent(data.content);
        contentRef.current = data.content;
      } else {
        await supabase
          .from("notepads")
          .insert({ id: notepadId, content: "" });
      }
      setLoading(false);
    }

    init();

    const channel = supabase
      .channel(`notepad:${notepadId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "notepads",
          filter: `id=eq.${notepadId}`,
        },
        (payload) => {
          const remote = payload.new.content;
          const isTyping = Date.now() - lastLocalEdit.current < 1000;
          if (!isTyping && remote !== contentRef.current) {
            contentRef.current = remote;
            setContent(remote);
          }
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [notepadId]);

  const saveTimeout = useRef<ReturnType<typeof setTimeout>>(null);

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    const value = e.target.value;
    setContent(value);
    contentRef.current = value;
    lastLocalEdit.current = Date.now();

    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    saveTimeout.current = setTimeout(async () => {
      await supabase
        .from("notepads")
        .update({ content: value, updated_at: new Date().toISOString() })
        .eq("id", notepadId);
    }, 300);
  }

  if (loading) {
    return (
      <div className="flex min-h-[calc(100dvh-5rem)] items-center justify-center">
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl">
      <textarea
        className="min-h-[calc(100dvh-5rem)] w-full resize-none bg-background p-6 font-mono text-sm leading-relaxed outline-none"
        value={content}
        onChange={handleChange}
        placeholder="Start typing..."
        autoFocus
      />
    </div>
  );
}
