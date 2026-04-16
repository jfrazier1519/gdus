import React, { useState } from "react";
import Button from "../shared/Button";
import { useSiteContent } from "../../hooks/useSiteContent.js";

const labelCls =
  "mb-2 block text-[11px] font-medium uppercase tracking-[0.14em] text-stone-500";

const fieldCls =
  "w-full rounded-none border border-white/[0.08] bg-stone-950/80 px-3 py-2.5 text-sm text-stone-200 placeholder:text-stone-600 transition-colors focus:border-cottage-green-primary/45 focus:outline-none focus:ring-2 focus:ring-cottage-green-primary/20";

const QuoteForm = () => {
  const { forms } = useSiteContent();
  const fq = forms.quote;

  const initialState = {
    firstName: "",
    lastName: "",
    email: "",
  };

  const [values, setValues] = useState(initialState);
  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("success");
    setMessage(fq.success);
    setValues(initialState);
    setTimeout(() => {
      setStatus(null);
      setMessage("");
    }, 5000);
  };

  return (
    <div className="w-full">
      <form
        className="flex w-full flex-col gap-4 md:gap-5"
        onSubmit={handleSubmit}
      >
        <div className="border-b border-white/10 pb-5">
          <h3 className="font-display text-lg font-semibold tracking-tight text-stone-100 md:text-xl">
            {fq.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-stone-500">
            {fq.subtitle}
          </p>
        </div>

        {status ? (
          <div
            className="rounded-none border border-cottage-green-primary/25 bg-cottage-green-primary/10 px-4 py-3 text-center text-sm text-stone-200"
            role="status"
          >
            {message}
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
          <div>
            <label className={labelCls} htmlFor="qf-firstName">
              {fq.fields.firstName}
            </label>
            <input
              id="qf-firstName"
              type="text"
              name="firstName"
              value={values.firstName}
              onChange={handleChange}
              placeholder={fq.placeholders.firstName}
              autoComplete="given-name"
              className={fieldCls}
            />
          </div>
          <div>
            <label className={labelCls} htmlFor="qf-lastName">
              {fq.fields.lastName}
            </label>
            <input
              id="qf-lastName"
              type="text"
              name="lastName"
              value={values.lastName}
              onChange={handleChange}
              placeholder={fq.placeholders.lastName}
              autoComplete="family-name"
              className={fieldCls}
            />
          </div>
        </div>

        <div>
          <label className={labelCls} htmlFor="qf-email">
            {fq.fields.email}
          </label>
          <input
            id="qf-email"
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            placeholder={fq.placeholders.email}
            required
            autoComplete="email"
            className={fieldCls}
          />
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full">
          {fq.submit}
        </Button>
      </form>
    </div>
  );
};

export default QuoteForm;
