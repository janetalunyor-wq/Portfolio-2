export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-muted-foreground sm:flex-row">
        <p className="font-heading font-semibold text-foreground">
          Janet<span className="text-primary">Mary</span>
        </p>
        <p>
          &copy; {new Date().getFullYear()} Janet Mary. Designed with passion.
        </p>
      </div>
    </footer>
  )
}
