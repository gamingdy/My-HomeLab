import {pluginLineNumbers} from "@expressive-code/plugin-line-numbers";
import {pluginCodeblocks} from "starlight-codeblocks/expressive-code";


/** @type {import('@astrojs/starlight/expressive-code').StarlightExpressiveCodeOptions} */
export default {
    plugins: [pluginLineNumbers(), pluginCodeblocks({
        expandable: {lines: 20, auto: 30},
        fileIcons: {set: "material"}
    })],
    defaultProps: {
        showLineNumbers: true,
        collapseStyle: 'collapsible-start',
    },
};
