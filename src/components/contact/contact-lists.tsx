"use server";

import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription } from "../ui/card";
import DeleteButton from "./contact-delete";

export default async function ContactList() {
  const contacts = await prisma.contacts.findMany();
  return (
    <Card className="w-full">
      <CardContent>
        {contacts.length === 0 ? (
          <CardDescription> No Contact Found! </CardDescription>
        ) : (
          <div>
            {contacts.map((contact) => (
              <div className="flex justify-between" key={contact.id}>
                <div>
                  <p>{contact.name}</p>
                  <p>{contact.email}</p>
                  <p> ...................................................</p>
                </div>
                <DeleteButton id={contact.id} />
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
