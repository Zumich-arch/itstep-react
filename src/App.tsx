import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const checkoutSchema = z.object({
  fullName: z.string().trim().min(5, "Введіть щонайменше 5 символів").max(60, "Максимум 60 символів"),
  phone: z.string().regex(/^\+380\d{9}$/, "Введіть телефон у форматі +380XXXXXXXXX"),
  city: z.string().trim().min(5, "Вкажіть місто та відділення"),
  paymentMethod: z.enum(["card", "cod", "invoice"], { error: "Оберіть спосіб оплати" }),
  comment: z.string().max(300, "Максимум 300 символів").optional(),
});

type FormData = z.infer<typeof checkoutSchema>;

export default function CheckoutForm() {
  const { register, handleSubmit, reset, formState } = useForm<FormData>({
    resolver: zodResolver(checkoutSchema),
    mode: "onChange",
    defaultValues: { fullName: "", phone: "", city: "", paymentMethod: undefined, comment: "" },
  });
  const { errors, dirtyFields, isValid, isDirty, isSubmitting } = formState;

  function controlClass(field: keyof FormData) {
    if (errors[field]) return "input-control error";
    if (dirtyFields[field]) return "input-control success";
    return "input-control";
  }

  function feedback(field: keyof FormData) {
    return <div id={field + "-error"} className="error" aria-live="polite">{errors[field]?.message}</div>;
  }

  function submit(data: FormData) {
    console.log("Замовлення", data);
    alert("Замовлення підтверджено!");
    reset();
  }

  return (
    <div className="container">
      <form id="form" onSubmit={handleSubmit(submit)} noValidate>
        <h1>Оформлення замовлення</h1>
        <p className="subtitle">Заповніть дані для доставки товару</p>

        <div className={controlClass("fullName")}>
          <label htmlFor="fullName">ПІБ отримувача</label>
          <input id="fullName" placeholder="Іван Петренко" autoComplete="name" aria-describedby="fullName-error" {...register("fullName")} />
          {feedback("fullName")}
        </div>
        <div className={controlClass("phone")}>
          <label htmlFor="phone">Номер телефону</label>
          <input id="phone" type="tel" placeholder="+380XXXXXXXXX" autoComplete="tel" aria-describedby="phone-error" {...register("phone")} />
          {feedback("phone")}
        </div>
        <div className={controlClass("city")}>
          <label htmlFor="city">Місто та відділення доставки</label>
          <input id="city" placeholder="Київ, відділення №12" aria-describedby="city-error" {...register("city")} />
          {feedback("city")}
        </div>
        <div className={controlClass("paymentMethod")}>
          <label htmlFor="paymentMethod">Спосіб оплати</label>
          <select id="paymentMethod" aria-describedby="paymentMethod-error" {...register("paymentMethod")}>
            <option value="">Оберіть спосіб оплати...</option>
            <option value="card">Оплата карткою онлайн</option>
            <option value="cod">Післяплата (при отриманні)</option>
            <option value="invoice">Безготівковий розрахунок</option>
          </select>
          {feedback("paymentMethod")}
        </div>
        <div className={controlClass("comment")}>
          <label htmlFor="comment">Коментар до замовлення</label>
          <textarea id="comment" rows={3} placeholder="Побажання щодо доставки (необов'язково)" aria-describedby="comment-error" {...register("comment")} />
          {feedback("comment")}
        </div>

        <button type="submit" disabled={!isValid || !isDirty || isSubmitting}>Підтвердити замовлення</button>
      </form>
    </div>
  );
}
