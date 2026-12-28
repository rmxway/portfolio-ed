import styled, { css } from 'styled-components';
import { ExperienceTimeline } from '@/widgets/legacy/experience-timeline';
import { FooterSection } from '@/widgets/legacy/footer';
import { HeroSection } from '@/widgets/legacy/hero';
import { ProjectsSection } from '@/widgets/legacy/projects-showcase';
import { SkillsSection } from '@/widgets/legacy/skills-section';

const Page = styled.main`
    ${({ theme }) => css`
        min-height: 100vh;
        min-height: 100svh;
        background: ${theme.colors.background};
    `}
`;

export function HomePage() {
    return (
        <Page>
            <HeroSection />
            <ProjectsSection />
            <SkillsSection />
            <ExperienceTimeline />
            <FooterSection />
        </Page>
    );
}
