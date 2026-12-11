import { animations } from "@/data/animations";

export default function AnimacoesPage() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="mb-16">
        <h1 className="font-headline text-4xl font-bold text-on-surface mb-4">
          Animações
        </h1>
        <div className="h-1 w-24 bg-primary-container rounded-full" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {animations.map((anim) => (
          <a
            key={anim.file}
            href={`/animations/${anim.file}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <div className="glass-panel p-8 rounded-xl border border-outline-variant/10 hover:border-primary-container/30 transition-all duration-500 group flex flex-col justify-between h-[360px]">
              <div className="space-y-4">
                <span className="material-symbols-outlined text-primary-container text-4xl">
                  {anim.icon}
                </span>
                <h3 className="font-headline text-2xl font-semibold text-primary leading-tight">
                  {anim.title}
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  {anim.description}
                </p>
              </div>
              <div className="flex items-center gap-2 text-secondary opacity-0 group-hover:opacity-100 transition-opacity mt-4">
                <span className="text-xs font-bold uppercase tracking-tighter">
                  Assistir Animação
                </span>
                <span className="material-symbols-outlined text-sm">
                  open_in_new
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
