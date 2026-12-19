import { greenwoodPluginAdapterVercel } from '@greenwood/plugin-adapter-vercel';
import { greenwoodPluginImportText } from '@greenwood/plugin-import-text';

export default {
  plugins: [
    greenwoodPluginImportText(),
    greenwoodPluginAdapterVercel({
      runtime: 'nodejs24.x'
    })
  ]
};