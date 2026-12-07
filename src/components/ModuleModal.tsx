import * as Dialog from "@radix-ui/react-dialog";
import { Send, X } from "lucide-react";
import { hasLink, type ChildItem, type ModuleItem } from "../types";

interface Props {
  item: ModuleItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const card =
  "group relative flex h-full w-full flex-col rounded-[24px] border border-[#e6ebf3] bg-white p-4 text-left transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] " +
  "hover:z-10 hover:scale-[1.03] hover:border-[#d3e4fb] hover:bg-[#eaf2fd] hover:shadow-[0_22px_45px_-28px_rgba(18,58,96,0.55)] " +
  "focus-visible:z-10 focus-visible:scale-[1.03] focus-visible:border-[#d3e4fb] focus-visible:bg-[#eaf2fd] focus-visible:outline-none " +
  "active:z-10 active:scale-[1.03] active:border-[#d3e4fb] active:bg-[#eaf2fd] sm:p-5";

const pill =
  "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-[13px] font-semibold leading-none text-white sm:px-5 sm:text-[15px]";

function CardBody({ child }: { child: ChildItem }) {
  return (
    <>
      {child.gambar && (
        <img
          src={child.gambar}
          alt=""
          loading="lazy"
          className="aspect-video w-full rounded-2xl object-cover"
        />
      )}

      <div className="flex flex-1 items-center gap-4 pt-5">
        <div className="min-w-0 flex-1">
          <span className="block text-[18px] font-bold leading-snug text-primary sm:text-[20px]">
            {child.nama}
          </span>
          {child.deskripsi && (
            <span className="mt-2 block text-[14px] leading-snug text-primary/55 sm:text-[15px]">
              {child.deskripsi}
            </span>
          )}
        </div>

        <span className={pill}>
          <Send className="h-4 w-4 shrink-0" strokeWidth={2.4} aria-hidden="true" />
          Buka
        </span>
      </div>
    </>
  );
}

export default function ModuleModal({ item, open, onOpenChange }: Props) {
  const children = item.child ?? [];

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-primary/55 backdrop-blur-md data-[state=open]:animate-fade data-[state=closed]:animate-veil-out" />

        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[1240px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[26px] bg-white p-5 shadow-[0_40px_95px_-28px_rgba(4,18,48,0.8)] focus:outline-none data-[state=open]:animate-modal-in data-[state=closed]:animate-modal-out sm:p-7 lg:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="text-[22px] font-extrabold leading-tight tracking-[-0.01em] text-primary sm:text-[26px] lg:text-[28px]">
                {item.modul}
              </Dialog.Title>
              <Dialog.Description className="mt-1.5 text-[13px] text-primary/55 sm:mt-2 sm:text-[15px]">
                Pilih aplikasi yang ingin anda akses
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Tutup"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#eef1f6] text-primary transition hover:bg-[#e3e9f2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:h-11 sm:w-11"
            >
              <X className="h-4.5 w-4.5 sm:h-5 sm:w-5" strokeWidth={2.2} aria-hidden="true" />
            </Dialog.Close>
          </div>

          {children.length === 0 && (
            <p className="mt-4 rounded-xl bg-soft p-3.5 text-[12.5px] text-primary/70">
              Belum ada aplikasi pada modul ini.
            </p>
          )}

          <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-6 lg:grid-cols-3 lg:gap-6">
            {children.map((c, i) => (
              <li
                key={c.nama}
                className="animate-row-in"
                style={{ animationDelay: `${60 + i * 55}ms` }}
              >
                {hasLink(c.link) ? (
                  <a href={c.link} className={card}>
                    <CardBody child={c} />
                  </a>
                ) : (
                  <div className={card}>
                    <CardBody child={c} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
