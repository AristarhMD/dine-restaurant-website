import Button from "../reusable/Button";

export default function Action() {
  return (
    <section className="relative h-82 md:h-68 xl:h-60 overflow-hidden flex items-center">
      <picture>
        <source
          media="(min-width: 1280px)"
          srcSet="/images/booking/hero-bg-desktop.jpg 1x, /images/booking/hero-bg-desktop@2x.jpg 2x"
        />
        <source
          media="(min-width: 768px)"
          srcSet="/images/booking/hero-bg-tablet.jpg 1x, /images/booking/hero-bg-tablet@2x.jpg 2x"
        />
        <img
          src="/images/booking/hero-bg-mobile.jpg"
          srcSet="/images/booking/hero-bg-mobile.jpg 1x, /images/booking/hero-bg-mobile@2x.jpg 2x"
          alt="Photo of the dishes"
          className="absolute w-full top-0 left-0 object-cover object-center -z-1"
        />
      </picture>
      <div className="mx-auto w-[87.2%] md:w-[89.71%] xl:w-[77.08%] flex flex-col items-center text-center gap-5 md:gap-6 xl:justify-between xl:flex-row">
        <h3 className="secType text-neutral-0">Ready to make a reservation?</h3>
        <Button type="btnTOne" />
      </div>
    </section>
  );
}
