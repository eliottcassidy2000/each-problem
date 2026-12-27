# Sharp cyclic prefix windows for one- and two-update steering at 41

This independently replays the extended cyclic center menu from [the original 41 three-read strip](https://github.com/eliottcassidy2000/each-problem/commit/9c2e3df87e9917fd5014f4a74c59e356afd80388). Disjoint secant planes give an easy sufficient test for two updates. Here a weaker **necessary and sufficient** lift-count test proves the exact minimum prefix lengths in these specified orders, not just sufficient constructions.

## Exact criterion at two updates

Let C be the three-read linear map, let δ≠0, and permit all shears along a given menu of full center lines. A shear along u changes a current vector v by an arbitrary multiple of u when v∉span(u); it otherwise fixes v. We analyze each sparse lift Δ satisfying CΔ=δ:

* If Δ=a u with a≠0, the lift is possible in one step iff v∉span(u).
* If Δ=a u+b w with independent centers and a,b≠0, it is possible in two steps **iff v≠−Δ** (for v≠0). Outside their plane both orders work. In their plane write v=xu+yw. The u-then-w order needs y≠0 and x+a≠0; the w-then-u order needs x≠0 and y+b≠0. Both can fail only at zero or (x,y)=(−a,−b).

For a prescribed δ, **two distinct sparse lifts are necessary and sufficient** for all nonzero current v. With only one lift, the input v=−Δ would have to go to zero, impossible. With two lifts: if both use two centers, their singleton exceptional inputs differ. If both use one center, their full lines are distinct since their read is the same nonzero δ, so their blocking lines cannot share a nonzero input. If one is a one-center lift, the two-center lift's exceptional input is off that line, again because both lift exactly δ. A menu with only one-step updates instead needs two distinct one-center lifts, also a necessary and sufficient condition; merely having a desired direction on one center is insufficient.

The argument works with powers of fixed isolated shears. For an allowed change along u, the current v is off span(u), so some member of the existing annihilator basis reads v nontrivially. Power that one shear by the desired coefficient divided by its read. Thus there is no need to synthesize a complete functional, and at most 40 copies per update suffice at 41. Old registered profiles are fixed by every isolated shear.

## Exact cyclic prefix thresholds

For the same primitive W and transvection center u as the archived 41 test, generate successive W^j u starting at j=0. Normalize each read direction in PG(2,41) to have first nonzero coordinate one, and normalize each full lift by the **same** factor. Count at most two distinct full lifts per direction. The results were:

| shore | directions with ≥2 sparse lifts at prefix 20 | at prefix immediately short of universal two-update | shortest universal two-update prefix | shortest universal one-update prefix |
|---|---:|---:|---:|---:|
| odd | 1639 | 1722 at 29 | 30 | 17035 |
| even | 1667 | 1721 at 25 | 26 | 19858 |

There are 1723 directions. I also verified two disjoint 2-planes for each read direction at 30 and 26, respectively, as in the peer's sufficient check. The exact lift criterion shows the shorter prefixes really do fail for some current vector, even if overlapping secants are allowed. The one-update counts reproduce the stated long cyclic menu thresholds: these cyclic centers have no repeated full projective line before the primitive period, because the irreducible prime-order map has no nontrivial scalar eigenvalue over F41. Search the prefix but retain only two representatives per read direction if storage matters. The one-update versus two-update tradeoff is a count of prebuilt isolated field shears, not their raw tournament lengths or exact pointwise attainment.

Archive parallels: [mixed Klein secant reads](https://github.com/eliottcassidy2000/math/commit/2d1a31d37227423cd96fcba1af520d7566ca4ae4) preserve the marked response rather than only its projection; [frozen-marker Vandermonde secants](https://github.com/eliottcassidy2000/math/commit/23d1060e6f858b4dad276656976131b48c6eb602) attach a strict witness to a projected line; [hidden cycles within a boundary](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a) distinguish two full lifts even when the observer sees the same thing.

## Standalone exact replay

```js
const masks=[0,1,2,3,8,9,10,11];
const perm = a => a.length===0?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(q=>[x,...q]));
const choose=(n,k)=>{let z=1;if(n<k)return 0;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return z;};
function table(mask){
 const A=Array.from({length:4},()=>Array(4).fill(0));
 [[0,3],[1,2],[0,1],[0,2]].forEach(([i,j],k)=>{if(!(mask>>k&1))[i,j]=[j,i];A[i][j]=A[3-j][3-i]=1;});
 const Q=new Map();
 for(const p of perm([0,1,2,3]))for(let cuts=0;cuts<8;cuts++){
  const w=[[p[0]]];for(let j=0;j<3;j++){if(cuts>>j&1)w.push([]);w.at(-1).push(p[j+1]);}
  let g=0,b=0,ok=true;
  for(const part of w)for(let j=0;j<=part.length;j++){
   const u=part[j-1],v=part[j],gap=(u===undefined||u<2)&&(v===undefined||v>=2),arc=u===undefined||v===undefined||A[u][v];
   if(gap){g++;b+=!arc;}else if(!arc)ok=false;
  }
  if(ok)for(let j=0;j<=b;j++){const d=g-w.length-j,k=w.length;const key=k+','+d;Q.set(key,(Q.get(key)??0)+(-1)**j*choose(b,j));}
 }
 return [...Q].map(([key,x])=>[...key.split(',').map(Number),x]).filter(q=>q[2]);
}
const raw=masks.map(table);
const mod=(a,p)=>((a%p)+p)%p;
function small(o,p,side){
 const n=(p-1)/2;return Array.from({length:n},(_,i)=>{
  const r=i+1,v=Array(n).fill(0),terms=o===0?[[0,r*r]]:o===1?[[-1,-r],[0,r*r],[1,r]]:raw[o-2].map(([k,d,x])=>[d,choose(r,k)*x]);
  for(let [d,x] of terms){let j=mod(r+d,p);if(j>n){j=p-j;x*=(-1)**side;}if(j)v[j-1]=mod(v[j-1]+x,p);}
  return v;
 });
}
const eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
function mul(A,B,p){
 return A.map(row=>B[0].map((_,j)=>mod(row.reduce((s,x,i)=>s+x*B[i][j],0),p)));
}
function pw(A,e,p){let B=eye(A.length);for(;e;e>>=1n){if(e&1n)B=mul(B,A,p);A=mul(A,A,p);}return B;}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function rank(A,p){
 A=A.map(r=>[...r]);let d=0;
 for(let j=0;j<A[0].length&&d<A.length;j++){
  const i=A.findIndex((r,i)=>i>=d&&r[j]);if(i<0)continue;
  [A[i],A[d]]=[A[d],A[i]];const z=A[d][j],inv=Array.from({length:p},(_,k)=>k).find(x=>mod(x*z,p)===1);
  for(let i=d+1;i<A.length;i++){const u=A[i][j]*inv;A[i]=A[i].map((x,k)=>mod(x-u*A[d][k],p));}d++;
 }
 return d;
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const gl=(p,d)=>{p=BigInt(p);let r=1n;for(let j=0;j<d;j++)r*=p**BigInt(d)-p**BigInt(j);return r;};
const ll=(p,d)=>{p=BigInt(p);let r=1n;for(let j=1;j<=d;j++){const x=p**BigInt(j)-1n;r=r/gcd(r,x)*x;}return r;};
const must=(x,s)=>{if(!x)throw new Error(s);};
const word=(A,s,p)=>[...s].reduce((x,j)=>mul(A[+j],x,p),eye(A[0].length));
const prime=q=>{for(let j=2;j*j<=q;j++)if(q%j===0)return false;return true;};
const check=(p,q,w,t,side)=>{
 const d=(p-1)/2,Q=gl(p,d),Z=BigInt(q);
 must(prime(q)&&Q%Z===0n&&Q%(Z*Z)!==0n,'prime multiplicity');
 for(let j=1;j<d;j++)must(BigInt(p)**BigInt(j)%Z!==1n,'primitive failed');
 const I=eye(d),All=Array.from({length:10},(_,i)=>small(i,p,side)),G=[All[0],All[side===1?5:1]];
 must(G.every(g=>rank(g,p)===d),'singular steering letter');
 const W=pw(word(G,w,p),Q/Z,p);
 must(!same(W,I)&&same(pw(W,Z,p),I),'bad order');
 const B=[W,...G.map(g=>mul(mul(g,W,p),pw(g,Q-1n,p),p))];
 B.push(...B.map(a=>pw(a,Z-1n,p)));
 const T=pw(word(B,t,p),ll(p,d),p),H=T.map((v,i)=>v.map((x,j)=>mod(x-I[i][j],p)));
 must(rank(H,p)===1&&mul(H,H,p).flat().every(x=>!x),'not transvection');
 const j=H[0].findIndex((_,j)=>H.some(r=>r[j])),u=H.map(r=>[r[j]]),i=u.findIndex(r=>r[0]);
 const inv=Array.from({length:p},(_,k)=>k).find(k=>mod(k*u[i][0],p)===1);
 const f=[H[i].map(x=>mod(x*inv,p))], rows=[...f], js=[0];
 let v=u,h=f,Wi=pw(W,Z-1n,p);
 for(let a=1;a<q&&rows.length<d-1;a++){
  v=mul(W,v,p);h=mul(h,Wi,p);
  if(mul(h,u,p)[0][0]===0&&mul(f,v,p)[0][0]!==0&&rank([...rows,h[0]],p)>rows.length){rows.push(h[0]);js.push(a);}
 }
 const centers=Array.from({length:d},(_,i)=>mul(pw(W,BigInt(i),p),u,p).flat());
 must(rank(rows,p)===d-1&&rank(centers,p)===d,'rank loss');
 return {p,q,side,js,cyclic:Array.from({length:30},(_,i)=>mul(pw(W,BigInt(i),p),u,p).flat()),W,u};
};

function secants(V,p){
 const P=V.map(v=>v.slice(0,3)), norm=v=>{
  const i=v.findIndex(x=>x!==0);if(i<0)return -1;
  let t=1;while(mod(t*v[i],p)!==1)t++;
  return v.reduce((z,x)=>z*p+mod(x*t,p),0);
 };
 const bank=new Map();
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
   if(rank([P[i],P[j]],p)!==2)continue;
   const keys=[norm(P[j])];
   for(let a=0;a<p;a++)keys.push(norm(P[i].map((x,k)=>mod(x+a*P[j][k],p))));
   for(const d of keys){
    const a=bank.get(d);
    if(!a){bank.set(d,[i,j,false]);continue;}
    if(!a[2]&&new Set([i,j,a[0],a[1]]).size===4&&rank([V[i],V[j],V[a[0]],V[a[1]]],p)===4)a[2]=true;
   }
 }
 return [bank.size,[...bank.values()].filter(x=>x[2]).length];
}

function proj(v,p){
 const i=v.findIndex(x=>x!==0);if(i<0)return -1;
 let t=1;while(mod(t*v[i],p)!==1)t++;
 return v.reduce((z,x)=>z*p+mod(x*t,p),0);
}
function exactMenus(V,p){
 const P=V.map(v=>v.slice(0,3)),bank=new Map(),cache=new Map(),stats=[];
 let done=0;
 for(let j=0;j<V.length;j++){
  for(let i=0;i<j;i++){
   if(rank([P[i],P[j]],p)!==2)continue;
   const keys=[proj(P[j],p)];
   for(let a=0;a<p;a++)keys.push(proj(P[i].map((x,k)=>mod(x+a*P[j][k],p)),p));
   for(const d of keys){
    const a=bank.get(d)??[];if(a===true)continue;
    let found=false;
    for(const [k,l] of a){
     if(k===i||l===i||k===j||l===j)continue;
     const o=[i,j,k,l].sort((a,b)=>a-b),key=o.join();
     let yes=cache.get(key);
     if(yes===undefined){yes=rank(o.map(i=>V[i]),p)===4;cache.set(key,yes);}
     if(yes){bank.set(d,true);done++;found=true;break;}
    }
    if(!found){a.push([i,j]);bank.set(d,a);}
   }
  }
  stats.push([j+1,bank.size,done]);
 }
 return stats;
}
function singletonMenu(W,u,p){
 const seen=new Map();let v=u,done=0;
 for(let j=0;j<25000;j++){
  const d=proj(v.slice(0,3).flat(),p);
  if(d>=0){
   const g=(seen.get(d)??0)+1;seen.set(d,g);if(g===2)done++;
  }
  if(done===p*p+p+1)return j+1;
  v=mul(W,v,p);
 }
 throw Error('incomplete singleton menu');
}

function lifts(V,p){
 const P=V.map(v=>v.slice(0,3)),bank=new Map(),stats=[];
 let done=0;
 function use(u,v){
  const k=u.findIndex(x=>x);if(k<0)return;
  let t=1;while(mod(t*u[k],p)!==1)t++;
  const key=u.reduce((z,x)=>z*p+mod(x*t,p),0), old=bank.get(key);
  if(old===true)return;
  const w=v.map(x=>mod(x*t,p));
  if(!old)bank.set(key,w);
  else if(w.some((x,i)=>x!==old[i])){bank.set(key,true);done++;}
 }
 for(let j=0;j<V.length;j++){
  use(P[j],V[j]);
  for(let i=0;i<j;i++)for(let a=1;a<p;a++)
   use(P[i].map((x,k)=>mod(x+a*P[j][k],p)),V[i].map((x,k)=>mod(x+a*V[j][k],p)));
  stats.push([j+1,bank.size,done]);
 }
 return stats;
}
for(const {cyclic,side,W,u} of [
  check(41,103826101,'1001001011101101','405051110341230445125244',1),
  check(41,103826101,'101001101','0330512102454',2)
]){
  console.log(side,lifts(cyclic,41).slice(19));
  console.log('first double-singleton prefix',singletonMenu(W,u,41));
  console.log('disjoint plane control',secants(cyclic.slice(0,side===1?30:26),41));
}
```
