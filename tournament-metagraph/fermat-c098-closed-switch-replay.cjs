// Exact full closed-seven census; node c098-replay.cjs.
const n=7,E=[],ix=Array.from({length:n},()=>Array(n));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=E.length;E.push([i,j])}
let perms=[];function P(a,b){if(!b.length){perms.push(a);return}
 for(let i of b)P(a.concat(i),b.filter(j=>i!==j))}
P([],Array.from({length:n},(_,i)=>i));
let lut=new Uint32Array(perms.length*384),flip=new Uint32Array(perms.length);
for(let r=0;r<perms.length;r++){let p=perms[r],D=E.map(([a,b])=>ix[p[a]][p[b]]);
 for(let j=0;j<21;j++)if(p[E[j][0]]>p[E[j][1]])flip[r]|=1<<D[j];
 for(let g=0;g<3;g++)for(let a=1;a<128;a++){let b=a&-a,j=31-Math.clz32(b);
 lut[r*384+g*128+a]=lut[r*384+g*128+(a^b)]|(1<<D[7*g+j])}}
function orbit(x){let a=x&127,b=x>>7&127,c=x>>14,O=new Set;
 for(let r=0;r<perms.length;r++)O.add((lut[r*384+a]|lut[r*384+128+b]|lut[r*384+256+c])^flip[r]);return [...O]}
let pc=new Uint8Array(1<<21),seen=new Uint8Array(1<<21),classes=[];
for(let x=1;x<pc.length;x++)pc[x]=pc[x>>1]+(x&1);
for(let x=0;x<seen.length;x++)if(!seen[x]){let O=orbit(x),hi=0;for(let y of O){seen[y]=1;hi=Math.max(hi,pc[y])}classes.push([x,O.length,hi])}
if(classes.length!==456)throw Error("classes");classes.sort((a,b)=>a[2]-b[2]||a[1]-b[1]);
function closed(x){for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(x>>ix[a][b]&1)for(let c=b+1;c<n;c++)if((x>>ix[b][c]&1)&&!(x>>ix[a][c]&1))return false;return true}
let C=[];for(let x=0;x<pc.length;x++)if(pc[x]<=7&&closed(x))C.push(x);
if(C.length!==30234)throw Error("closed inputs");
for(let [x] of classes){let O=orbit(x),k=Math.ceil(O.length/32),B=Array.from({length:21},()=>new Int32Array(k));
 O.forEach((o,i)=>{for(let v=o;v;v&=v-1)B[31-Math.clz32(v&-v)][i>>5]|=1<<(i&31)});
 C=C.filter(mask=>{let e=[];for(let s=mask;s;s&=s-1)e.push(B[31-Math.clz32(s&-s)]);
  for(let j=0;j<k;j++){let b=-1;for(let a of e)b&=a[j];if(b)return true}return false})}
if(C.length!==8772)throw Error("final masks");
function sw(x){let cand=[];function rel(a,b){return a===b?0:(x>>ix[a][b]&1)?(a<b?1:-1):0}
 for(let [a,b] of E.filter((_,j)=>x>>j&1))if(Array.from({length:n},(_,i)=>i).every(z=>z===a||z===b||rel(a,z)===rel(b,z)))cand.push([a,b]);
 let best=0;function visit(i,u,c){if(i===cand.length){best=Math.max(best,c);return}
 visit(i+1,u,c);let [a,b]=cand[i],s=(1<<a)|(1<<b);if(!(u&s))visit(i+1,u|s,c+1)}visit(0,0,0);return best}
const used=new Set,dist=Array.from({length:8},()=>Array(4).fill(0)),reps=[];
for(let x of C){if(used.has(x))continue;let edges=E.filter((_,j)=>x>>j&1);
 for(let p of perms){let m=0,ok=true;for(let [a,b] of edges){if(p[a]>p[b]){ok=false;break}m|=1<<ix[p[a]][p[b]]}if(ok)used.add(m)}
 let e=pc[x],k=sw(x);dist[e][k]++;if(e===6||(e===5&&k===3))reps.push([x,e,k])}
let want=[[1,0,0,0],[0,1,0,0],[2,0,1,0],[3,3,0,1],[7,5,3,0],[8,8,2,1],[0,4,3,0],[0,0,0,0]];
if(JSON.stringify(dist)!==JSON.stringify(want))throw Error("orbit spectrum");console.log({dist,reps});
