// Transfer 2410. Run with Node, no dependencies.
for (const [name,WEIGHTS] of [['M2',[15,5,-1,-3,-1,5,15]],['M3',[20,0,-4,0,4,0,-20]],['M4',[15,-5,-1,3,-1,-5,15]]]) {
console.log(name);
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,frac=(a,b)=>{let g=gcd(a,b);return a/g+"/"+b/g},w=WEIGHTS,pop=x=>{let s=0;while(x){x&=x-1;s++}return s};
let ms=Array.from({length:128},(_,m)=>{let p=pop(m),a=w[p]||0,b=p?w[p-1]:a,delta=b-a,pref=Array(8).fill(0);for(let j=0;j<7;j++)pref[j+1]=pref[j]+(m>>j&1);
let v=pref.map((z,j)=>7*z-p*j),osc=(Math.max(...v)-Math.min(...v))*Math.abs(delta);return{p,delta,pref,mean:7*a+p*delta,osc}}); 
function base(B){let D=7*B.slice(1).reduce(lcm,1),h=D/7,bp=new Set([0,D]);for(let e of B)if(e)for(let j=1;j<7*e;j++)bp.add(j*D/(7*e));let q=[...bp].sort((a,b)=>a-b),rows=[],mean=0,osc=0;for(let i=0;i<q.length-1;i++){let l=q[i],r=q[i+1],mask=1;for(let e of B)mask|=1<<Math.floor(7*(e*(l+r)%(2*D))/(2*D));let m=127^mask,s=ms[m];mean+=(r-l)*s.mean;
if(s.delta){let last=rows.at(-1);if(last&&last[1]===l&&last[2]===m){last[1]=r}else{rows.push([l,r,m]);osc+=s.osc;}}}
return{D,h,rows,mean,osc:osc*h,B,k:B.length+1};}
function g(s,t,h){let j=Math.floor(t/h);return 7*(h*s.pref[j]+(s.pref[j+1]>s.pref[j]?t-j*h:0))-s.p*t}
function val(b,f){let d=0;for(let [l,r,m]of b.rows){let s=ms[m],x=f*l%b.D,y=f*r%b.D;d+=s.delta*(g(s,y,b.h)-g(s,x,b.h));}return [b.mean*f+d,7*b.D*f];}
function gt(a,b){return BigInt(a[0])*BigInt(b[1])>BigInt(b[0])*BigInt(a[1]);}
let bases=[],best={},prim={},plateau={},counts={},cuts={},reads=0;
for(let mask=0;mask<1<<14;mask++){let B=[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>mask>>(e-1)&1)],k=B.length+1;if(k<8||k>10)continue;let b=base(B);b.gcd=B.reduce(gcd);bases.push(b);counts[k]=(counts[k]||0)+1;let z=[b.mean,7*b.D];if(!plateau[k]||gt(z,plateau[k].v))plateau[k]={v:z,B};
for(let f=15;f<=35;f++){let v=val(b,f);reads++;if(!best[k]||gt(v,best[k].v))best[k]={v,B,f};if(gcd(b.gcd,f)===1&&(!prim[k]||gt(v,prim[k].v)))prim[k]={v,B,f};}}
let seed=JSON.parse(JSON.stringify(prim));for(let b of bases){let k=b.k,s=seed[k].v,margin=BigInt(s[0])*BigInt(7*b.D)-BigInt(b.mean)*BigInt(s[1]);if(margin<=0n)throw Error(["plateau",k,b.B,plateau[k],seed[k]]);let cut=Number(BigInt(b.osc)*BigInt(s[1])/margin)+1;cuts[k]=Math.max(cuts[k]||0,cut);for(let f=36;f<cut;f++){let v=val(b,f);reads++;if(gt(v,best[k].v))best[k]={v,B:b.B,f};if(gcd(b.gcd,f)===1&&gt(v,prim[k].v))prim[k]={v,B:b.B,f};}}
console.log({counts,cuts,reads,best:Object.fromEntries(Object.entries(best).map(([k,s])=>[k,{B:s.B,f:s.f,v:frac(...s.v)}])),prim:Object.fromEntries(Object.entries(prim).map(([k,s])=>[k,{B:s.B,f:s.f,v:frac(...s.v)}])),plateau:Object.fromEntries(Object.entries(plateau).map(([k,s])=>[k,{B:s.B,v:frac(...s.v)}]))});
function direct(E){let D=7*E.slice(1).reduce(lcm,1),bp=new Set([0,D]);for(let e of E)if(e)for(let j=1;j<7*e;j++)bp.add(j*D/(7*e));let q=[...bp].sort((a,b)=>a-b),n=0;for(let i=0;i<q.length-1;i++){let l=q[i],r=q[i+1],m=1;for(let e of E)m|=1<<Math.floor(7*(e*(l+r)%(2*D))/(2*D));n+=(r-l)*w[pop(127^m)];}return[n,D]}
let directChecks=0,seedR=421;let rr=()=>{seedR=(Math.imul(seedR,1664525)+1013904223)>>>0;return seedR;};
for(let i=0;i<300;i++){let b=bases[rr()%bases.length],f=15+rr()%300,v=val(b,f),u=direct([...b.B,f]);if(gt(v,u)||gt(u,v))throw Error([b.B,f,v,u]);directChecks++}
for(let book of [best,prim])for(let s of Object.values(book)){let u=direct([...s.B,s.f]);if(gt(u,s.v)||gt(s.v,u))throw Error(["max", s,u]);directChecks++}
console.log({directChecks});
}
