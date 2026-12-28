import { revealOnScroll, staggerItem } from '@/shared/lib/animations';
import { AccentMono, Container, Mono, Section, SectionHeading, SectionHeadingGroup, SectionTitle } from '@/shared/ui/new-design';
import { Icon } from '@/shared/ui';
import { Core, State, Systems, Tools, TechChip, Grid, CardHead, ItemGrid, TechItem, Label, TechName, Rows, Row, Chips, ToolGrid, Tool, ToolDot } from './styled';

const coreItems = [
    ['UI БИБЛИОТЕКА', 'React'],
    ['ТИПИЗАЦИЯ', 'TypeScript'],
    ['ЯЗЫК', 'JavaScript'],
    ['РАЗМЕТКА', 'HTML5'],
    ['СТИЛИ', 'CSS3'],
    ['', 'ES6+ / DOM'],
];
const stateItems = [
    ['TanStack Query', 'Серверный стейт'],
    ['Redux Toolkit', 'Клиентский стор'],
    ['FSD (Feature-Sliced)', 'Методология'],
    ['REST API', 'Интеграция'],
];
const designItems = ['Tailwind CSS', 'Styled-components', 'SCSS', 'CSS Modules', 'Figma'] as const;
const aiToolLabel = 'AI-Assisted';
const toolsItems = ['Vite', 'Webpack', 'Git', 'Jest', 'Storybook', aiToolLabel] as const;

export function Technology() {
    return (
        <Section id="stack">
            <Container>
                <SectionHeading>
                    <SectionHeadingGroup>
                        <AccentMono>04</AccentMono>
                        <SectionTitle>Технологии</SectionTitle>
                    </SectionHeadingGroup>
                    <Mono>МОДУЛЬНАЯ СИСТЕМА</Mono>
                </SectionHeading>
                <Grid>
                    <Core {...revealOnScroll} variants={staggerItem}>
                        <CardHead>
                            <AccentMono>
                                <Icon icon="outline-code" size={20} />
                            </AccentMono>
                            <Mono>ОСНОВНОЙ СТЕК</Mono>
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
                    <State {...revealOnScroll} variants={staggerItem}>
                        <CardHead $compact>
                            <AccentMono>
                                <Icon icon="outline-layer" size={20} />
                            </AccentMono>
                            <Mono>СОСТОЯНИЕ</Mono>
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
                    <Systems {...revealOnScroll} variants={staggerItem}>
                        <CardHead $compact>
                            <AccentMono>
                                <Icon icon="outline-grid" size={20} />
                            </AccentMono>
                            <Mono>ДИЗАЙН-СИСТЕМЫ</Mono>
                        </CardHead>
                        <Chips>
                            {designItems.map((item) => (
                                <TechChip key={item}>{item}</TechChip>
                            ))}
                        </Chips>
                    </Systems>
                    <Tools {...revealOnScroll} variants={staggerItem}>
                        <CardHead $compact>
                            <AccentMono>
                                <Icon icon="outline-cpu" size={20} />
                            </AccentMono>
                            <Mono>СБОРКА И АВТОМАТИЗАЦИЯ</Mono>
                        </CardHead>
                        <ToolGrid>
                            {toolsItems.map((item) => (
                                <Tool key={item} $active={item === aiToolLabel}>
                                    {item}
                                    <ToolDot $active={item === aiToolLabel} />
                                </Tool>
                            ))}
                        </ToolGrid>
                    </Tools>
                </Grid>
            </Container>
        </Section>
    );
}
