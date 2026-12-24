import { AccentMono, Container, Mono, SectionHeadingGroup, SectionTitle } from '@/shared/ui/new-design';
import { Root, FeatureTitle, Layout, Intro, Main, CubeHead, Lead, FeatureGrid, Feature, FeatureText } from './styled';
import { Cube } from '@/shared/ui/new-design';

export function About() {
    return (
        <Root id="about">
            <Container>
                <Layout>
                    <Intro>
                        <SectionHeadingGroup>
                            <AccentMono>03</AccentMono>
                            <SectionTitle>About</SectionTitle>
                        </SectionHeadingGroup>
                        <Feature>
                            <CubeHead>
                                <Mono>CORE.MATRIX 3D</Mono>
                                <AccentMono>ISOMETRIC</AccentMono>
                            </CubeHead>
                            <Cube />
                        </Feature>
                    </Intro>
                    <Main>
                        <Lead>I engineer fast, scalable web interfaces with a focus on clean component architecture, predictable state, and measurable performance.</Lead>
                        <FeatureGrid>
                            <Feature>
                                <FeatureTitle>ARCHITECTURE &amp; PERFORMANCE</FeatureTitle>
                                <FeatureText>
                                    From refactoring legacy codebases to designing modular UI kits from scratch, I prioritize maintainability, strict TypeScript typing, and sub-second load times.
                                </FeatureText>
                            </Feature>
                            <Feature>
                                <FeatureTitle>AI-ASSISTED WORKFLOWS</FeatureTitle>
                                <FeatureText>
                                    Integrating modern AI tooling—including ChatGPT, Codex, and Figma MCP—to accelerate prototyping, automate repetitive patterns, and bridge design-to-code precision.
                                </FeatureText>
                            </Feature>
                        </FeatureGrid>
                    </Main>
                </Layout>
            </Container>
        </Root>
    );
}
