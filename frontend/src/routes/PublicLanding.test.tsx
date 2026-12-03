import {expect,test,vi} from 'vitest';
import {render,screen,within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {MemoryRouter} from 'react-router-dom';
import {PublicLanding} from './PublicLanding';
import {publicRoutes} from '../components/public/PublicRouteManifest';
test('mobile navigation closes after a destination is selected',async()=>{render(<MemoryRouter><PublicLanding/></MemoryRouter>);await userEvent.click(screen.getByRole('button',{name:'Open menu'}));await userEvent.click(within(screen.getByRole('navigation',{name:'Mobile primary'})).getByRole('link',{name:'Company'}));expect(screen.getByRole('button',{name:'Open menu'})).toHaveAttribute('aria-expanded','false');});
test('home labels real synthetic evidence and stays within public destinations',()=>{const network=vi.spyOn(globalThis,'fetch');const {container}=render(<MemoryRouter><PublicLanding/></MemoryRouter>);expect(screen.getByText('Synthetic data. Screenshot, not a live service.')).toBeInTheDocument();expect(screen.getByText('In development')).toBeInTheDocument();expect(container.querySelector('form,video,canvas')).toBeNull();for(const a of container.querySelectorAll('a[href^="/"]'))expect(publicRoutes.some(r=>r.path===new URL(a.getAttribute('href')!,'https://cornertech.ae').pathname)||a.getAttribute('href')==='/editorial/commerce-evidence.png').toBe(true);expect(network).not.toHaveBeenCalled();network.mockRestore();});
