import { defineConfig } from '@playwright/test';
export default defineConfig({
 testDir:'./tests/browser',
 timeout:45000,
 expect:{timeout:15000},
 retries:1,
 use:{baseURL:'http://127.0.0.1:4173',browserName:'chromium',viewport:{width:1440,height:900},launchOptions:{args:['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--no-sandbox']},trace:'retain-on-failure',screenshot:'only-on-failure'},
 webServer:{command:'python3 -m http.server 4173 --bind 127.0.0.1',url:'http://127.0.0.1:4173/',reuseExistingServer:!process.env.CI,timeout:20000}
});
