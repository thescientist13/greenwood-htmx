import { greenwoodPluginAdapterVercel } from '@greenwood/plugin-adapter-vercel';

export default {
  polyfills: {
    importAttributes: ['css']
  },
  plugins: [
    greenwoodPluginAdapterVercel({
      runtime: 'nodejs24.x'
    })
  ]
};