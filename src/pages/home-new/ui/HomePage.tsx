import { ThemeProvider } from 'styled-components';
import { newDesignLightTheme, newDesignTheme } from '@/theme/new-design';
import { About } from '@/widgets/About';
import { Contact } from '@/widgets/Contact';
import { Experience } from '@/widgets/Experience';
import { Footer } from '@/widgets/Footer';
import { Header } from '@/widgets/Header';
import { Hero } from '@/widgets/Hero';
import { SelectedWork } from '@/widgets/SelectedWork';
import { Technology } from '@/widgets/Technology';
import { Page } from '@/shared/ui/new-design';
import { useThemePreference } from '@/pages/home-new/model/useThemePreference';

export function HomePage() {
    const { isLightTheme, toggleTheme } = useThemePreference();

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
