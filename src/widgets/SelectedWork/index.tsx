import { revealOnScroll, staggerItem, staggerContainer } from '@/shared/lib/animations';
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
    ProjectPreviewLink,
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

import { useProjects } from '@/entities/project';

export function SelectedWork() {
    const projects = useProjects();

    return (
        <Section id="work">
            <Container>
                <SectionHeading $large>
                    <SectionHeadingGroup>
                        <AccentMono>02</AccentMono>
                        <SectionTitle>Проекты</SectionTitle>
                    </SectionHeadingGroup>
                    <DateMeta>
                        <DateDot />
                        2020 — 2025
                    </DateMeta>
                </SectionHeading>
                <ProjectList>
                    {projects.map((project, index) => {
                        const { id, title } = project;

                        if (title === undefined) return <p key={id}>Загрузка…</p>;

                        const { category, meta, subtitle, description, stack, demoUrl, githubUrl, previewImage } = project;
                        const reversed = index % 2 === 1;

                        return (
                            <Project {...revealOnScroll} variants={staggerContainer} key={id} $reverse={reversed}>
                                <Details variants={staggerItem} $reverse={reversed}>
                                    <ProjectMeta>
                                        <ProjectType>
                                            <ProjectNumber>{String(index + 1).padStart(2, '0')}</ProjectNumber>
                                            {category && <ProjectCategory>{category}</ProjectCategory>}
                                            {meta && <Mono>{meta}</Mono>}
                                        </ProjectType>
                                        <ProjectTitle>{title}</ProjectTitle>
                                        {subtitle && <Subtitle>{subtitle}</Subtitle>}
                                    </ProjectMeta>
                                    {description && <Description>{description}</Description>}
                                    {!!stack?.length && (
                                        <Tags>
                                            {stack.map((tag) => (
                                                <Pill key={tag}>{tag}</Pill>
                                            ))}
                                        </Tags>
                                    )}
                                    {(demoUrl || githubUrl) && (
                                        <Links>
                                            {demoUrl && (
                                                <DemoLink href={demoUrl} target="_blank" rel="noopener noreferrer">
                                                    Демо <Icon icon="filled-link" size={10} />
                                                </DemoLink>
                                            )}
                                            {githubUrl && (
                                                <TextLink href={githubUrl} target="_blank" rel="noopener noreferrer">
                                                    GitHub
                                                </TextLink>
                                            )}
                                        </Links>
                                    )}
                                </Details>
                                {previewImage && (
                                    <ProjectImage variants={staggerItem} $reverse={reversed}>
                                        {demoUrl ? (
                                            <ProjectPreviewLink href={demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Открыть демо проекта «${title}»`}>
                                                <ProjectImageElement src={previewImage} alt="" loading="lazy" />
                                            </ProjectPreviewLink>
                                        ) : (
                                            <ProjectImageElement src={previewImage} alt={`Превью проекта «${title}»`} loading="lazy" />
                                        )}
                                    </ProjectImage>
                                )}
                            </Project>
                        );
                    })}
                </ProjectList>
            </Container>
        </Section>
    );
}
