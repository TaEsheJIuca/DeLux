"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setFailed(false);
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name") ?? "",
          phone: data.get("phone") ?? "",
          comment: data.get("comment") ?? "",
        }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setSubmitted(true);
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center gap-4 rounded-2xl border border-primary/30 bg-card p-8 text-center">
        <CheckCircle2 aria-hidden className="size-12 text-primary" />
        <h3 className="text-2xl font-semibold">Заявка отправлена</h3>
        <p className="max-w-sm text-base text-muted-foreground">
          Перезвоним в течение 15 минут, ответим на вопросы и подберём удобное
          время замера.
        </p>
      </div>
    );
  }

  return (
    <form
      className="space-y-5 rounded-2xl border bg-card p-6 shadow-lg shadow-black/20 sm:p-8"
      onSubmit={handleSubmit}
    >
      <div className="space-y-2">
        <h3 className="text-2xl font-semibold">Оставьте заявку</h3>
        <p className="text-base text-muted-foreground">
          Перезвоним в течение 15 минут и рассчитаем стоимость.
        </p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="lead-name" className="text-base">Имя</Label>
        <Input
          id="lead-name"
          name="name"
          autoComplete="name"
          placeholder="Как к вам обращаться"
          className="h-11 md:text-base"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="lead-phone" className="text-base">Телефон</Label>
        <Input
          id="lead-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+7 (___) ___-__-__"
          className="h-11 md:text-base"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="lead-comment" className="text-base">Комментарий</Label>
        <Textarea
          id="lead-comment"
          name="comment"
          rows={3}
          placeholder="Например: гостиная 18 м², хочу световые линии"
          className="md:text-base"
        />
      </div>
      {failed ? (
        <p
          role="alert"
          className="flex items-start gap-2 text-base text-destructive"
        >
          <TriangleAlert aria-hidden className="mt-1 size-5 shrink-0" />
          Не удалось отправить заявку. Позвоните нам или попробуйте ещё раз.
        </p>
      ) : null}
      <Button
        type="submit"
        size="lg"
        className="h-12 w-full text-base"
        disabled={pending}
      >
        {pending ? "Отправляем…" : "Получить расчёт"}
        <ArrowRight aria-hidden />
      </Button>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
      </p>
    </form>
  );
}
