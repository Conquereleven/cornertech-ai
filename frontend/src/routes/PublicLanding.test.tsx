import {expect,test,vi} from 'vitest';
import {render,screen,within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {MemoryRouter} from 'react-router-dom';
import {PublicLanding} from './PublicLanding';
import {publicRoutes} from '../components/public/PublicRouteManifest';
test('mobile navigation closes after a destination is selected',async()=>{render(<MemoryRouter><PublicLanding/></MemoryRouter>);await userEvent.click(screen.getByRole('button',{name:'Open navigation'}));await userEvent.click(within(screen.getByRole('navigation',{name:'Main navigation'})).getByRole('link',{name:'Company'}));expect(screen.getByRole('button',{name:'Open navigation'})).toHaveAttribute('aria-expanded','false');});
test('home labels conceptual artwork and stays within public destinations',()=>{const network=vi.spyOn(globalThis,'fetch');const {container}=render(<MemoryRouter><PublicLanding/></MemoryRouter>);expect(screen.getByText('Conceptual brand artwork · Not a CornerTech facility')).toBeInTheDocument();expect(screen.getByText('Private beta / designated pilot')).toBeInTheDocument();expect(container.querySelector('form,video,canvas')).toBeNull();for(const a of container.querySelectorAll('a[href^="/"]'))expect(publicRoutes.some(r=>r.path===new URL(a.getAttribute('href')!,'https://cornertech.ae').pathname)).toBe(true);expect(network).not.toHaveBeenCalled();network.mockRestore();});
