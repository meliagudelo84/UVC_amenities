import { TopperProperty1Default } from "../TopperProperty1Default/TopperProperty1Default.jsx";
import { ButtonStateDefault } from "../ButtonStateDefault/ButtonStateDefault.jsx";
import { BannerProperty1Desktop } from "../BannerProperty1Desktop/BannerProperty1Desktop.jsx";
import { FooterDesktop } from "../FooterDesktop/FooterDesktop.jsx";

export const AmenitiesD = ({ className, ...props }) => {
  return (
    <div
      className={
        "bg-color-white-solid flex flex-col gap-0 items-start justify-start min-h-width-1200 relative " +
        className
      }
    >
      <TopperProperty1Default
        text="Amenities"
        className="!shrink-0 !w-[1920px]"
      ></TopperProperty1Default>
      <div className="bg-color-grey-96 pt-12 pr-10 pb-12 pl-10 flex flex-col gap-0 items-center justify-center w-[100%] shrink-0 max-w-width-1920 relative">
        <div
          className="bg-color-white-solid rounded-[32px] p-12 flex flex-col gap-12 items-start justify-start shrink-0 max-w-width-1200 relative overflow-hidden"
          style={{ boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.30)" }}
        >
          <div className="flex flex-row gap-item-spacing-l items-start justify-start shrink-0 relative">
            <div className="flex flex-col items-start justify-between shrink-0 h-[275px] relative">
              <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                <div className="flex flex-col gap-8 items-start justify-start self-stretch shrink-0 relative">
                  <div className="text-color-grey-20 text-left font-exploria-poconos-99webflowio-semantic-heading-2-font-family text-exploria-poconos-99webflowio-semantic-heading-2-font-size leading-exploria-poconos-99webflowio-semantic-heading-2-line-height font-exploria-poconos-99webflowio-semantic-heading-2-font-weight relative self-stretch flex items-center justify-start">
                    All-Inclusive Amenities{" "}
                  </div>
                  <div className="text-color-black-solid text-left font-font-family-font-1 text-font-size-16 leading-line-height-224 font-font-weight-400 relative self-stretch h-[174px]">
                    <span>
                      <span className="hyatt-zilara-riviera-maya-is-an-all-inclusive-adults-only-beachfront-resort-set-across-70-acres-of-white-sand-shoreline-and-lush-mangrove-surroundings-the-resort-features-291-well-appointed-rooms-including-swim-up-accommodations-designed-for-guests-seeking-comfort-privacy-and-elevated-service-every-stay-includes-access-to-the-resort-s-premium-all-inclusive-experience-delivering-thoughtful-service-refined-dining-and-a-seamless-vacation-experience-centered-on-quality-and-attention-to-detail-span">
                        Hyatt Zilara Riviera Maya is an all-inclusive,
                        adults-only beachfront resort
                      </span>
                      <span className="hyatt-zilara-riviera-maya-is-an-all-inclusive-adults-only-beachfront-resort-set-across-70-acres-of-white-sand-shoreline-and-lush-mangrove-surroundings-the-resort-features-291-well-appointed-rooms-including-swim-up-accommodations-designed-for-guests-seeking-comfort-privacy-and-elevated-service-every-stay-includes-access-to-the-resort-s-premium-all-inclusive-experience-delivering-thoughtful-service-refined-dining-and-a-seamless-vacation-experience-centered-on-quality-and-attention-to-detail-span2">
                        set across 70 acres of white sand shoreline and lush
                        mangrove surroundings. The resort features 291
                        well-appointed rooms, including swim-up accommodations,
                        designed for guests seeking comfort, privacy, and
                        elevated service. Every stay includes access to the
                        resort’s Premium All-Inclusive experience, delivering
                        thoughtful service, refined dining, and a seamless
                        vacation experience centered on quality and attention to
                        detail.
                        <br />
                        <br />
                        <br />
                      </span>
                    </span>{" "}
                  </div>
                </div>
                <ButtonStateDefault className="!w-[100%] !shrink-0"></ButtonStateDefault>
              </div>
            </div>
            <img
              className="rounded-2xl shrink-0 w-[528px] h-[396px] max-w-width-1104 max-h-[828px] relative overflow-hidden"
              style={{ objectFit: "cover", aspectRatio: "4/3" }}
              src="things-to-do-photo-10.png"
            />
          </div>
          <BannerProperty1Desktop
            text="84%"
            className="!shrink-0 !w-[1104px]"
          ></BannerProperty1Desktop>
          <div className="flex flex-row gap-item-spacing-l items-start justify-start shrink-0 relative">
            <img
              className="rounded-2xl flex-1 h-[396px] max-w-width-1104 relative overflow-hidden"
              style={{ objectFit: "cover" }}
              src="things-to-do-photo-11.png"
            />
            <div className="flex flex-col gap-item-spacing-234 items-start justify-start flex-1 relative">
              <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                <div className="text-color-grey-20 text-left font-exploria-poconos-99webflowio-semantic-heading-2-font-family text-exploria-poconos-99webflowio-semantic-heading-2-font-size leading-exploria-poconos-99webflowio-semantic-heading-2-line-height font-exploria-poconos-99webflowio-semantic-heading-2-font-weight relative self-stretch flex items-center justify-start">
                  Luxury All-Inclusive Experience{" "}
                </div>
              </div>
              <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                <div className="text-color-black-solid text-left font-font-family-font-1 text-[15.875px] leading-line-height-224 font-font-weight-400 relative self-stretch flex items-center justify-start">
                  <span>
                    <span className="your-stay-includes-unlimited-dining-drinks-wi-fi-entertainment-and-full-access-to-resort-and-beach-amenities-everything-is-handled-in-one-place-allowing-you-to-focus-on-enjoying-the-setting-the-service-and-the-pace-of-the-resort-without-added-decisions-or-extra-planning-span">
                      Your stay includes unlimited dining, drinks, Wi-Fi,
                      entertainment, and full access to resort and beach
                      amenities.
                    </span>
                    <span className="your-stay-includes-unlimited-dining-drinks-wi-fi-entertainment-and-full-access-to-resort-and-beach-amenities-everything-is-handled-in-one-place-allowing-you-to-focus-on-enjoying-the-setting-the-service-and-the-pace-of-the-resort-without-added-decisions-or-extra-planning-span2">
                      Everything is handled in one place, allowing you to focus
                      on enjoying the setting, the service, and the pace of the
                      resort without added decisions or extra planning.
                    </span>
                  </span>{" "}
                </div>
              </div>
              <ButtonStateDefault className="!w-[100%] !shrink-0"></ButtonStateDefault>
            </div>
          </div>
          <div className="flex flex-row gap-item-spacing-l items-start justify-start shrink-0 relative">
            <div className="flex flex-col gap-item-spacing-234 items-start justify-start shrink-0 relative">
              <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                <div className="text-color-grey-20 text-left font-exploria-poconos-99webflowio-semantic-heading-2-font-family text-exploria-poconos-99webflowio-semantic-heading-2-font-size leading-exploria-poconos-99webflowio-semantic-heading-2-line-height font-exploria-poconos-99webflowio-semantic-heading-2-font-weight relative self-stretch flex items-center justify-start">
                  Gourmet Dining with Flexibility{" "}
                </div>
              </div>
              <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                <div className="text-color-black-solid text-left font-font-family-font-1 text-[15.875px] leading-line-height-224 font-normal relative self-stretch flex items-center justify-start">
                  <span>
                    <span className="the-resort-offers-a-diverse-culinary-program-with-four-la-carte-restaurants-a-casual-cafeteria-and-multiple-bars-and-lounges-across-the-property-guests-enjoy-gourmet-dining-every-evening-with-no-reservations-required-making-it-easy-to-choose-what-fits-your-mood-options-range-across-global-cuisines-including-guest-favorite-asian-and-hibachi-experiences-a-dedicated-caf-and-treats-shop-serves-coffee-pastries-and-desserts-throughout-the-day-while-bars-across-the-resort-provide-unlimited-access-to-premium-cocktails-and-a-wide-selection-of-domestic-and-international-spirits-span">
                      The resort offers a diverse culinary program with four à
                      la carte restaurants, a casual cafeteria, and multiple
                      bars and lounges across the property.
                    </span>
                    <span className="the-resort-offers-a-diverse-culinary-program-with-four-la-carte-restaurants-a-casual-cafeteria-and-multiple-bars-and-lounges-across-the-property-guests-enjoy-gourmet-dining-every-evening-with-no-reservations-required-making-it-easy-to-choose-what-fits-your-mood-options-range-across-global-cuisines-including-guest-favorite-asian-and-hibachi-experiences-a-dedicated-caf-and-treats-shop-serves-coffee-pastries-and-desserts-throughout-the-day-while-bars-across-the-resort-provide-unlimited-access-to-premium-cocktails-and-a-wide-selection-of-domestic-and-international-spirits-span2">
                      Guests enjoy gourmet dining every evening with no
                      reservations required, making it easy to choose what fits
                      your mood. Options range across global cuisines, including
                      guest-favorite Asian and hibachi experiences.
                      <br />
                      <br />A dedicated café and treats shop serves coffee,
                      pastries, and desserts throughout the day, while bars
                      across the resort provide unlimited access to premium
                      cocktails and a wide selection of domestic and
                      international spirits.
                    </span>
                  </span>{" "}
                </div>
              </div>
              <ButtonStateDefault className="!w-[100%] !shrink-0"></ButtonStateDefault>
            </div>
            <img
              className="rounded-2xl shrink-0 w-[528px] h-[396px] max-w-width-1104 relative overflow-hidden"
              style={{ objectFit: "cover" }}
              src="things-to-do-photo-12.png"
            />
          </div>
          <div className="flex flex-row gap-item-spacing-l items-start justify-start shrink-0 relative">
            <img
              className="rounded-2xl shrink-0 w-[528px] h-[396px] max-w-width-1104 relative overflow-hidden"
              style={{ objectFit: "cover" }}
              src="things-to-do-photo-13.png"
            />
            <div className="flex flex-col gap-item-spacing-234 items-start justify-start shrink-0 relative">
              <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                <div className="text-color-grey-20 text-left font-exploria-poconos-99webflowio-semantic-heading-2-font-family text-exploria-poconos-99webflowio-semantic-heading-2-font-size leading-exploria-poconos-99webflowio-semantic-heading-2-line-height font-exploria-poconos-99webflowio-semantic-heading-2-font-weight relative self-stretch flex items-center justify-start">
                  Pools, Beach, and Oceanfront Spaces{" "}
                </div>
              </div>
              <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                <div className="text-color-black-solid text-left font-font-family-font-1 text-[15.875px] leading-line-height-224 font-normal relative self-stretch flex items-center justify-start">
                  <span>
                    <span className="spend-your-day-by-the-main-pool-relax-at-the-swim-up-bar-or-take-in-ocean-views-from-the-resort-s-beachfront-areas-swim-up-rooms-offer-direct-pool-access-steps-from-your-terrace-while-shaded-loungers-and-open-beach-space-provide-plenty-of-room-to-enjoy-the-coast-non-motorized-water-sports-and-beach-activities-are-included-as-part-of-your-stay-span">
                      Spend your day by the main pool, relax at the swim-up bar,
                      or take in ocean views from the resort’s beachfront areas.
                    </span>
                    <span className="spend-your-day-by-the-main-pool-relax-at-the-swim-up-bar-or-take-in-ocean-views-from-the-resort-s-beachfront-areas-swim-up-rooms-offer-direct-pool-access-steps-from-your-terrace-while-shaded-loungers-and-open-beach-space-provide-plenty-of-room-to-enjoy-the-coast-non-motorized-water-sports-and-beach-activities-are-included-as-part-of-your-stay-span2">
                      Swim-up rooms offer direct pool access steps from your
                      terrace, while shaded loungers and open beach space
                      provide plenty of room to enjoy the coast. Non-motorized
                      water sports and beach activities are included as part of
                      your stay.
                    </span>
                  </span>{" "}
                </div>
              </div>
              <ButtonStateDefault className="!w-[100%] !shrink-0"></ButtonStateDefault>
            </div>
          </div>
          <div className="flex flex-row gap-item-spacing-l items-start justify-start shrink-0 relative">
            <div className="flex flex-col gap-item-spacing-s items-start justify-start flex-1 relative">
              <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                <div className="text-color-grey-20 text-left font-exploria-poconos-99webflowio-semantic-heading-2-font-family text-exploria-poconos-99webflowio-semantic-heading-2-font-size leading-exploria-poconos-99webflowio-semantic-heading-2-line-height font-exploria-poconos-99webflowio-semantic-heading-2-font-weight relative self-stretch flex items-center justify-start">
                  Wellness, Fitness, and Recreation{" "}
                </div>
              </div>
              <div className="flex flex-col gap-2.5 items-start justify-start shrink-0 w-[522px] relative">
                <div className="text-color-black-solid text-left font-font-family-font-1 text-font-size-16 leading-[22.4px] font-normal relative self-stretch flex items-center justify-start">
                  <span>
                    <span className="guests-have-access-to-the-zen-spa-featuring-a-hydrotherapy-circuit-and-a-menu-of-specialized-treatments-a-modern-fitness-center-tennis-court-and-guided-fitness-classes-support-an-active-stay-while-poolside-and-beachfront-activities-keep-the-days-engaging-without-feeling-scheduled-span">
                      Guests have access to the Zen Spa, featuring a
                      hydrotherapy circuit and a menu of specialized treatments.
                    </span>
                    <span className="guests-have-access-to-the-zen-spa-featuring-a-hydrotherapy-circuit-and-a-menu-of-specialized-treatments-a-modern-fitness-center-tennis-court-and-guided-fitness-classes-support-an-active-stay-while-poolside-and-beachfront-activities-keep-the-days-engaging-without-feeling-scheduled-span2">
                      A modern fitness center, tennis court, and guided fitness
                      classes support an active stay, while poolside and
                      beachfront activities keep the days engaging without
                      feeling scheduled.
                    </span>
                  </span>{" "}
                </div>
              </div>
              <ButtonStateDefault className="!w-[100%] !shrink-0"></ButtonStateDefault>
            </div>
            <img
              className="rounded-2xl flex-1 h-[396px] max-w-width-1104 relative overflow-hidden"
              style={{ objectFit: "cover" }}
              src="things-to-do-photo-14.png"
            />
          </div>
          <div className="flex flex-row gap-item-spacing-l items-start justify-start shrink-0 relative">
            <img
              className="rounded-2xl flex-1 h-[396px] max-w-width-1104 relative overflow-hidden"
              style={{ objectFit: "cover" }}
              src="things-to-do-photo-15.png"
            />
            <div className="flex flex-col gap-item-spacing-s items-start justify-start flex-1 relative">
              <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                <div className="text-color-grey-20 text-left font-exploria-poconos-99webflowio-semantic-heading-2-font-family text-exploria-poconos-99webflowio-semantic-heading-2-font-size leading-exploria-poconos-99webflowio-semantic-heading-2-line-height font-exploria-poconos-99webflowio-semantic-heading-2-font-weight relative self-stretch flex items-center justify-start">
                  Nightly Entertainment and Social Spaces{" "}
                </div>
              </div>
              <div className="flex flex-row gap-2.5 items-start justify-start shrink-0 relative">
                <div className="text-color-black-solid text-left font-font-family-font-1 text-[15.625px] leading-line-height-224 font-font-weight-400 relative w-[513.39px] flex items-center justify-start">
                  <span>
                    <span className="evenings-bring-live-shows-themed-events-and-social-gatherings-throughout-the-resort-oceanfront-bars-and-entertainment-areas-host-performances-and-music-that-keep-the-energy-going-after-sunset-offering-a-lively-yet-refined-atmosphere-designed-for-adults-span">
                      Evenings bring live shows, themed events, and social
                      gatherings throughout the resort.
                    </span>
                    <span className="evenings-bring-live-shows-themed-events-and-social-gatherings-throughout-the-resort-oceanfront-bars-and-entertainment-areas-host-performances-and-music-that-keep-the-energy-going-after-sunset-offering-a-lively-yet-refined-atmosphere-designed-for-adults-span2">
                      Oceanfront bars and entertainment areas host performances
                      and music that keep the energy going after sunset,
                      offering a lively yet refined atmosphere designed for
                      adults.
                    </span>
                  </span>{" "}
                </div>
              </div>
              <ButtonStateDefault className="!w-[100%] !shrink-0"></ButtonStateDefault>
            </div>
          </div>
        </div>
      </div>
      <div className="pt-[100px] pr-20 pb-[100px] pl-20 flex flex-col gap-item-spacing-80 items-center justify-center self-stretch shrink-0 h-[1034px] relative overflow-hidden">
        <div className="flex flex-col gap-0 items-start justify-start shrink-0 relative">
          <div className="text-color-grey-15 text-left font-exploria-poconos-99webflowio-semantic-heading-3-font-family text-exploria-poconos-99webflowio-semantic-heading-3-font-size leading-exploria-poconos-99webflowio-semantic-heading-3-line-height font-exploria-poconos-99webflowio-semantic-heading-3-font-weight relative flex items-center justify-start">
            Resort Amenities Gallery{" "}
          </div>
        </div>
        <div className="flex flex-row gap-4 gap-y-[15px] items-start justify-start flex-wrap content-start shrink-0 w-[1559.99px] h-[694.1px] relative">
          <div className="rounded-xl flex flex-col gap-0 items-start justify-start shrink-0 w-[509.33px] h-[339.55px] min-w-height-400 max-w-width-1560 relative overflow-hidden">
            <img
              className="rounded-xl w-[100%] shrink-0 h-[339.55px] max-w-width-50933 relative overflow-hidden"
              style={{ objectFit: "cover" }}
              src="photo-description0.png"
            />
          </div>
          <div className="rounded-xl flex flex-col gap-0 items-start justify-start shrink-0 w-[509.33px] h-[339.55px] min-w-height-400 max-w-width-1560 relative overflow-hidden">
            <img
              className="rounded-xl w-[100%] shrink-0 h-[339.55px] max-w-width-50933 relative overflow-hidden"
              style={{ objectFit: "cover" }}
              src="photo-description1.png"
            />
          </div>
          <div className="rounded-xl flex flex-col gap-0 items-start justify-start shrink-0 w-[509.33px] h-[339.55px] min-w-height-400 max-w-width-1560 relative overflow-hidden">
            <img
              className="rounded-xl w-[100%] shrink-0 h-[339.55px] max-w-width-50933 relative overflow-hidden"
              style={{ objectFit: "cover" }}
              src="photo-description2.png"
            />
          </div>
          <div className="rounded-xl flex flex-col gap-0 items-start justify-start shrink-0 w-[509.33px] h-[339.55px] min-w-height-400 max-w-width-1560 relative overflow-hidden">
            <img
              className="rounded-xl w-[100%] shrink-0 h-[339.55px] max-w-width-50933 relative overflow-hidden"
              style={{ objectFit: "cover" }}
              src="photo-description3.png"
            />
          </div>
          <div className="rounded-xl flex flex-col gap-0 items-start justify-start shrink-0 w-[509.33px] h-[339.55px] min-w-height-400 max-w-width-1560 relative overflow-hidden">
            <img
              className="shrink-0 h-[340px] relative"
              style={{ objectFit: "cover", aspectRatio: "3/2" }}
              src="hot-tub-by-building-18-and-190.png"
            />
          </div>
          <div className="rounded-xl flex flex-col gap-0 items-start justify-start shrink-0 w-[509.33px] h-[339.55px] min-w-height-400 max-w-width-1560 relative overflow-hidden">
            <img
              className="rounded-xl w-[100%] shrink-0 h-[339.55px] max-w-width-50933 relative overflow-hidden"
              style={{ objectFit: "cover" }}
              src="photo-description4.png"
            />
          </div>
        </div>
        <ButtonStateDefault className="!w-[100%] !shrink-0"></ButtonStateDefault>
      </div>
      <div className="flex flex-col gap-0 items-center justify-start self-stretch shrink-0 relative overflow-hidden">
        <div className="flex flex-col gap-0 items-center justify-center self-stretch shrink-0 relative">
          <img
            className="flex flex-col gap-2 items-start justify-start self-stretch shrink-0 h-[369px] relative overflow-visible"
            src="frame-19840779510.svg"
          />
        </div>
        <FooterDesktop className="!shrink-0 !w-[1920px]"></FooterDesktop>
      </div>
    </div>
  );
};
