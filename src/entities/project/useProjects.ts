import { useEffect, useState } from 'react';
import { linkToJson, repoLink } from '@/shared/lib/helpers';
import type { Project, ProjectEntry } from '@/types/entities';
import { projects } from './data';

function imagePath(path: string | undefined, base: string) {
    if (!path || /^https?:\/\//i.test(path)) return path;
    return base + path.replace(/^(?:\.\/|\/)+/, '');
}

function parseProject(id: string, value: unknown): Project {
    if (!value || typeof value !== 'object' || !('id' in value) || value.id !== id || !('title' in value) || typeof value.title !== 'string' || !value.title.trim()) {
        throw new Error(`Invalid project: ${id}`);
    }

    const data: Record<string, unknown> = { ...value };
    const project: Project = { id, title: value.title };
    for (const field of ['category', 'meta', 'subtitle', 'description', 'info'] as const) {
        if (typeof data[field] === 'string') project[field] = data[field];
    }
    for (const field of ['githubUrl', 'demoUrl'] as const) {
        if (typeof data[field] === 'string' && /^https?:\/\//i.test(data[field])) project[field] = data[field];
    }
    if (Array.isArray(data.stack)) project.stack = data.stack.filter((tag): tag is string => typeof tag === 'string');
    if (typeof data.previewImage === 'string') project.previewImage = imagePath(data.previewImage, `${repoLink(id)}/public/`);
    return project;
}

const initialProjects = projects.map((entry) => (entry.title === undefined ? entry : { ...entry, previewImage: imagePath(entry.previewImage, import.meta.env.BASE_URL) }));

export function useProjects() {
    const [entries, setEntries] = useState<ProjectEntry[]>(initialProjects);

    useEffect(() => {
        const controller = new AbortController();
        async function load(id: string) {
            try {
                const response = await fetch(linkToJson(id), { signal: controller.signal });
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const project = parseProject(id, await response.json());
                if (!controller.signal.aborted) setEntries((current) => current.map((entry) => (entry.id === id ? { ...entry, ...project } : entry)));
            } catch {
                if (!controller.signal.aborted) setEntries((current) => current.filter((entry) => entry.id !== id));
            }
        }

        for (const entry of projects) {
            if (entry.title === undefined) void load(entry.id);
        }
        return () => controller.abort();
    }, []);

    return entries;
}
