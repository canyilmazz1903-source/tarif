// Varsayılan Expo Metro ayarı + web'de native-only paketler için yedek yönlendirme.
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

const WEB_YEDEKLERI = {
  'react-native-pager-view': path.resolve(__dirname, 'src/lib/pager-view.web.tsx'),
};

const varsayilanCozucu = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === 'web' && WEB_YEDEKLERI[moduleName]) {
    return { type: 'sourceFile', filePath: WEB_YEDEKLERI[moduleName] };
  }
  return (varsayilanCozucu ?? context.resolveRequest)(context, moduleName, platform);
};

module.exports = config;
