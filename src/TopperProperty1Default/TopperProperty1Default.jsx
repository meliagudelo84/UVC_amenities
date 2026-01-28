import { ButtonStateSmall } from "../ButtonStateSmall/ButtonStateSmall.jsx";

export const TopperProperty1Default = ({
  property1 = "default",
  text = "Amenities",
  className,
  ...props
}) => {
  const variantsClassName = "property-1-" + property1;

  return (
    <div
      className={
        "bg-color-white-solid pt-3 pb-3 flex flex-row gap-0 items-center justify-center relative " +
        className +
        " " +
        variantsClassName
      }
      style={{ boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.25)" }}
    >
      <div className="flex flex-row gap-item-spacing-38317 items-center justify-start shrink-0 w-[1200px] max-w-width-1200 relative">
        <div className="p-2.5 flex flex-col gap-2.5 items-start justify-start shrink-0 w-[197px] relative">
          <img
            className="border-solid border-[transparent] border self-stretch shrink-0 h-[23px] relative"
            style={{ objectFit: "cover" }}
            src="vacation-vip-full-color-horiz0.png"
          />
        </div>
        <div className="flex flex-row gap-item-spacing-32 items-center justify-start shrink-0 relative">
          <div className="flex flex-row gap-item-spacing-s items-start justify-center shrink-0 relative">
            <div className="flex flex-col gap-0 items-start justify-start shrink-0 w-[45.56px] relative">
              <div className="text-[#d2586b] text-left font-exploria-poconos-99webflowio-semantic-link-upper-font-family text-exploria-poconos-99webflowio-semantic-link-upper-font-size leading-exploria-poconos-99webflowio-semantic-link-upper-line-height font-exploria-poconos-99webflowio-semantic-link-upper-font-weight uppercase relative flex items-center justify-start">
                Home{" "}
              </div>
            </div>
            <div className="flex flex-col gap-0 items-start justify-start shrink-0 w-[145.31px] relative">
              <div className="text-color-grey-13 text-left font-exploria-poconos-99webflowio-semantic-link-upper-font-family text-exploria-poconos-99webflowio-semantic-link-upper-font-size leading-exploria-poconos-99webflowio-semantic-link-upper-line-height font-exploria-poconos-99webflowio-semantic-link-upper-font-weight uppercase relative flex items-center justify-start">
                ACCOMMODATIONS{" "}
              </div>
            </div>
            <div className="flex flex-col gap-0 items-start justify-start shrink-0 w-[80.77px] relative">
              <div className="text-color-grey-13 text-left font-exploria-poconos-99webflowio-semantic-link-upper-font-family text-exploria-poconos-99webflowio-semantic-link-upper-font-size leading-exploria-poconos-99webflowio-semantic-link-upper-line-height font-exploria-poconos-99webflowio-semantic-link-upper-font-weight uppercase relative flex items-center justify-start">
                {text}{" "}
              </div>
            </div>
            <div className="flex flex-col gap-0 items-start justify-start shrink-0 w-[108.44px] relative">
              <div className="text-color-grey-13 text-left font-exploria-poconos-99webflowio-semantic-link-upper-font-family text-exploria-poconos-99webflowio-semantic-link-upper-font-size leading-exploria-poconos-99webflowio-semantic-link-upper-line-height font-exploria-poconos-99webflowio-semantic-link-upper-font-weight uppercase relative flex items-center justify-start">
                THINGS TO DO{" "}
              </div>
            </div>
            <div className="flex flex-col gap-0 items-start justify-start shrink-0 w-[108.44px] relative">
              <div className="text-color-grey-13 text-left font-exploria-poconos-99webflowio-semantic-link-upper-font-family text-exploria-poconos-99webflowio-semantic-link-upper-font-size leading-exploria-poconos-99webflowio-semantic-link-upper-line-height font-exploria-poconos-99webflowio-semantic-link-upper-font-weight uppercase relative flex items-center justify-start">
                ALL-INCLUSIVE{" "}
              </div>
            </div>
          </div>
          <ButtonStateSmall
            state="small"
            className="!shrink-0"
          ></ButtonStateSmall>
        </div>
      </div>
    </div>
  );
};
