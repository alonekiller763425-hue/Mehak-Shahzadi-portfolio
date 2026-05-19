import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  preview: string;
  title: string;
  description: string;
  link: string;
};

export const ProjectCard = ({
  preview,
  title,
  description,
  link,
}: ProjectCardProps) => {
  const isImagePreview =
    /\.(png|jpe?g|webp|gif|svg|avif)$/i.test(preview);
  const isExternalLink = /^https?:\/\//i.test(link);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-[#2A0E61] bg-[#0300145d] shadow-lg shadow-[#2A0E61]/30">
      <div className="relative h-[230px] w-full overflow-hidden bg-[#050118] md:h-[260px]">
        {isImagePreview ? (
          <Image
            src={preview}
            alt={`${title} preview`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <iframe
            src={preview}
            title={`${title} live preview`}
            loading="lazy"
            className="h-[760px] w-[1200px] origin-top-left scale-[0.29] border-0 sm:scale-[0.34] md:scale-[0.32] lg:scale-[0.26] xl:scale-[0.31]"
            tabIndex={-1}
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl font-semibold text-white">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-gray-300">
          {description}
        </p>
        <Link
          href={link}
          target={isExternalLink ? "_blank" : undefined}
          rel={isExternalLink ? "noreferrer noopener" : undefined}
          className="button-primary mt-6 inline-flex w-full items-center justify-center rounded-lg px-4 py-3 text-center font-semibold text-white transition hover:text-white"
        >
          Live Preview
        </Link>
      </div>
    </article>
  );
};
