import { createSSRApp, defineComponent, h, provide, reactive, ref } from 'vue';
import { renderToString } from '@vue/server-renderer';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@/_front/use/useElementLocalContext', () => ({ useRegisterElementLocalContext: vi.fn() }));
vi.mock('@/_common/helpers/component/component.js', () => ({ getComponentLabel: vi.fn() }));
vi.mock('vue-router', () => ({ useRoute: vi.fn() }));

import wwElementService from './wwElement';
import { useRoute } from 'vue-router';

describe('wwElement public layout compatibility helper', () => {
    it('renders the provided legacy layout values for coded component roots', async () => {
        const Consumer = defineComponent({
            setup() {
                const style = wwElementService.useLayoutStyle();
                return () => h('div', { style: style.value });
            },
        });
        const app = createSSRApp({
            setup() {
                provide(
                    'componentContent',
                    reactive({
                        '_ww-layout_flexDirection': 'row',
                        '_ww-layout_justifyContent': 'space-between',
                        '_ww-layout_reverse': true,
                    })
                );
                provide('componentLayoutRuntime', {
                    inheritsLayout: true,
                    display: () => 'flex',
                    textAlign: () => undefined,
                    rawDisplay: () => 'flex',
                    displayValue: () => 'flex',
                    rawTextAlign: () => undefined,
                });
                return () => h(Consumer, { class: 'ww-element' });
            },
        });

        const html = await renderToString(app);

        expect(html).toContain('style="display:flex;flex-direction:row-reverse;justify-content:space-between;"');
    });

    it('does not force legacy fill height on the coded element root', async () => {
        const Consumer = defineComponent({
            setup() {
                const style = wwElementService.useLayoutStyle();
                return () => h('div', { style: style.value });
            },
        });
        const app = createSSRApp({
            setup() {
                provide('componentContent', reactive({}));
                provide('componentLayoutRuntime', {
                    inheritsLayout: true,
                    display: () => 'block',
                    textAlign: () => 'center',
                    rawDisplay: () => 'block',
                    displayValue: () => 'block',
                    rawTextAlign: () => 'center',
                });
                return () => h(Consumer, { class: 'ww-element' });
            },
        });

        const html = await renderToString(app);

        expect(html).toContain('style="display:block;text-align:center;"');
        expect(html).not.toContain('height:100%');
    });
});

describe('a link to an anchor of the page, in the preview of the editor', () => {
    const click = async (href: string, anchors: Record<string, unknown>) => {
        const scrollIntoView = vi.fn();
        const scrollTop = vi.fn();
        const open = vi.fn(() => ({ focus: vi.fn() }));
        vi.mocked(useRoute).mockReturnValue({ path: '/' } as any);
        const globals = globalThis as any;
        const before = { window: globals.window, wwLib: globals.wwLib };
        globals.window = { open, location: '' };
        globals.wwLib = {
            $emit: vi.fn(),
            editorUXStore: { isEditing: { value: false } },
            getFrontDocument: () => ({ getElementById: (id: string) => anchors[id] || null }),
            getFrontWindow: () => ({ scroll: scrollTop }),
            wwApp: { scrollIntoView },
            store: { websiteData: { page: { id: 'page' }, pagesById: {}, pagesByLinkId: {} }, data: {}, front: {} },
            globalContext: { pageParameters: {} },
        };
        try {
            let link: any;
            const Consumer = defineComponent({
                setup() {
                    link = wwElementService.useLink({ forcedLinkRef: ref({ type: 'external', href }) });
                    return () => h('div');
                },
            });
            await renderToString(createSSRApp(Consumer));
            link.properties.value.onClick({ stopPropagation: vi.fn() });
        } finally {
            globals.window = before.window;
            globals.wwLib = before.wwLib;
        }
        return { scrollIntoView, scrollTop, open };
    };

    it('scrolls to the element that has this id, as the published app does, and opens nothing', async () => {
        const pricing = { id: 'pricing' };
        const { scrollIntoView, open } = await click('#pricing', { pricing });
        expect(scrollIntoView).toHaveBeenCalledWith(pricing);
        expect(open).not.toHaveBeenCalled();
    });

    it('goes back to the top for `#` alone, and does nothing for an id the page does not have', async () => {
        const top = await click('#', {});
        expect(top.scrollTop).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'smooth' });
        const unknown = await click('#nowhere', {});
        expect(unknown.scrollIntoView).not.toHaveBeenCalled();
        expect(unknown.scrollTop).not.toHaveBeenCalled();
        expect(unknown.open).not.toHaveBeenCalled();
    });

    it('still opens any other address', async () => {
        const { open, scrollIntoView } = await click('https://weweb.io', {});
        expect(open).toHaveBeenCalledWith('https://weweb.io');
        expect(scrollIntoView).not.toHaveBeenCalled();
    });
});
