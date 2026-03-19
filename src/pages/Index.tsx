import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProjectSummary from '@/components/ProjectSummary';
import ContentBlockList from '@/components/ContentBlock';
import Timeline from '@/components/Timeline';
import ProjectLinks from '@/components/ProjectLinks';
import SocialLinks from '@/components/SocialLinks';
import {
  heroData,
  summaryData,
  contentBlocks,
  timelineItems,
  projectLinks,
  socialLinks,
} from '@/data/projectData';

const Index = () => {
  return (
    <>
      <Navbar />
      <Hero
        name={heroData.name}
        projectName={heroData.projectName}
        description={heroData.description}
        avatarUrl={heroData.avatarUrl}
      />
      <ProjectSummary
        description={summaryData.description}
        highlights={summaryData.highlights}
      />
      <ContentBlockList blocks={contentBlocks} />
      <Timeline items={timelineItems} />
      <ProjectLinks
        liveUrl={projectLinks.liveUrl}
        githubUrl={projectLinks.githubUrl}
      />
      <SocialLinks
        github={socialLinks.github}
        linkedin={socialLinks.linkedin}
        twitter={socialLinks.twitter}
        portfolio={socialLinks.portfolio}
      />
    </>
  );
};

export default Index;
