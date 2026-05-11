const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

html = html.replace('<link rel="icon" href="./assets/logo.png">', '<link rel="icon" href="https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg">');
html = html.replace('<img src="./assets/library_icon.png">', '<i class="fa-solid fa-swatchbook"></i>');

// sticky nav icons
html = html.replace('<img src="./assets/backward_icon.png">', '<i class="fa-solid fa-circle-chevron-left" style="font-size: 1.5rem; margin-right: 0.5rem; opacity: 0.7; cursor: pointer;"></i>');
html = html.replace('<img src="./assets/forward_icon.png" class="hide">', '<i class="fa-solid fa-circle-chevron-right hide" style="font-size: 1.5rem; opacity: 0.7; cursor: pointer;"></i>');

// cards
html = html.replaceAll('./assets/card1img.jpeg', 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop');
html = html.replaceAll('./assets/card2img.jpeg', 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop');
html = html.replaceAll('./assets/card3img.jpeg', 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5f5bb?w=300&h=300&fit=crop');
html = html.replaceAll('./assets/card4img.jpeg', 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop');
html = html.replaceAll('./assets/card5img.jpeg', 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop');
html = html.replaceAll('./assets/card6img.jpeg', 'https://images.unsplash.com/photo-1483032469466-b937c425697b?w=300&h=300&fit=crop');

// player controls
html = html.replace('<img src="./assets/player_icon1.png" class="player-control-icon">', '<i class="fa-solid fa-shuffle player-control-icon"></i>');
html = html.replace('<img src="./assets/player_icon2.png" class="player-control-icon">', '<i class="fa-solid fa-backward-step player-control-icon"></i>');
html = html.replace('<img src="./assets/player_icon3.png" class="player-control-icon" style="opacity: 1; height: 2rem;">', '<i class="fa-solid fa-circle-play player-control-icon" style="opacity: 1; font-size: 2.5rem; margin-right: 1.75rem;"></i>');
html = html.replace('<img src="./assets/player_icon4.png" class="player-control-icon">', '<i class="fa-solid fa-forward-step player-control-icon"></i>');
html = html.replace('<img src="./assets/player_icon5.png" class="player-control-icon">', '<i class="fa-solid fa-repeat player-control-icon"></i>');

fs.writeFileSync('index.html', html);
console.log('HTML updated');

let css = fs.readFileSync('style.css', 'utf8');
css = css.replace('.player-control-icon{\n     height: 1rem;\n     margin-right: 1.75rem;\n}', '.player-control-icon{\n     font-size: 1.25rem;\n     margin-right: 1.75rem;\n     opacity: 0.7;\n     cursor: pointer;\n}\n.player-control-icon:hover{\n     opacity: 1;\n}');
fs.writeFileSync('style.css', css);
console.log('CSS updated');
