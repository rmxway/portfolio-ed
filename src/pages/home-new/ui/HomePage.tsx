import { useState } from 'react';
import { ThemeProvider } from 'styled-components';
import { newDesignLightTheme, newDesignTheme } from '@/theme/new-design';
import { About } from './About';
import { Contact } from './Contact';
import { Experience } from './Experience';
import { Footer } from './Footer';
import { Header } from './Header';
import { Hero } from './Hero';
import { SelectedWork } from './SelectedWork';
import { Technology } from './Technology';
import { Page } from '@/shared/ui/new-design';

export function HomePage() {
    const [isLightTheme, setIsLightTheme] = useState(false);
    const toggleTheme = () => setIsLightTheme((theme) => !theme);

    return (
        <ThemeProvider theme={isLightTheme ? newDesignLightTheme : newDesignTheme}>
            <Page>
                <Header isLightTheme={isLightTheme} onToggleTheme={toggleTheme} />
                <Hero />
                <SelectedWork />
                <About />
                <Technology />
                <Experience />
                <Contact />
                <Footer />
            </Page>
        </ThemeProvider>
    );
}

export default HomePage;
