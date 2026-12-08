import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type z } from "zod";
import { visitorSchema } from "../schemas";
import { useLibrary } from "../context/LibraryContext";
import type { Visitor } from "../types";
import { FormActions, Modal, PageHeading, RecordsTable, TableControls } from "../components/LibraryUI";
import { compare, matches, useTableControls } from "../components/tableControls";
import styles from "../library.module.css";

type VisitorFields = z.infer<typeof visitorSchema>;

function VisitorForm({ visitor, close }: { visitor?: Visitor; close: () => void }) {
  const { saveVisitor } = useLibrary();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<VisitorFields>({
    resolver: zodResolver(visitorSchema),
    defaultValues: visitor ?? { fullName: "", phone: "" },
  });
  return (
    <Modal title={visitor ? "Редагувати відвідувача" : "Новий відвідувач"} close={close}>
      <form noValidate className={styles.form} onSubmit={handleSubmit((data) => {
        saveVisitor(data, visitor?.id);
        close();
      })}>
        <label>ПІБ<input aria-invalid={!!errors.fullName} {...register("fullName")} />
          {errors.fullName && <span className={styles.error} role="alert">{errors.fullName.message}</span>}
        </label>
        <label>Телефон<input type="tel" aria-invalid={!!errors.phone} {...register("phone")} />
          {errors.phone && <span className={styles.error} role="alert">{errors.phone.message}</span>}
        </label>
        <FormActions close={close} pending={isSubmitting} />
      </form>
    </Modal>
  );
}

export function VisitorsPage() {
  const { visitors } = useLibrary();
  const [editing, setEditing] = useState<Visitor | "new" | null>(null);
  const controls = useTableControls("id");
  const field = controls.sort === "fullName" ? "fullName" : "id";
  const visible = visitors.filter((person) => matches(controls.query, person.fullName, person.phone))
    .sort((a, b) => compare(a[field], b[field]));
  return (
    <>
      <PageHeading title="Відвідувачі" count={visitors.length}><button onClick={() => setEditing("new")}>Додати відвідувача</button></PageHeading>
      <TableControls controls={controls} options={[["id", "ID"], ["fullName", "ПІБ"]]} placeholder="ПІБ або телефон" />
      <RecordsTable headers={["ID", "ПІБ", "Телефон", "Дії"]} empty={!visible.length}>
        {visible.map((visitor) => (
          <tr key={visitor.id}>
            <td>{visitor.id}</td><td><strong>{visitor.fullName}</strong></td><td>{visitor.phone}</td>
            <td><button className={styles.secondary} onClick={() => setEditing(visitor)}>Редагувати</button></td>
          </tr>
        ))}
      </RecordsTable>
      {editing && <VisitorForm visitor={editing === "new" ? undefined : editing} close={() => setEditing(null)} />}
    </>
  );
}
