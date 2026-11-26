import FormBook from "../reusable/FormBook";
import Rectangle from "../reusable/Rectangle";
import LinesBlock from "../reusable/LinesBlock";

export default function MainBook() {
  return (
    <main className="h-133.5 md:h-108.75 xl:h-80 bg-neutral-0 relative z-0">
      <Rectangle style="invisible xl:visible absolute top-0 right-[31%] rounded-br-[100px]" />
      <FormBook />
      <LinesBlock style="invisible xl:visible absolute right-[43.40%] top-41.5" />
    </main>
  );
}
