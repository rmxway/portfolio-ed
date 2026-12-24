import { ThemeProvider } from 'styled-components';
import { newDesignTheme } from '@/theme/new-design';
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
    return (
        <ThemeProvider theme={newDesignTheme}>
            <Page>
                <Header />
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
