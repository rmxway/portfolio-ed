import type { ExperienceItem } from '@/types/entities';
import { Heading3 } from '@/shared/ui/text';
import { Card, ExperienceDesc, ExperienceHighlights, ExperienceMeta, ExperienceRoleLine } from '../styled';
import { formatExperienceDurationText } from '../lib/experience-duration';

type ExperienceCardProps = {
    item: ExperienceItem;
};

export function ExperienceCard({ item }: ExperienceCardProps) {
    const { company, description, end, period, role, start, highlights, location } = item;
    const durationText = formatExperienceDurationText(start, end);

    return (
        <Card>
            <ExperienceMeta>
                {period} ( {durationText} )
            </ExperienceMeta>
            <Heading3 as="h3">{company}</Heading3>
            <ExperienceRoleLine as="p">
                {role}
                {location ? ` · ${location}` : ''}
            </ExperienceRoleLine>
            <ExperienceDesc as="p">{description}</ExperienceDesc>
            {highlights && (
                <ExperienceHighlights>
                    {highlights.map((line) => (
                        <li key={line}>{line}</li>
                    ))}
                </ExperienceHighlights>
            )}
        </Card>
    );
}
