import { AccentMono, Container, Mono, Section, SectionHeading, SectionHeadingGroup, SectionTitle } from '@/shared/ui/new-design';
import { Icon } from '@/shared/ui';
import { Core, State, Systems, Tools, TechChip, Grid, CardHead, ItemGrid, TechItem, Label, TechName, Rows, Row, Chips, ToolGrid, Tool, ToolDot } from './styled';

const coreItems = [
    ['UI LIBRARY', 'React'],
    ['TYPE SYSTEM', 'TypeScript'],
    ['LANGUAGE', 'JavaScript'],
    ['MARKUP', 'HTML5'],
    ['STYLESHEET', 'CSS3'],
    ['', 'ES6+ / DOM'],
];
const stateItems = [
    ['TanStack Query', 'Server State'],
    ['Redux Toolkit', 'Client Store'],
    ['FSD (Feature-Sliced)', 'Methodology'],
    ['REST API', 'Integration'],
];

export function Technology() {
    return (
        <Section id="stack">
            <Container>
                <SectionHeading>
                    <SectionHeadingGroup>
                        <AccentMono>04</AccentMono>
                        <SectionTitle>Technology</SectionTitle>
                    </SectionHeadingGroup>
                    <Mono>MODULAR SYSTEM</Mono>
                </SectionHeading>
                <Grid>
                    <Core>
                        <CardHead>
                            <AccentMono>
                                <Icon icon="outline-code" size={20} />
                            </AccentMono>
                            <Mono>PRIMARY RUNTIME</Mono>
                        </CardHead>
                        <ItemGrid>
                            {coreItems.map(([label, name], index) => (
                                <TechItem key={name} $dashed={index === 5}>
                                    {label && <Label $accent={index < 2}>{label}</Label>}
                                    <TechName $small={index >= 3 && index < 5} $tiny={index === 5}>
                                        {name}
                                    </TechName>
                                </TechItem>
                            ))}
                        </ItemGrid>
                    </Core>
                    <State>
                        <CardHead $compact>
                            <AccentMono>
                                <Icon icon="outline-layer" size={20} />
                            </AccentMono>
                            <Mono>STATE</Mono>
                        </CardHead>
                        <Rows>
                            {stateItems.map(([name, meta]) => (
                                <Row key={name}>
                                    <span>{name}</span>
                                    <Mono>{meta}</Mono>
                                </Row>
                            ))}
                        </Rows>
                    </State>
                    <Systems>
                        <CardHead $compact>
                            <AccentMono>
                                <Icon icon="outline-grid" size={20} />
                            </AccentMono>
                            <Mono>DESIGN SYSTEMS</Mono>
                        </CardHead>
                        <Chips>
                            {['Tailwind CSS', 'Styled-components', 'SCSS', 'CSS Modules', 'Figma'].map((item) => (
                                <TechChip key={item}>{item}</TechChip>
                            ))}
                        </Chips>
                    </Systems>
                    <Tools>
                        <CardHead $compact>
                            <AccentMono>
                                <Icon icon="outline-cpu" size={20} />
                            </AccentMono>
                            <Mono>BUILD &amp; AUTOMATION</Mono>
                        </CardHead>
                        <ToolGrid>
                            {['Vite', 'Webpack', 'Git', 'Jest', 'Storybook', 'AI-Assisted Dev'].map((item) => (
                                <Tool key={item} $active={item === 'AI-Assisted Dev'}>
                                    {item}
                                    <ToolDot $active={item === 'AI-Assisted Dev'} />
                                </Tool>
                            ))}
                        </ToolGrid>
                    </Tools>
                </Grid>
            </Container>
        </Section>
    );
}
