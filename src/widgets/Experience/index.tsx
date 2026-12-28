import { experienceItems } from '@/entities/experience';
import { revealOnScroll, staggerItem } from '@/shared/lib/animations';
import { AccentMono, Container, Mono, SectionHeading, SectionHeadingGroup, SectionTitle } from '@/shared/ui/new-design';
import { Root, List, Item, Company, Role, Description, Highlights } from './styled';

export function Experience() {
    return (
        <Root id="experience">
            <Container>
                <SectionHeading>
                    <SectionHeadingGroup>
                        <AccentMono>05</AccentMono>
                        <SectionTitle>Опыт работы</SectionTitle>
                    </SectionHeadingGroup>
                </SectionHeading>
                <List>
                    {experienceItems.map(({ id, period, company, role, location, description, highlights }) => (
                        <Item {...revealOnScroll} variants={staggerItem} key={id}>
                            <Mono>{period}</Mono>
                            <div>
                                <Company>{company}</Company>
                                {location && <Mono>{location}</Mono>}
                            </div>
                            <div>
                                <Role>{role}</Role>
                                <Description>{description}</Description>
                                {highlights && highlights.length > 0 && (
                                    <Highlights>
                                        {highlights.map((highlight) => (
                                            <li key={highlight}>{highlight}</li>
                                        ))}
                                    </Highlights>
                                )}
                            </div>
                        </Item>
                    ))}
                </List>
            </Container>
        </Root>
    );
}
