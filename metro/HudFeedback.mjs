// This module runs in the page and in its dedicated drawing worker. Godot
// retains the original event stream and is the only owner of the game state.
function paintControls(surface){
    const ctx=surface.getContext('2d',{alpha:true});
    if(!ctx)throw Error('Chybí kreslení 2D');
    let boxes=[];
    const active=new Map();
    function paint(){
        ctx.clearRect(0,0,surface.width,surface.height);
        const scale=Math.min(surface.width/1280,surface.height/720);
        ctx.lineWidth=Math.max(1,2*scale);
        ctx.fillStyle='rgba(103,249,194,.28)';
        ctx.strokeStyle='#a5ffdf';
        for(const box of new Set([...active.values()].map(item=>item.box))){
            const {x,y,w,h}=box,pad=ctx.lineWidth/2;
            ctx.beginPath();
            if(ctx.roundRect)ctx.roundRect(x+pad,y+pad,w-2*pad,h-2*pad,5*scale);
            else ctx.rect(x+pad,y+pad,w-2*pad,h-2*pad);
            ctx.fill();
            ctx.stroke();
        }
    }
    function release(id){
        const item=active.get(id);
        if(!item)return;
        clearTimeout(item.timer);
        active.delete(id);
        paint();
    }
    return function handle({type,width,height,data,id,key,x,y}){
        if(type==='layout'){
            if(surface.width!==width)surface.width=width;
            if(surface.height!==height)surface.height=height;
            // Reverse paint order, as in Hud.Hit(). A '*' identifies a key
            // hint, which should never respond to a pointer or a touch.
            boxes=data?data.split(';').map(row=>{
                const [x,y,w,h,key]=row.split(',');
                return {x:+x,y:+y,w:+w,h:+h,key:key.replace(/^\*/,''),pointer:!key.startsWith('*'),row};
            }).reverse():[];
            for(const [id,item] of active){
                if(!boxes.some(box=>box.row===item.box.row))release(id);
            }
        }else if(type==='down'){
            x*=surface.width;
            y*=surface.height;
            let box=key ? boxes.find(b=>b.key===key) :
                boxes.find(b=>b.pointer && x>=b.x && x<b.x+b.w && y>=b.y && y<b.y+b.h);
            if(!box && key){
                // A Czech number row also has '+' on 1. Prefer the visible
                // zoom control, otherwise use the physical number shortcut.
                if(/^(Digit|Numpad)\d$/.test(id))box=boxes.find(b=>b.key==='Key'+id.at(-1));
                const drive=({Up:'W',Down:'S',Left:'A',Right:'D'})[key];
                if(drive)box=boxes.find(b=>!b.pointer && b.key===drive);
            }
            if(!box)return;
            clearTimeout(active.get(id)?.timer);
            active.set(id,{box,until:performance.now()+155});
            paint();
        }else if(type==='up'){
            const item=active.get(id);
            if(!item)return;
            const remaining=item.until-performance.now();
            if(remaining>0)item.timer=setTimeout(()=>release(id),remaining);
            else release(id);
        }else if(type==='cancel')release(id);
        else if(type==='reset' && active.size){
            for(const item of active.values())clearTimeout(item.timer);
            active.clear();
            paint();
        }
    };
}

if(typeof document==='undefined'){
    let handle;
    self.onmessage=({data})=>{
        if(data.surface)handle=paintControls(data.surface);
        else handle(data);
    };
}

// Godot uses physical number-row keys even on the Czech layout. Letters
// follow the active layout. I and Ctrl+I have different targets in the HUD.
function action(e){
    const letter=e.key.toUpperCase();
    if(e.ctrlKey)return ({G:'F25',I:'I',U:'F26'})[letter];
    if(e.altKey||e.metaKey)return;
    if(e.key==='+'||e.key==='-')return e.key==='+'?'Plus':'Minus';
    if(/^Digit\d$/.test(e.code))return 'Key'+e.code.at(-1);
    if(/^Numpad\d$/.test(e.code))return 'Kp'+e.code.at(-1);
    if(e.code==='Comma'||e.code==='Period')return e.code;
    if(letter==='I')return e.shiftKey?undefined:'F25';
    if(/^[A-Z]$/.test(letter))return letter;
    if(e.code==='NumpadEnter')return 'Enter';
    return ({PageDown:'Pagedown',PageUp:'Pageup',NumpadDecimal:'KpPeriod'})[e.code]??e.code.replace(/^Arrow/,'');
}

export function watchHud(canvas){
    function layer(){
        const target=document.createElement('canvas');
        target.id='hud-presses';
        target.setAttribute('aria-hidden','true');
        canvas.after(target);
        return target;
    }
    let target=layer(),worker,send,last;
    function fallback(){
        worker?.terminate();
        worker=null;
        // A canvas already transferred to a failed worker cannot be reused.
        target.remove();
        target=layer();
        send=paintControls(target);
        if(last)send(last);
    }
    if(target.transferControlToOffscreen && window.Worker){
        try {
            worker=new Worker(import.meta.url,{type:'module',name:'BX HUD'});
            worker.onerror=e=>{e.preventDefault();fallback()};
            const surface=target.transferControlToOffscreen();
            worker.postMessage({surface},[surface]);
            send=data=>worker.postMessage(data);
        }catch{fallback()}
    }else send=paintControls(target);

    const reset=()=>send({type:'reset'});
    const playing=()=>!canvas.inert && !document.hidden && !document.getElementById('boot');
    // Capture before the engine enters its input callbacks. No event is
    // cancelled, synthesised or replayed by this layer.
    canvas.addEventListener('pointerdown',e=>{
        if(!playing()||e.button!==0||document.pointerLockElement)return;
        const r=canvas.getBoundingClientRect();
        send({type:'down',id:e.pointerId,x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height});
    },true);
    window.addEventListener('pointerup',e=>send({type:'up',id:e.pointerId}),true);
    window.addEventListener('pointercancel',e=>send({type:'cancel',id:e.pointerId}),true);
    canvas.addEventListener('keydown',e=>{
        if(!playing()||e.repeat||e.isComposing)return;
        const key=action(e);
        if(key)send({type:'down',id:e.code,key});
    },true);
    canvas.addEventListener('keyup',e=>send({type:'up',id:e.code}),true);
    canvas.addEventListener('blur',reset);
    window.addEventListener('blur',reset);
    window.addEventListener('pagehide',reset);
    document.addEventListener('visibilitychange',reset);
    document.addEventListener('pointerlockchange',reset);
    return {
        playing,
        layout(width,height,data){
            last={type:'layout',width,height,data};
            send(last);
        },
        reset
    };
}
