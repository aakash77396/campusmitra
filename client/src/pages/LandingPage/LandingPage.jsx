import React from "react";
import LandingPageHero from "./Hero";
import SocialFeedSection from "./SocialFeedSection";
import FeaturesSection from "./FeaturesSection";
import CommunitySection from "./CommunitySection";
import TestimonialsAndStats from "./TestimonialsAndStats";
import CTAandFooter from "./CTAandFooter";

const LandingPage = () => {
    return (
        <>
            // In your main layout or App component:
            <div className="w-full text-white">
                <LandingPageHero />
                <SocialFeedSection />
                <FeaturesSection />
                <CommunitySection />
                <TestimonialsAndStats />
                <CTAandFooter />
            </div>

        </>
    );
};

export default LandingPage;
