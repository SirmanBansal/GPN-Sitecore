import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "@styles/global.scss";

/**
 * Custom hook to manage AOS animations in Storybook
 * Handles initialization, refreshing, and state management for AOS animations
 */
export const useAosAnimation = (
  animationType: string,
  animationEasing: string,
  animationDuration: string,
  animationEnabled: boolean
) => {
  const [refreshKey, setRefreshKey] = useState(0);
  const [internalAnimationType, setInternalAnimationType] =
    useState(animationType);
  const [internalAnimationEasing, setInternalAnimationEasing] =
    useState(animationEasing);
  const [internalAnimationDuration, setInternalAnimationDuration] =
    useState(animationDuration);
  const [internalAnimationEnabled, setInternalAnimationEnabled] =
    useState(animationEnabled);

  // Convert boolean to "1" or "0" for AOS data attribute
  const isAnimationEnabled = internalAnimationEnabled ? "1" : "0";

  // Initialize AOS on mount - only once
  useEffect(() => {
    AOS.init({});
  }, []);

  // Update animation settings when they change
  useEffect(() => {
    setInternalAnimationType(animationType);
    setInternalAnimationEasing(animationEasing);
    setInternalAnimationDuration(animationDuration);
    setInternalAnimationEnabled(animationEnabled);

    // Only refresh AOS, don't force full component rerender for animations
    requestAnimationFrame(() => {
      AOS.refresh();
    });
  }, [animationType, animationEasing, animationDuration, animationEnabled]);

  // Special handler for animation type changes to ensure they're reflected
  useEffect(() => {
    // When animation type changes, we need to force a refresh and reinitialization
    if (internalAnimationType !== animationType) {
      setInternalAnimationType(animationType);

      // Force rerender when animation type changes
      setRefreshKey((prev) => prev + 1);

      // Small delay before AOS refresh to ensure DOM updates
      setTimeout(() => {
        // Reinitialize AOS completely for animation type changes
        AOS.init({});

        // Force AOS to recognize the new elements
        window.dispatchEvent(new Event("load"));
        AOS.refresh(true);
      }, 100);
    }
  }, [animationType, internalAnimationType]);

  // Force rerender for all animation changes
  useEffect(() => {
    setRefreshKey((prev) => prev + 1);
  }, [animationType, animationEasing, animationDuration, animationEnabled]);

  // Create AOS attributes object based on enabled status
  const aosAttributes =
    isAnimationEnabled === "1"
      ? {
          "data-aos": internalAnimationType,
          "data-aos-easing": internalAnimationEasing,
          "data-aos-duration": parseInt(internalAnimationDuration, 10) || 800,
          "data-aos-enabled": isAnimationEnabled,
          "data-aos-anchor-placement": "top-center",
          "data-aos-once": "false",
          "data-aos-mirror": "true",
        }
      : {};

  return {
    refreshKey,
    animationType: internalAnimationType,
    animationEasing: internalAnimationEasing,
    animationDuration: internalAnimationDuration,
    animationEnabled: internalAnimationEnabled,
    isAnimationEnabled,
    // Return appropriate attributes based on enabled status
    aosAttributes,
  };
};
