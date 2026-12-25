// Puts Inter inside a single HTML file, so it looks the same on every computer: node add-font.cjs page.html
// In a project with a build step, copy ../assets/*.woff2 or use the framework's font loader instead.
const fs=require('fs'),path=require('path'),f=process.argv[2],html=fs.readFileSync(f,'utf8');
if(html.includes('data-font="inter"')){console.log('Inter is already in '+f);process.exit()}
const R={'inter-latin':'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD','inter-latin-ext':'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF'};
const css=Object.entries(R).map(([n,r])=>`@font-face{font-family:Inter;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(__dirname,'../assets',n+'.woff2')).toString('base64')}) format('woff2');unicode-range:${r}}`).join('\n');
const tag=`<style data-font="inter">\n${css}\n</style>\n`,at=html.search(/<\/head>/i);
if(at<0){console.error('No </head> in '+f);process.exit(1)}
fs.writeFileSync(f,html.slice(0,at)+tag+html.slice(at));console.log('Inter added to '+f+". Use font-family: Inter, system-ui, sans-serif");
