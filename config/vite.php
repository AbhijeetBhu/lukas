<?php

use nystudio107\vite\config\ViteConfig;

return [
    'useDevServer' => false, // Set to false for production builds
    'devServerPublic' => 'http://localhost:3000',
    'serverPublic' => '/dist/',
    'errorEntry' => 'src/index.js',
    'manifestPath' => '@webroot/dist/manifest.json',
    'devServerInternal' => 'http://localhost:3000',
    'checkDevServer' => false,
    'includeReactRefreshShim' => false,
    'includeModulePreloadShim' => true,
    'criticalPath' => '@webroot/dist/criticalcss',
    'criticalSuffix' => '-critical.min.css',
]; 