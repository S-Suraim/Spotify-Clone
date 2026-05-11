const fs = require('fs');
let css = fs.readFileSync('style.css', 'utf8');

css = css.replace(/\.player-control-icon\s*\{[\s\S]*?\}/, `.player-control-icon{
     font-size: 1.25rem;
     margin-right: 1.75rem;
     opacity: 0.7;
     cursor: pointer;
}
.player-control-icon:hover{
     opacity: 1;
}`);

fs.writeFileSync('style.css', css);
console.log('CSS fixed');
