import { Frame37708 } from "../Frame37708/Frame37708.jsx";

export const BannerProperty1Desktop = ({
  property1 = "desktop",
  text = "undefined",
  className,
  ...props
}) => {
  const variantsClassName = "property-1-" + property1;

  return (
    <div
      className={
        "bg-[#f3f3f3] rounded-2xl pt-6 pr-6 pb-6 pl-[34px] flex flex-row items-center justify-between h-[185px] relative " +
        className +
        " " +
        variantsClassName
      }
    >
      <Frame37708
        text="84%"
        className="!shrink-0 !w-[311px] !h-[149.71px]"
      ></Frame37708>
      <div className="flex flex-col gap-[11px] items-center justify-start shrink-0 relative">
        <div className="text-[#071330] text-left font-['Roboto-Black',_sans-serif] text-[26px] leading-[26.8px] font-black relative self-stretch">
          Luxury All-Inclusive
          <br />
          Riviera Cancun Vacation{" "}
        </div>
        <div className="flex flex-col gap-[5.5px] items-start justify-start self-stretch shrink-0 relative">
          <div className="flex flex-row gap-[6.19px] items-center justify-start shrink-0 w-[421.97px] relative">
            <div className="shrink-0 w-[17px] h-5 relative overflow-hidden">
              <img
                className="w-[114.73%] h-[103.25%] absolute right-[-1.02%] left-[-13.71%] bottom-[1.71%] top-[-4.96%] overflow-visible"
                style={{ aspectRatio: "19.5/20.65" }}
                src="bed0.svg"
              />
            </div>
            <div
              className="text-[#071330] text-left font-['Roboto-Bold',_sans-serif] text-xs leading-[17.18px] font-bold relative w-[395.85px]"
              style={{ letterSpacing: "-0.025em" }}
            >
              Deluxe Room for two adults at the 5-Star Hyatt Zilara Riviera Maya{" "}
            </div>
          </div>
          <div className="flex flex-row gap-[6.19px] items-start justify-start self-stretch shrink-0 relative">
            <img
              className="shrink-0 w-[14.67px] h-[14.67px] relative overflow-visible"
              style={{ aspectRatio: "1" }}
              src="local-bar0.svg"
            />
            <div
              className="text-[#071330] text-left font-['-',_sans-serif] text-xs leading-[17.18px] font-normal relative w-[448.77px]"
              style={{ letterSpacing: "-0.025em" }}
            >
              <span>
                <span className="bullet-12-span">
                  Unlimited-Luxury, Where Everything’s Included:
                </span>
                <span className="bullet-12-span2">
                  Unlimited Dining, Drinks,
                  <br />
                  Wifi, Entertainment, Resort &amp; Beach Amenities!
                </span>
              </span>{" "}
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#ffd174] rounded-xl border-solid border-[#ffd174] border pt-[21px] pr-[41px] pb-[21px] pl-[41px] flex flex-col gap-item-spacing-10 items-center justify-center shrink-0 h-36 min-w-[248.34px] relative">
        <div className="flex flex-col gap-0 items-start justify-start shrink-0 relative">
          <div className="text-color-grey-15 text-left font-exploria-poconos-99webflowio-roboto-bold-upper-font-family text-exploria-poconos-99webflowio-roboto-bold-upper-font-size leading-exploria-poconos-99webflowio-roboto-bold-upper-line-height font-exploria-poconos-99webflowio-roboto-bold-upper-font-weight uppercase relative flex items-center justify-start">
            Offer expires:{" "}
          </div>
        </div>
        <div className="flex flex-row gap-item-spacing-xxs items-center justify-center shrink-0 relative">
          <div className="flex flex-col gap-0 items-center justify-center shrink-0 relative">
            <div className="flex flex-col gap-0 items-start justify-start shrink-0 relative">
              <div className="text-color-grey-15 text-left font-exploria-poconos-99webflowio-roboto-bold-font-family text-exploria-poconos-99webflowio-roboto-bold-font-size leading-exploria-poconos-99webflowio-roboto-bold-line-height font-exploria-poconos-99webflowio-roboto-bold-font-weight relative flex items-center justify-start">
                00{" "}
              </div>
            </div>
            <div className="flex flex-col gap-0 items-start justify-start shrink-0 relative">
              <div className="text-color-azure-20 text-left font-exploria-poconos-99webflowio-roboto-regular-upper-font-family text-exploria-poconos-99webflowio-roboto-regular-upper-font-size leading-exploria-poconos-99webflowio-roboto-regular-upper-line-height font-exploria-poconos-99webflowio-roboto-regular-upper-font-weight uppercase relative flex items-center justify-start">
                hr{" "}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-0 items-start justify-start shrink-0 relative">
            <div className="text-color-grey-15 text-left font-exploria-poconos-99webflowio-roboto-bold-font-family text-exploria-poconos-99webflowio-roboto-bold-font-size leading-exploria-poconos-99webflowio-roboto-bold-line-height font-exploria-poconos-99webflowio-roboto-bold-font-weight relative flex items-center justify-start">
              :{" "}
            </div>
          </div>
          <div className="flex flex-col gap-0 items-center justify-center shrink-0 relative">
            <div className="flex flex-col gap-0 items-start justify-start shrink-0 relative">
              <div className="text-color-grey-15 text-left font-exploria-poconos-99webflowio-roboto-bold-font-family text-exploria-poconos-99webflowio-roboto-bold-font-size leading-exploria-poconos-99webflowio-roboto-bold-line-height font-exploria-poconos-99webflowio-roboto-bold-font-weight relative flex items-center justify-start">
                44{" "}
              </div>
            </div>
            <div className="flex flex-col gap-0 items-start justify-start shrink-0 relative">
              <div className="text-color-azure-20 text-left font-exploria-poconos-99webflowio-roboto-regular-upper-font-family text-exploria-poconos-99webflowio-roboto-regular-upper-font-size leading-exploria-poconos-99webflowio-roboto-regular-upper-line-height font-exploria-poconos-99webflowio-roboto-regular-upper-font-weight uppercase relative flex items-center justify-start">
                min{" "}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-0 items-start justify-start shrink-0 relative">
            <div className="text-color-grey-15 text-left font-exploria-poconos-99webflowio-roboto-bold-font-family text-exploria-poconos-99webflowio-roboto-bold-font-size leading-exploria-poconos-99webflowio-roboto-bold-line-height font-exploria-poconos-99webflowio-roboto-bold-font-weight relative flex items-center justify-start">
              :{" "}
            </div>
          </div>
          <div className="flex flex-col gap-0 items-center justify-center shrink-0 relative">
            <div className="flex flex-col gap-0 items-start justify-start shrink-0 relative">
              <div className="text-color-grey-15 text-left font-exploria-poconos-99webflowio-roboto-bold-font-family text-exploria-poconos-99webflowio-roboto-bold-font-size leading-exploria-poconos-99webflowio-roboto-bold-line-height font-exploria-poconos-99webflowio-roboto-bold-font-weight relative flex items-center justify-start">
                58{" "}
              </div>
            </div>
            <div className="flex flex-col gap-0 items-start justify-start shrink-0 relative">
              <div className="text-color-azure-20 text-left font-exploria-poconos-99webflowio-roboto-regular-upper-font-family text-exploria-poconos-99webflowio-roboto-regular-upper-font-size leading-exploria-poconos-99webflowio-roboto-regular-upper-line-height font-exploria-poconos-99webflowio-roboto-regular-upper-font-weight uppercase relative flex items-center justify-start">
                sec{" "}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
