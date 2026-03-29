import React, { useEffect, useCallback, useState, useRef } from "react";
import "./Accessibility.css";
import MUI from "./ThemedLayout/MUI";
import Bootstrap from "./ThemedLayout/Bootstrap";
import {
  mdiArrowLeftRightBoldOutline,
  mdiArrowUpDownBoldOutline,
  mdiContrastCircle,
  mdiCursorDefaultOutline,
  mdiImageOffOutline,
  mdiInvertColors,
  mdiLinkBoxOutline,
  mdiMagnifyMinus,
  mdiMagnifyPlus,
  mdiMinusBoxOutline,
  mdiPageNextOutline,
  mdiReceiptTextArrowLeftOutline,
  mdiReceiptTextArrowRightOutline,
} from "@mdi/js";
import { Feature, Types } from "./types";
import { translation } from "./Language";
import {
  FaArrowsAltH,
  FaArrowsAltV,
  FaLink,
  FaMousePointer,
} from "react-icons/fa";
import { MdInvertColors, MdOutlineSplitscreen } from "react-icons/md";
import { LuImageOff } from "react-icons/lu";
import { ImContrast } from "react-icons/im";
import { LiaPagerSolid } from "react-icons/lia";
import { GrTextAlignLeft, GrTextAlignRight } from "react-icons/gr";
import Icon from "@mdi/react";
import { HiMagnifyingGlassMinus, HiMagnifyingGlassPlus } from "react-icons/hi2";
import {
  AccessibilityStore,
  createLocalStorageAdapter,
  FeatureState,
  getScopedClassNames,
  hasAnyActiveFeature,
} from "../../core/store";
import {
  HeadingData,
  collectHeadings,
  collectLinks,
} from "../../core/pageStructure";

export interface AccessibilityProps {
  children?: React.ReactNode;
  theme?: string;
  lang?: string;
  excludedFeatures?: string[];
  maxFontSize?: number;
}

const Accessibility: React.FC<AccessibilityProps> = ({
  children,
  theme = "mui",
  lang = "en",
  excludedFeatures = [],
  maxFontSize = 24,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const storeRef = useRef<AccessibilityStore | null>(null);
  const [state, setState] = useState<FeatureState>({
    [Types.BIG_CURSOR]: false,
    [Types.READING_MASK]: false,
    [Types.HIGHLIGHT_LINK]: false,
    [Types.HIDE_IMAGE]: false,
    [Types.INCREASE_LETTER_SPACE]: false,
    [Types.INCREASE_LINE_HEIGHT]: false,
    [Types.DARK_CONTRAST]: false,
    [Types.LIGHT_CONTRAST]: false,
    [Types.INVERT_COLOR]: false,
    [Types.PAGE_STRUCTURE]: false,
    [Types.LEFT_ALIGN]: false,
    [Types.RIGHT_ALIGN]: false,
    [Types.LOW_SATURATION]: false,
    [Types.HIGH_SATURATION]: false,
    [Types.DESATURATE]: false,
    [Types.MAGNIFY]: false,
  });
  const [mouseYPosition, setMouseYPosition] = useState<number>(0);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isPageStructureOpen, setIsPageStructureOpen] =
    useState<boolean>(false);
  const [links, setLinks] = useState<{ href: string; text: string }[]>([]);
  const [headings, setHeadings] = useState<HeadingData[]>([]);

  useEffect(() => {
    const store = new AccessibilityStore(
      {
        document,
        variant: "package",
        maxFontSize,
      },
      createLocalStorageAdapter(window.localStorage),
    );
    storeRef.current = store;

    const unsubscribe = store.subscribe((nextState) => {
      setState(nextState);
    });

    void store.init();

    return () => {
      unsubscribe();
      store.destroy();
    };
  }, []);

  useEffect(() => {
    storeRef.current?.setScopeElement(ref.current);
  });

  useEffect(() => {
    storeRef.current?.setMaxFontSize(maxFontSize);
  }, [maxFontSize]);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement | HTMLElement>) => {
      const bodyHeight = ref.current?.clientHeight || null;
      if (bodyHeight && bodyHeight - event.clientY <= 50) {
        setMouseYPosition(bodyHeight - 50);
        return;
      }
      setMouseYPosition(event.clientY);
    },
    [],
  );

  const handleFeatureToggle = useCallback((feature: Types) => {
    void storeRef.current?.toggle(feature);
  }, []);

  const handlePageStructureOpening = useCallback(() => {
    if (!isPageStructureOpen) {
      const nextLinks = collectLinks(document);
      const headingsData = collectHeadings(document);
      setLinks(nextLinks);
      setHeadings(headingsData);
    } else {
      setLinks([]);
      setHeadings([]);
    }
    setIsPageStructureOpen(!isPageStructureOpen);
  }, [isPageStructureOpen]);

  const handleReset = useCallback(() => {
    setIsPageStructureOpen(false);
    setLinks([]);
    setHeadings([]);
    void storeRef.current?.reset();
  }, []);

  const features: Feature[] = [
    {
      feature: state[Types.BIG_CURSOR],
      handler: () => handleFeatureToggle(Types.BIG_CURSOR),
      icon:
        theme === "bootstrap" ? (
          <FaMousePointer size={30} />
        ) : (
          <Icon path={mdiCursorDefaultOutline} size={2} />
        ),
      featureName: Types.BIG_CURSOR,
      text: translation[lang].bigCursor,
    },
    {
      feature: state[Types.HIGHLIGHT_LINK],
      handler: () => handleFeatureToggle(Types.HIGHLIGHT_LINK),
      icon:
        theme === "bootstrap" ? (
          <FaLink size={30} />
        ) : (
          <Icon path={mdiLinkBoxOutline} size={2} />
        ),
      featureName: Types.HIGHLIGHT_LINK,
      text: translation[lang].highlightLink,
    },
    {
      feature: state[Types.READING_MASK],
      handler: () => handleFeatureToggle(Types.READING_MASK),
      icon:
        theme === "bootstrap" ? (
          <MdOutlineSplitscreen size={30} />
        ) : (
          <Icon path={mdiMinusBoxOutline} size={2} />
        ),
      featureName: Types.READING_MASK,
      text: translation[lang].readingMask,
    },
    {
      feature: state[Types.HIDE_IMAGE],
      handler: () => handleFeatureToggle(Types.HIDE_IMAGE),
      icon:
        theme === "bootstrap" ? (
          <LuImageOff size={30} />
        ) : (
          <Icon path={mdiImageOffOutline} size={2} />
        ),
      featureName: Types.HIDE_IMAGE,
      text: translation[lang].hideImage,
    },
    {
      feature: state[Types.INCREASE_LETTER_SPACE],
      handler: () => handleFeatureToggle(Types.INCREASE_LETTER_SPACE),
      icon:
        theme === "bootstrap" ? (
          <FaArrowsAltH size={30} />
        ) : (
          <Icon path={mdiArrowLeftRightBoldOutline} size={2} />
        ),
      featureName: Types.INCREASE_LETTER_SPACE,
      text: translation[lang].increaseLetterSpace,
    },
    {
      feature: state[Types.INCREASE_LINE_HEIGHT],
      handler: () => handleFeatureToggle(Types.INCREASE_LINE_HEIGHT),
      icon:
        theme === "bootstrap" ? (
          <FaArrowsAltV size={30} />
        ) : (
          <Icon path={mdiArrowUpDownBoldOutline} size={2} />
        ),
      featureName: Types.INCREASE_LINE_HEIGHT,
      text: translation[lang].increaseLineHeight,
    },
    {
      feature: state[Types.DARK_CONTRAST],
      handler: () => handleFeatureToggle(Types.DARK_CONTRAST),
      icon:
        theme === "bootstrap" ? (
          <ImContrast size={30} />
        ) : (
          <Icon path={mdiContrastCircle} size={2} />
        ),
      featureName: Types.DARK_CONTRAST,
      text: translation[lang].darkContrast,
    },
    {
      feature: state[Types.LIGHT_CONTRAST],
      handler: () => handleFeatureToggle(Types.LIGHT_CONTRAST),
      icon:
        theme === "bootstrap" ? (
          <ImContrast size={30} />
        ) : (
          <Icon path={mdiContrastCircle} size={2} />
        ),
      featureName: Types.LIGHT_CONTRAST,
      text: translation[lang].lightContrast,
    },
    {
      feature: state[Types.INVERT_COLOR],
      handler: () => handleFeatureToggle(Types.INVERT_COLOR),
      icon:
        theme === "bootstrap" ? (
          <MdInvertColors size={30} />
        ) : (
          <Icon path={mdiInvertColors} size={2} />
        ),
      featureName: Types.INVERT_COLOR,
      text: translation[lang].invertColor,
    },
    {
      feature: isPageStructureOpen,
      handler: handlePageStructureOpening,
      icon:
        theme === "bootstrap" ? (
          <LiaPagerSolid size={30} />
        ) : (
          <Icon path={mdiPageNextOutline} size={2} />
        ),
      featureName: Types.PAGE_STRUCTURE,
      text: translation[lang].pageStructure,
    },
    {
      feature: state[Types.LEFT_ALIGN],
      handler: () => handleFeatureToggle(Types.LEFT_ALIGN),
      icon:
        theme === "bootstrap" ? (
          <GrTextAlignLeft size={30} />
        ) : (
          <Icon path={mdiReceiptTextArrowLeftOutline} size={2} />
        ),
      featureName: Types.LEFT_ALIGN,
      text: translation[lang].leftAlign,
    },
    {
      feature: state[Types.RIGHT_ALIGN],
      handler: () => handleFeatureToggle(Types.RIGHT_ALIGN),
      icon:
        theme === "bootstrap" ? (
          <GrTextAlignRight size={30} />
        ) : (
          <Icon path={mdiReceiptTextArrowRightOutline} size={2} />
        ),
      featureName: Types.RIGHT_ALIGN,
      text: translation[lang].rightAlign,
    },
    {
      feature: state[Types.LOW_SATURATION],
      handler: () => handleFeatureToggle(Types.LOW_SATURATION),
      icon:
        theme === "bootstrap" ? (
          <MdInvertColors size={30} />
        ) : (
          <Icon path={mdiInvertColors} size={2} />
        ),
      featureName: Types.LOW_SATURATION,
      text: translation[lang].lowSaturation,
    },
    {
      feature: state[Types.HIGH_SATURATION],
      handler: () => handleFeatureToggle(Types.HIGH_SATURATION),
      icon:
        theme === "bootstrap" ? (
          <MdInvertColors size={30} />
        ) : (
          <Icon path={mdiInvertColors} size={2} />
        ),
      featureName: Types.HIGH_SATURATION,
      text: translation[lang].highSaturation,
    },
    {
      feature: state[Types.DESATURATE],
      handler: () => handleFeatureToggle(Types.DESATURATE),
      icon:
        theme === "bootstrap" ? (
          <MdInvertColors size={30} />
        ) : (
          <Icon path={mdiInvertColors} size={2} />
        ),
      featureName: Types.DESATURATE,
      text: translation[lang].desaturate,
    },
    {
      feature: state[Types.MAGNIFY],
      handler: () => handleFeatureToggle(Types.MAGNIFY),
      icon:
        theme === "bootstrap" ? (
          state[Types.MAGNIFY] ? (
            <HiMagnifyingGlassMinus size={30} />
          ) : (
            <HiMagnifyingGlassPlus size={30} />
          )
        ) : state[Types.MAGNIFY] ? (
          <Icon path={mdiMagnifyMinus} size={2} />
        ) : (
          <Icon path={mdiMagnifyPlus} size={2} />
        ),
      featureName: Types.MAGNIFY,
      text: translation[lang].magnify,
    },
  ];

  const MUIOrBootstrap = theme === "bootstrap" ? Bootstrap : MUI;

  return (
    <>
      <MUIOrBootstrap
        children={children}
        handleMouseMove={handleMouseMove}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        classes={getScopedClassNames(state, "package")}
        mouseYPosition={mouseYPosition}
        links={links}
        headings={headings}
        handleReset={handleReset}
        language={lang}
        features={features.filter((f) => {
          return !excludedFeatures.includes(f.featureName);
        })}
        resetDisabled={!hasAnyActiveFeature(state) && !isPageStructureOpen}
        wrapperRef={ref}
      />
    </>
  );
};

export default Accessibility;
