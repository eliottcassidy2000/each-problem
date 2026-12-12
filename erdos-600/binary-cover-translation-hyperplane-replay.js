/* Exact binary cap-two replay; no packages. Run with Node.js. */
const text=console.log;
const store=(key,value)=>{if(key==='binlayer3'&&(value[27]!==686040||value.some((v,i)=>i!==27&&v)))throw Error('unexpected layer certificate');};

const id=Array.from({length:81},(_,i)=>i),mod=x=>(x%3+3)%3,V=id.map(i=>[0,1,2,3].map(j=>Math.floor(i/3**j)%3)),idx=x=>x.reduce((s,y,j)=>s+mod(y)*3**j,0),sub=(i,j)=>idx(V[i].map((v,k)=>v-V[j][k])),Q=([a,b,c,d])=>mod(a*b+c*c+d*d);
const U=id.filter(i=>i&&Q(V[i])===0&&i<sub(0,i)),Z=id.filter(i=>Q(V[i])!==0&&i<sub(0,i)),N=id.filter(i=>i&&i<sub(0,i));
const lookup=new Map(U.flatMap((u,i)=>[[u,[i,0]],[sub(0,u),[i,1]]]));
const routes=Z.map(w=>U.flatMap(u=>[u,sub(0,u)]).flatMap(u=>lookup.has(sub(w,u))?[[u,sub(w,u)]]:[]));
if(routes.some(r=>r.length!==6))throw Error("wrong route count");
const dot=(x,y)=>mod(x.reduce((s,a,j)=>s+a*y[j],0));
const counts={}, parity=(a)=>{a^=a>>>16;a^=a>>>8;a^=a>>>4;a&=15;return (0x6996>>>a)&1;};
let total=0,minPositive=91, witnesses=[];let guarantee=Array(28).fill(0);
for(let v of N){
 const pp=id.map(i=>dot(V[i],V[v])),g=U.findIndex(u=>pp[u]!==0);let n=0;
 const mask=U.map((u,j)=>{if(!pp[u]||j===g)return [0,0,0];const x=1<<n++,y=1<<n++;return [x,y,x^y];});
 function edge(u,r){const [d,neg]=lookup.get(u);return mask[d][neg?mod(r+pp[u]):r];}
 const tests=routes.flatMap(rr=>[0,1,2].map(r=>rr.map(([u,w])=>edge(u,r)^edge(w,mod(r+pp[u])))));
 const layer=Z.map(w=>{const P=id.map(x=>mod(Q(V[idx(V[x].map((z,j)=>z+V[w][j]))])-Q(V[x])-Q(V[w])));return id.every(x=>P[x]===pp[x])||id.every(x=>P[x]===mod(2*pp[x]));});
 const hist=Array(91).fill(0);let finds=0;
 for(let z=1;z<2**n;z++){
   let best=0,p=0;for(let d=0;d<30;d++){let s=0;for(let r=0;r<3;r++){let k=0;for(const a of tests[d*3+r])k+=parity(a&z);if(k%3)s++;}p+=s;if(s)best=Math.max(best,layer[d]?27:s*9);if(best===27)break;}
   if(!p)finds++;guarantee[best]++;
 }
 const eligible=hist.findIndex((x,i)=>x&&i>0);
 total+=2**n-1;minPositive=Math.min(minPositive,eligible);
 const j=counts[n]??[0,0,0,[],{}];j[0]++;j[1]+=2**n-1;j[2]+=finds;j[3].push(eligible);for(let i=1;i<hist.length;i++)if(hist[i])j[4][i]=(j[4][i]||0)+hist[i];counts[n]=j;
}
text({total,guarantee});store('binlayer3',guarantee);
