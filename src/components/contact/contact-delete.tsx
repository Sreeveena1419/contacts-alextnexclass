"use client";

import { deleteContact } from "@/action/contact-action";
import { Button } from "../ui/button";
import { Trash } from "lucide-react";
import { toast } from "sonner";

export default function DeleteButton(data: { id: string }) {
  return (
    <Button
      variant="destructive"
      onClick={async () => {
        await deleteContact(data.id);
        toast.message("contact deleted Successfully");
      }}
    >
      <Trash />
    </Button>
  );
}
