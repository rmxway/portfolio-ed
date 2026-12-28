import { revealOnScroll, staggerItem } from '@/shared/lib/animations';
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
                            <SectionTitle>Обо мне</SectionTitle>
                        </SectionHeadingGroup>
                        <Feature {...revealOnScroll} variants={staggerItem}>
                            <CubeHead>
                                <Mono>CORE.MATRIX 3D</Mono>
                                <AccentMono>ISOMETRIC</AccentMono>
                            </CubeHead>
                            <Cube />
                        </Feature>
                    </Intro>
                    <Main>
                        <Lead {...revealOnScroll} variants={staggerItem}>
                            Я создаю быстрые, масштабируемые веб-интерфейсы с фокусом на чистую компонентную архитектуру, предсказуемое состояние и измеримую производительность.
                        </Lead>
                        <FeatureGrid>
                            <Feature {...revealOnScroll} variants={staggerItem}>
                                <FeatureTitle>АРХИТЕКТУРА И ПРОИЗВОДИТЕЛЬНОСТЬ</FeatureTitle>
                                <FeatureText>
                                    От рефакторинга легаси-кода до проектирования модульных UI-китов с нуля — я ставлю в приоритет поддерживаемость, строгую типизацию TypeScript и мгновенную загрузку.
                                </FeatureText>
                            </Feature>
                            <Feature {...revealOnScroll} variants={staggerItem}>
                                <FeatureTitle>AI-ПРОЦЕССЫ</FeatureTitle>
                                <FeatureText>
                                    Интегрирую современные AI-инструменты — включая ChatGPT, Codex и Figma MCP — для ускорения прототипирования, автоматизации рутины и точного переноса дизайна в код.
                                </FeatureText>
                            </Feature>
                        </FeatureGrid>
                    </Main>
                </Layout>
            </Container>
        </Root>
    );
}
