import { Mono } from '@/shared/ui/new-design';
import { Button, Icon } from '@/shared/ui';
import { useTheme } from 'styled-components';
import {
    Root,
    Content,
    Copy,
    Metadata,
    HeroMono,
    Status,
    Title,
    Description,
    Actions,
    Availability,
    PhotoFrame,
    Graphic,
    CopyColumn,
    HeroArcs,
    GraphicSvg,
    Portrait,
    OuterRing,
    DashedRing,
    GraphicCenter,
    Element,
} from './styled';

export function Hero() {
    const theme = useTheme();

    return (
        <Root id="top">
            <HeroArcs aria-hidden="true" viewBox="0 0 680 520" fill="none">
                <circle cx="520" cy="180" r="240" stroke="var(--accent-dark)" strokeDasharray="3 5" strokeWidth="1" />
                <path d="M 140 500 C 260 320, 420 140, 680 90" stroke={theme.colors.accent} strokeOpacity="0.32" strokeWidth="1" />
            </HeroArcs>
            <Content>
                <CopyColumn>
                    <Copy>
                        <Metadata>
                            <Status />
                            <HeroMono>REACT / TYPESCRIPT / JAVASCRIPT</HeroMono>
                        </Metadata>
                        <Title>
                            FRONTEND-
                            <br />
                            РАЗРАБОТЧИК
                        </Title>
                        <Description>Разрабатываю веб-интерфейсы, которые быстро загружаются и легко развивать.</Description>

                        <Actions>
                            <Availability>
                                <span>+</span> ОТКРЫТ К УДАЛЁННОЙ РАБОТЕ
                            </Availability>
                            <Button variant={theme.name === 'dark' ? 'primary' : 'dark'} href="#work">
                                Проекты <Icon icon="outline-arrow-down" size={18} />
                            </Button>
                        </Actions>
                    </Copy>
                </CopyColumn>
                <Graphic>
                    <GraphicSvg aria-hidden="true" viewBox="0 0 320 288" fill="none">
                        <path d="M -20 260 C 80 220, 140 60, 340 20" stroke="var(--accent-dark)" strokeDasharray="4 4" strokeWidth="1" />
                        <circle cx="160" cy="144" r="136" stroke="var(--accent-dark)" strokeDasharray="2 4" strokeWidth="1" />
                        <line stroke={theme.colors.accent} strokeOpacity="0.18" strokeWidth="1" x1="0" x2="320" y1="144" y2="144" />
                        <line stroke={theme.colors.accent} strokeOpacity="0.18" strokeWidth="1" x1="160" x2="160" y1="0" y2="288" />
                    </GraphicSvg>
                    <Element viewBox="0 0 320 288">
                        <circle
                            cx="160"
                            cy="144"
                            r="160"
                            fill="none"
                            stroke={theme.colors.accent}
                            strokeDasharray="571.77 245.04"
                            strokeOpacity="0.55"
                            strokeWidth="1.25"
                            transform="rotate(80 160 144)"
                        />
                    </Element>
                    <GraphicCenter>
                        <PhotoFrame>
                            <OuterRing />
                            <DashedRing />
                            <Portrait src={`${import.meta.env.BASE_URL}img/resume-2.jpg`} alt="Евгений Довгань — фронтенд-разработчик" />
                        </PhotoFrame>
                    </GraphicCenter>
                    <Mono style={{ position: 'absolute', top: 12, left: 16 }}>00.00</Mono>
                    <Mono style={{ position: 'absolute', top: 12, right: 16, color: theme.colors.accent }}>X: 1200</Mono>
                    <Mono style={{ position: 'absolute', bottom: 12, left: 16 }}>Y: 0720</Mono>
                    <Mono style={{ position: 'absolute', bottom: 12, right: 16 }}>SYS.OK</Mono>
                </Graphic>
            </Content>
        </Root>
    );
}
