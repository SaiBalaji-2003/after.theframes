const photos = [{"title": "Grass at the ridge", "meta": "LANDSCAPE · MOUNTAINS", "story": "A few pale stems rise above the grass, tracing fine lines across the dark ridge behind them.", "img": "assets/mountain-grass.webp", "category": "landscape", "number": "01"}, {"title": "A cut through stone", "meta": "LANDSCAPE · CANYON", "story": "Sunlight reaches the upper walls of the gorge. Farther down, the rock disappears into shadow.", "img": "assets/stone-gorge.webp", "category": "landscape", "number": "02"}, {"title": "A laugh on the road", "meta": "TRAVEL · PORTRAIT", "story": "A child in a pink hood throws their head back laughing in the middle of a mountain street.", "img": "assets/little-joy.webp", "category": "travel", "number": "03"}, {"title": "Ridge after ridge", "meta": "LANDSCAPE · VALLEY", "story": "Brown slopes give way to blue ridges and a distant line of snow beneath a long white cloud.", "img": "assets/mountain-horizon.webp", "category": "landscape", "number": "04"}, {"title": "Around the bend", "meta": "TRAVEL · ROADWAYS", "story": "Yellow and black chevrons mark the bend where the road slips beneath an overhang.", "img": "assets/rock-road-wide.webp", "category": "travel", "number": "05"}, {"title": "Through the gap", "meta": "TRAVEL · ROADWAYS", "story": "Two walls of rock nearly meet above the road, leaving a narrow wedge of blue sky.", "img": "assets/rock-road-close.webp", "category": "travel", "number": "06"}, {"title": "A study in red", "meta": "STILL LIFE", "story": "The bright loops of a filament glow at the heart of a red lampshade.", "img": "assets/red-light-study.webp", "category": "other", "number": "07"}, {"title": "Above the clouds", "meta": "SKY · AVIATION", "story": "A blue wingtip points up from a blanket of clouds. From the window seat, the horizon almost disappears.", "img": "assets/above-the-clouds.webp", "category": "sky", "number": "08"}, {"title": "Streetlights and thunderheads", "meta": "SKY · CLOUDS", "story": "A row of curved streetlamps looks tiny beside the cloud rising over the hills.", "img": "assets/cloud-architecture.webp", "category": "sky", "number": "09"}, {"title": "Ears up", "meta": "NATURE · ANIMALS", "story": "A dog trots toward the camera, ears up and tongue out. A strip of vivid green runs across the field behind it.", "img": "assets/green-pause.webp", "category": "nature", "number": "10"}, {"title": "A window of blue", "meta": "NATURE · BLOSSOMS", "story": "Branches tipped with yellow flowers reach in from the edges, framing a patch of clear sky.", "img": "assets/curious-squirrel.webp", "category": "nature", "number": "11"}, {"title": "Fighter jets light up the sky", "meta": "SKY · AVIATION · FLARES", "story": "Two fighter jets fly alongside a larger aircraft above the sea. Behind them, bright flares fan out in two sweeping rows.", "img": "assets/winters-quiet.webp", "category": "sky", "number": "12"}, {"title": "On the horizon", "meta": "MARITIME", "story": "A grey ship sits low on the horizon beneath a pale sky. A much smaller boat crosses the water in front of it.", "img": "assets/clouds-on-peaks.webp", "category": "other", "number": "13"}, {"title": "The world upside down", "meta": "NATURE · WILDLIFE", "story": "A reddish-brown squirrel clings headfirst to a tree trunk, turning its face toward the camera.", "img": "assets/edge-of-blue.webp", "category": "nature", "number": "14"}, {"title": "Winter’s quiet", "meta": "LANDSCAPE · SNOW", "story": "Sunlight picks out the snow along the high ridges. Only a few small clouds interrupt the blue above them.", "img": "assets/branches-and-sky.webp", "category": "landscape", "number": "15"}, {"title": "When the clouds arrive", "meta": "LANDSCAPE · MOUNTAINS", "story": "Clouds spill over a snow-covered ridge, hiding parts of the summit while the steep face below stays in view.", "img": "assets/light-over-water.webp", "category": "landscape", "number": "16"}, {"title": "The edge of the blue", "meta": "LANDSCAPE · COAST", "story": "A single block of rock catches the sun at the tip of a jagged cliff. Beyond it, the sea fills almost the entire frame.", "img": "assets/open-water.webp", "category": "landscape", "number": "17"}];
const picks=[14,16,4,11,13], reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let n=0,timer,running=!reduced,items,index
const modal=document.querySelector('dialog')
picks.forEach((id,i)=>{
 const p=photos[id]
 slides.insertAdjacentHTML('beforeend','<img src="'+p.img+'" alt="">')
 const b=document.createElement('button')
 b.innerHTML='<img src="'+p.img+'" alt="'+p.title+'">'
 b.onclick=()=>show(i)
 strip.append(b)
})
function show(i){
 n=(i+picks.length)%picks.length
 for(const box of [slides,strip])Array.from(box.children).forEach((el,j)=>el.classList.toggle('active',j===n))
 count.textContent='0'+(n+1)+'  /  05     —     '+photos[picks[n]].meta.split(' ·')[0]
 caption.textContent=photos[picks[n]].title
 clearTimeout(timer)
 if(running)timer=setTimeout(()=>show(n+1),8500)
 play.textContent=running?'Ⅱ':'▷'
 play.setAttribute('aria-label',running?'Pause slideshow':'Play slideshow')
}
play.onclick=()=>{running=!running;show(n)}
show(0)
for(const key of ['all','landscape','travel','sky','nature','other']){
 const b=document.createElement('button')
 b.textContent=key==='all'?'All 17':key
 filters.append(b)
 b.onclick=()=>{
 filters.querySelector('.active')?.classList.remove('active')
 b.classList.add('active')
 items=photos.filter(p=>key==='all'||p.category===key)
 grid.replaceChildren()
 items.forEach((p,i)=>{
 const c=document.createElement('button')
 c.innerHTML='<div><img loading=lazy src="'+p.img+'" alt=""></div><small>'+p.meta+'</small><h3>'+p.title+'</h3>'
 c.onclick=()=>{index=i;move(0);modal.showModal()}
 grid.append(c)
 })
 }
}
filters.firstChild.click()
function move(d){
 index=(index+d+items.length)%items.length
 const p=items[index]
 full.src=p.img;full.alt=namePhoto.textContent=p.title;note.textContent=p.story
}
document.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
 const d=e.key==='ArrowLeft'?-1:1
 if(modal.open)move(d);else if(scrollY<innerHeight/2)show(n+d)
 }}
feed.innerHTML=photos.map(p=>'<img src="'+p.img+'" alt="">').join('')
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}))
document.querySelectorAll('article,footer,main h2').forEach(el=>observer.observe(el))
