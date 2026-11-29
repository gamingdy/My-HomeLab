import {defineCollection} from 'astro:content';
import {docsSchema} from '@astrojs/starlight/schema';
import {docsLoader, i18nLoader} from '@astrojs/starlight/loaders';
import {autoSidebarLoader} from "starlight-auto-sidebar/loader";
import {autoSidebarSchema} from "starlight-auto-sidebar/schema";

export const collections = {
    docs: defineCollection({loader: docsLoader(), schema: docsSchema()}),
    i18n: defineCollection({loader: i18nLoader()}),
    autoSidebar: defineCollection({
        loader: autoSidebarLoader(),
        schema: autoSidebarSchema(),
    }),
};
