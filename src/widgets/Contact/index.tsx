import { revealOnScroll, staggerItem, staggerContainer } from '@/shared/lib/animations';
import { AccentMono } from '@/shared/ui/new-design';
import { Button, Icon } from '@/shared/ui';
import { Root, Layout, Copy, Label, Title, Links, Plain, Diagram } from './styled';
import { Monitor } from '@/shared/ui/new-design';

export function Contact() {
    return (
        <Root id="contact">
            <Layout {...revealOnScroll} variants={staggerContainer}>
                <Copy variants={staggerItem}>
                    <Label>
                        <AccentMono>06</AccentMono>КОНТАКТЫ
                    </Label>
                    <Title>
                        СОЗДАДИМ ЧТО-ТО
                        <br />
                        ТОЧНОЕ
                    </Title>
                    <Links>
                        <Button href="mailto:rmxway@yandex.ru">
                            <Icon icon="outline-mail" size={20} />
                            <span>E-mail</span>
                        </Button>
                        <Button variant="outline" href="https://t.me/evgenydovgan" target="_blank" rel="noopener noreferrer">
                            <Icon icon="outline-tg" size={18} />
                            <span>Telegram</span>
                        </Button>
                        <Plain href="https://github.com/rmxway" target="_blank" rel="noopener noreferrer">
                            <Icon icon="outline-github" size={18} />
                            <span>GitHub</span>
                        </Plain>
                    </Links>
                </Copy>
                <Diagram variants={staggerItem} aria-hidden="true">
                    <Monitor />
                </Diagram>
            </Layout>
            <img className="grid" src="img/grid.svg" alt="Grid" />
        </Root>
    );
}
