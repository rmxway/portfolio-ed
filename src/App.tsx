import { AppProviders } from '@/shared/providers';
import { HomePage } from '@/pages/home-new/ui/HomePage';

import '@/assets/fonts/icofont/icofont.scss';

export const App = () => {
    return (
        <AppProviders>
            <HomePage />
        </AppProviders>
    );
};

export default App;
