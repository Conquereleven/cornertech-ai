import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { ColorTheme, initializePublicTheme } from './PublicTheme';
let data: Map<string,string>;
let mediaListener: ((event: unknown) => void) | undefined;
let dark = false;
beforeEach(() => {
 data = new Map(); dark = false;
 Object.defineProperty(window, 'localStorage', {configurable:true,value:{getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>data.set(k,v)}});
 vi.stubGlobal('matchMedia', vi.fn(() => ({get matches(){return dark;},addEventListener:(_t:string,fn:(e:unknown)=>void)=>{mediaListener=fn;},removeEventListener:vi.fn()})));
 delete document.documentElement.dataset.theme;
});
afterEach(() => { vi.unstubAllGlobals(); });
test('dark is the default and invalid saved preferences are ignored', () => {
 data.set('cornertech-theme','invalid'); initializePublicTheme();
 expect(document.documentElement.dataset.theme).toBe('dark');
});
test('stored light is applied before hydration and manual choice persists', async () => {
 data.set('cornertech-theme','light'); initializePublicTheme();
 expect(document.documentElement.dataset.theme).toBe('light');
 render(<ColorTheme/>); const select=screen.getByRole('combobox',{name:'Color theme'});
 await waitFor(()=>expect(select).toHaveValue('light'));
 await userEvent.selectOptions(select,'dark');
 expect(document.documentElement.dataset.theme).toBe('dark');
 expect(data.get('cornertech-theme')).toBe('dark');
});
test('System follows OS changes, manual preference remains stable, cross-tab changes sync', async () => {
 render(<ColorTheme/>); const select=screen.getByRole('combobox',{name:'Color theme'});
 await userEvent.selectOptions(select,'system'); expect(document.documentElement.dataset.theme).toBe('light');
 act(()=>{dark=true;mediaListener?.({matches:true});}); expect(document.documentElement.dataset.theme).toBe('dark');
 await userEvent.selectOptions(select,'light'); act(()=>mediaListener?.({matches:true}));
 expect(document.documentElement.dataset.theme).toBe('light');
 data.set('cornertech-theme','dark');fireEvent(window,new StorageEvent('storage',{key:'cornertech-theme'}));
 expect(select).toHaveValue('dark');expect(document.documentElement.dataset.theme).toBe('dark');
});
test('blocked storage still allows a session selection', async () => {
 Object.defineProperty(window,'localStorage',{configurable:true,get(){throw Error('blocked');}});
 expect(()=>initializePublicTheme()).not.toThrow(); render(<ColorTheme/>);
 await userEvent.selectOptions(screen.getByRole('combobox',{name:'Color theme'}),'light');
 expect(document.documentElement.dataset.theme).toBe('light');
});
