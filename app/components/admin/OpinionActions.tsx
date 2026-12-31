"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DropdownMenu } from "radix-ui";
import { Ellipsis, Eye, Pencil } from "lucide-react";
import { changeOpinion, deleteOpinion, type OpinionChange } from "@/app/admin/actions";
import { isScheduled, type OpinionSummary } from "@/lib/opinion-types";
import { ConfirmDialog, useNotify } from "./ui";

type Choice = OpinionChange | "delete";

const dialogs: Record<
  Choice,
  { title: string; description: string; action: string; done: string; danger?: boolean }
> = {
  publish: {
    title: "Publish this article?",
    description: "It will appear on the Opinion page straight away.",
    action: "Publish",
    done: "Article published.",
  },
  republish: {
    title: "Republish with today's date?",
    description:
      "The original publication date is replaced with the current date and time, and the article moves to the top of the Opinion page. The old date cannot be brought back.",
    action: "Republish",
    done: "Article republished with a new date.",
  },
  unpublish: {
    title: "Unpublish this article?",
    description:
      "Readers will no longer be able to open it. It is kept as a draft, and its original publication date is kept too.",
    action: "Unpublish",
    done: "Article unpublished. It is now a draft.",
  },
  archive: {
    title: "Move to Archive",
    description:
      "Are you sure you want to move this article to Archive? It will no longer appear on the Opinion page.",
    action: "Move to Archive",
    done: "Article successfully moved to Archive.",
  },
  restore: {
    title: "Restore to Opinion",
    description: "It will leave the Archive. If it is published, it appears on the Opinion page again.",
    action: "Restore to Opinion",
    done: "Article restored to Opinion.",
  },
  delete: {
    title: "Delete this article forever?",
    description:
      "The article and its images will be deleted and cannot be recovered. To keep it but hide it from the Opinion page, use Move to Archive instead.",
    action: "Delete forever",
    done: "Article deleted.",
    danger: true,
  },
};

const item =
  "cursor-pointer rounded px-3 py-2 text-sm outline-none data-[highlighted]:bg-[#e8eef4]";

export default function OpinionActions({ opinion }: { opinion: OpinionSummary }) {
  const [choice, setChoice] = useState<Choice>("archive");
  const [open, setOpen] = useState(false);
  const notify = useNotify();
  const router = useRouter();
  const dialog = dialogs[choice];
  const icon =
    "flex size-10 items-center justify-center rounded-md text-[#3f4c58] hover:bg-[#e8eef4] hover:text-[#021B2C]";

  const choose = (next: Choice) => {
    setChoice(next);
    setOpen(true);
  };

  async function confirm() {
    const result =
      choice === "delete"
        ? await deleteOpinion(opinion.id, "DELETE")
        : await changeOpinion(opinion.id, choice);
    if (!result.ok) {
      notify(result.error, { error: true });
      return false;
    }
    notify(dialog.done);
    router.refresh();
    return true;
  }

  return (
    <div className="flex items-center justify-end">
      <Link href={`/admin/opinions/${opinion.id}/edit`} className={icon} title="Edit">
        <Pencil className="size-4.5" />
        <span className="sr-only">Edit {opinion.title}</span>
      </Link>
      <Link href={`/admin/opinions/${opinion.id}/preview`} className={icon} title="Preview">
        <Eye className="size-4.5" />
        <span className="sr-only">Preview {opinion.title}</span>
      </Link>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger className={icon} aria-label={`More actions for ${opinion.title}`}>
          <Ellipsis className="size-5" />
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            align="end"
            className="z-50 min-w-48 rounded-md border border-[#dbe1e6] bg-white p-1.5 font-interface text-[#0f1f2c] shadow-lg"
          >
            {opinion.status === "draft" ? (
              <DropdownMenu.Item className={item} onSelect={() => choose("publish")}>
                Publish
              </DropdownMenu.Item>
            ) : (
              <DropdownMenu.Item className={item} onSelect={() => choose("unpublish")}>
                Unpublish
              </DropdownMenu.Item>
            )}
            {opinion.publishedAt && !opinion.archived && !isScheduled(opinion) && (
              <DropdownMenu.Item className={item} onSelect={() => choose("republish")}>
                Republish with today&apos;s date
              </DropdownMenu.Item>
            )}
            {opinion.archived ? (
              <DropdownMenu.Item className={item} onSelect={() => choose("restore")}>
                Restore to Opinion
              </DropdownMenu.Item>
            ) : (
              <DropdownMenu.Item className={item} onSelect={() => choose("archive")}>
                Move to Archive
              </DropdownMenu.Item>
            )}
            <DropdownMenu.Separator className="my-1.5 h-px bg-[#dbe1e6]" />
            <DropdownMenu.Item className={`${item} text-[#a4231a]`} onSelect={() => choose("delete")}>
              Delete
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={dialog.title}
        description={dialog.description}
        action={dialog.action}
        danger={dialog.danger}
        typeToConfirm={choice === "delete" ? "DELETE" : undefined}
        onConfirm={confirm}
      >
        <p className="border-l-2 border-[#bcc6cf] pl-3 font-semibold">{opinion.title}</p>
      </ConfirmDialog>
    </div>
  );
}
