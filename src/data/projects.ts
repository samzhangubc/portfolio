import listing from './projects.json';
import home from './home.json';
const files = import.meta.glob('./projects-*.json', { eager: true, import: 'default' });
export const projects = Object.entries(files).map(([file, doc]) => {
  const slug = file.replace('./projects-', '').replace('.json', '');
  return { slug, url: '/projects/' + slug, ...doc };
});
const coverIndex = {'a380-wheel-and-die': 1, 'sailbot-encoder-coupling': 0, 'robotic-arm-analysis': 1, 'weather-clock': 1};
export const groups = [];
for (let i=0; i<listing.blocks.length; i++) {
  const b=listing.blocks[i];
  if (b.type==='HEADING_1') groups.push({title:b.text, cards:[]});
  if (b.type==='HEADING_2') {
    const project=projects.find(p=>p.url===b.href);
    const images=project?.blocks.flatMap(b=>b.images || []) || [];
    groups.at(-1).cards.push({ title:b.text, url:b.href, desc:listing.blocks[i+1].text, tags:listing.blocks[i+2].text, img:project?.slug==="northbyte-airlines"?"/project-images/northbyte-slide-11.png":images[coverIndex[project?.slug] ?? 0] });
  }
}
export const featured = home.blocks.filter(b=>b.type==='HEADING_2' && b.href).map(b=>{
  const card=groups.flatMap(g=>g.cards).find(c=>c.url===b.href);
  return {...card, desc:home.blocks[home.blocks.indexOf(b)+1].text};
});

