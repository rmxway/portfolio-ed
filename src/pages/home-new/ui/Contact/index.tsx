import { AccentMono } from '@/shared/ui/new-design';
import { Button, Icon } from '@/shared/ui';
import { Root, Layout, Copy, Label, Title, Links, Plain, Diagram } from './styled';
import { Monitor } from '@/shared/ui/new-design';

export function Contact() {
    return (
        <Root id="contact">
            <Layout>
                <Copy>
                    <Label>
                        <AccentMono>06</AccentMono>CONTACT
                    </Label>
                    <Title>LET&apos;S BUILD SOMETHING PRECISE.</Title>
                    <Links>
                        <Button href="mailto:rmxway@yandex.ru">
                            <Icon icon="outline-mail" size={20} />
                            E-mail
                        </Button>
                        <Button variant="outline" href="https://t.me/evgenydovgan" target="_blank" rel="noopener noreferrer">
                            <Icon icon="outline-tg" size={18} />
                            Telegram
                        </Button>
                        <Plain href="https://github.com/rmxway" target="_blank" rel="noopener noreferrer">
                            <Icon icon="outline-github" size={18} />
                            GitHub
                        </Plain>
                        {/* <Plain href="#top">
                            <Icon icon="outline-resume" size={19} />
                            Resume
                        </Plain> */}
                    </Links>
                </Copy>
                <Diagram aria-hidden="true">
                    <Monitor />
                </Diagram>
            </Layout>
            <img className="grid" src="img/grid.svg" alt="grid" />
        </Root>
    );
}
