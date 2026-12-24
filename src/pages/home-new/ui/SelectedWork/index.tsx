import { AccentMono, Container, Mono, Pill, Section, SectionHeading, SectionHeadingGroup, SectionTitle } from '@/shared/ui/new-design';
import {
    ProjectNumber,
    ProjectCategory,
    DateMeta,
    DemoLink,
    ProjectList,
    Project,
    Details,
    ProjectImage,
    ProjectImageElement,
    ProjectMeta,
    ProjectType,
    DateDot,
    ProjectTitle,
    Subtitle,
    Description,
    Tags,
    Links,
    TextLink,
} from './styled';
import { Icon } from '@/shared/ui';

const projects = [
    {
        number: '01',
        type: 'Healthcare',
        meta: 'Platform',
        title: 'Medanketa',
        subtitle: 'Lead Frontend / Multi-role Medical Platform',
        description: 'Multi-role medical platform featuring dynamic patient questionnaires, clinical analytics dashboards, and complex conditional frontend logic engineered for high reliability.',
        tags: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'UI-Kit'],
        image: 'medanketa.jpg',
    },
    {
        number: '02',
        type: 'E-commerce',
        meta: 'Next.js 15',
        title: 'Green Shop Brand',
        subtitle: 'Full-cycle Frontend / E-Commerce',
        description: 'Natural products e-commerce store built from the ground up with a custom filterable catalog, dark theme support, and a documented 12+ component UI kit.',
        tags: ['Next.js 15', 'React 19', 'TypeScript', 'Styled-components', 'Storybook'],
        image: 'green-shop.jpg',
    },
    {
        number: '03',
        type: 'Retail',
        meta: 'High-load',
        title: 'Askona',
        subtitle: 'Frontend Developer / High-load E-Commerce',
        description: 'High-load retail portal engineering: complex product catalog, multi-faceted filtering system, and critical rendering path optimization.',
        tags: ['React', 'TypeScript', 'Redux', 'Performance'],
        image: 'askona.jpg',
    },
    {
        number: '04',
        type: 'FinTech',
        meta: 'Data Viz',
        title: 'Simple Trading',
        subtitle: 'Frontend Developer / Trading Terminal',
        description: 'Precision trading terminal with real-time market data, charting surfaces, and dense analytical interfaces designed for speed and clarity.',
        tags: ['React', 'TypeScript', 'Charts', 'REST API'],
        image: 'simpletrading.jpg',
    },
];

export function SelectedWork() {
    return (
        <Section id="work">
            <Container>
                <SectionHeading $large>
                    <SectionHeadingGroup>
                        <AccentMono>02</AccentMono>
                        <SectionTitle>Selected Work</SectionTitle>
                    </SectionHeadingGroup>
                    <DateMeta>
                        <DateDot />
                        2020 — 2026
                    </DateMeta>
                </SectionHeading>
                <ProjectList>
                    {projects.map((project, index) => (
                        <Project key={project.title} $reverse={index % 2 === 1}>
                            <Details $reverse={index % 2 === 1}>
                                <ProjectMeta>
                                    <div>
                                        <ProjectType>
                                            <ProjectNumber>{project.number}</ProjectNumber>
                                            <ProjectCategory>{project.type}</ProjectCategory>
                                        </ProjectType>
                                        <ProjectTitle>{project.title}</ProjectTitle>
                                        <Subtitle>{project.subtitle}</Subtitle>
                                    </div>
                                    <Mono>{project.meta}</Mono>
                                </ProjectMeta>
                                <Description>{project.description}</Description>
                                <Tags>
                                    {project.tags.map((tag) => (
                                        <Pill key={tag}>{tag}</Pill>
                                    ))}
                                </Tags>
                                <Links>
                                    <DemoLink href="#contact">Live Demo <Icon icon='filled-link' size={10}/></DemoLink>
                                    <TextLink href="https://github.com" target="_blank" rel="noopener noreferrer">
                                        GitHub
                                    </TextLink>
                                </Links>
                            </Details>
                            <ProjectImage $reverse={index % 2 === 1}>
                                <ProjectImageElement src={`${import.meta.env.BASE_URL}img/${project.image}`} alt={`${project.title} preview`} />
                            </ProjectImage>
                        </Project>
                    ))}
                </ProjectList>
            </Container>
        </Section>
    );
}
