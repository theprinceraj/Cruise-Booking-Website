/** One step of the booking form: a heading, a line of help and the fields. */
export default function FormSection({ id, title, hint, children }) {
    return (
        <section
            id={id}
            aria-labelledby={`${id}-title`}
            tabIndex={-1}
            className="scroll-mt-4 rounded-3xl bg-white px-4 py-7 shadow-lift outline-none sm:p-8">
            <h2 id={`${id}-title`} className="signboard text-2xl sm:text-3xl">
                {title}
            </h2>
            {hint && <p className="mt-2 max-w-[52ch] text-ink-soft">{hint}</p>}
            <div className="mt-5">{children}</div>
        </section>
    );
}
