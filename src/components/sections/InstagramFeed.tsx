import { SectionHeading } from "@/components/ui/SectionHeading";
import { instagramFeed, site } from "@/content/site";

/**
 * Bloco com posts escolhidos do Instagram, pelo embed oficial (iframe), carregado só quando chega perto da tela.
 * Não baixamos nem hospedamos as imagens: elas continuam no Instagram.
 */
export function InstagramFeed() {
  return (
    <section aria-labelledby="instagram-title" className="py-14 md:py-20">
      <div className="container-flua">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="instagram-title"
            eyebrow={instagramFeed.eyebrow}
            title={instagramFeed.title}
            lead={instagramFeed.lead}
          />
          <a
            href={site.contact.instagram.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-seaweed px-6 py-3 font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            Seguir {site.contact.instagram.handle} <span aria-hidden>↗</span>
          </a>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {instagramFeed.posts.map((code, i) => (
            <li
              key={code}
              className={`overflow-hidden rounded-card border border-ink/10 bg-white ${i > 0 ? "hidden md:block" : ""}`}
            >
              <iframe
                src={`https://www.instagram.com/p/${code}/embed/`}
                title={`Post do Instagram do FLUA (${i + 1} de ${instagramFeed.posts.length})`}
                loading="lazy"
                className="h-[34rem] w-full border-0"
                scrolling="no"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
