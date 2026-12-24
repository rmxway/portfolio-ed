import { AccentMono, Container, Mono, SectionHeading, SectionHeadingGroup, SectionTitle } from '@/shared/ui/new-design';
import { Root, List, Item, Company, Role, Description } from './styled';

const records = [
    ['2022 — 2025', 'Freelance', 'Frontend Developer (React / TypeScript)', 'Designing and building SPAs, e-commerce platforms, and UI kits from scratch; performance optimization.'],
    ['2020 — 2022', 'Askona Tech', 'Frontend Developer (React)', 'High-load e-commerce portal, UI kit development, mentoring, and legacy refactoring.'],
    ['2018 — 2020', '585 Holding', 'Lead Developer, HTML/CSS', 'Cross-browser layouts, React migration, page load optimization from ~7s to ~1.5s.'],
];

export function Experience() {
    return (
        <Root id="experience">
            <Container>
                <SectionHeading>
                    <SectionHeadingGroup>
                        <AccentMono>05</AccentMono>
                        <SectionTitle>Experience</SectionTitle>
                    </SectionHeadingGroup>
                    <Mono>7+ YEARS</Mono>
                </SectionHeading>
                <List>
                    {records.map(([period, company, role, description]) => (
                        <Item key={company}>
                            <Mono>{period}</Mono>
                            <Company>{company}</Company>
                            <div>
                                <Role>{role}</Role>
                                <Description>{description}</Description>
                            </div>
                        </Item>
                    ))}
                </List>
            </Container>
        </Root>
    );
}
