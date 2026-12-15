# Sharp all-depth amplitude for a single binary spike at edge distance eight

**Theorem.** On binary backgrounds of range \(R\), for a single spike within eight positions of an edge, \(H\ge(d+7)R\) suffices for the affine Rule 90 chart through every depth \(d\). The additive seven is optimal in an all-depth linear bound: it is needed at every depth \(44+32u\), by the [published literal witness and zero-deficit reset](https://github.com/eliottcassidy2000/math/commit/2f594e3f7a64d1ff1ca92d01e03a759fadbd2dd6). This is a binary single-spike theorem, not a prime-gap bound or Gilbreath proof.

The upper bound refines the [joined-half \(d+60\) proof](https://github.com/eliottcassidy2000/math/blob/aa77cb552fad71dd190454080e8e356066569a74/research/gilbreath_binary_eight_unrestricted_amplitude_plus_sixty_20261215.md) in two ways: keep the graph state when passing from a reset to a live read, and retain the exact \(-A_1\) charge on the unreflected incoming branch.

## Reset and live envelopes

Normalize \(R=1\). Use that source's notation: \(x,y\) are columns 4 and 8 at an even half-block boundary, \(\delta\) is the cumulative quiet-zero deficit, and within half \(i\), \(A_i\) is the sum of the seven flat taps, \(E_i\) the last tap, \(K_i=A_i+E_i\), \(H_i\) the number of quiet ones, \(b_i\) the last quiet bit, \(\Delta_i\) the change in \(x\), and \(M_i\) the maximum flat tap. Write \(B=b_1+H_2-b_2\), \(R_0=K_1-K_2+B\), and \(J\) for the first seven flat folds applied to \(y\). The exact return is \(y'=|R_0-A_1-J(y)|\).

If \(y\ge A_1\) then \(J(y)=y-A_1\). Otherwise, some flat fold must cross below its tap; after the first crossing the value is at most that tap and remains bounded by \(M_1\) under later flat folds. Thus in a reset (the nontranslation branch) **\(y'\le\max(R_0-A_1,A_1+M_1-R_0)\)**. Indeed for \(y<A_1\) this is the bound from \(0\le J(y)\le M_1\); for \(y\ge A_1\) a reset requires \(y<R_0\), giving \(R_0-y\le R_0-A_1\).

Set \(Y=2x+y-\delta\). The two reset bounds, written as source observables plus a half-1 and a half-2 charge, are:

| Source observable | First half charge | Second half charge |
|---|---|---|
| \(4x-\delta\) | \(2\Delta_1+M_1-E_1-2x+H_1-b_1-8\) | \(2\Delta_2+K_2+b_2-8\) |
| \(2x-\delta\) | \(2\Delta_1+E_1+H_1+b_1-8\) | \(2\Delta_2-K_2+2H_2-b_2-8\) |

A full translation instead changes \(Y\) by the sum of \(2\Delta_1+H_1-8-K_1-b_1\) and \(2\Delta_2+K_2+b_2-8\). These expressions follow by substituting \(\Delta\delta=16-H_1-H_2\) and the formula for \(R_0\).

For the live read, use \(J(y)\le\max(y-A_1,M_1)\) and let \(F_2\) be the maximum of the first \(j\) flat taps summed minus \(j\), for \(0\le j\le7\). The exact debt formula in the joined-half proof gives the following pair of bound paths. Write \(c_1=-E_1-x+H_1-b_1-8+\Delta_1\), and \(x_2=x+\Delta_1\).

| Source observable | First half charge | Second half charge |
|---|---|---|
| \(Y\) | \(c_1-A_1\) | \(F_2-x_2\) |
| \(3x-\delta\) | \(c_1+M_1-x\) | \(F_2-x_2\) |

The reset histories and the live-read paths must run through the **actual same compressed intermediate states**. Taking separate maxima over rows loses the sharp constant.

## Finite closure implies every depth

Use the two established 12-state short boxes and compress \(x\) to 0 through 15 or the high class. The [high-stratum tap proof](https://github.com/eliottcassidy2000/math/blob/30d8a3047d5e50617e3a73d6b6c91d8fd13ef097/research/gilbreath-binary-edge-eight-large-gap-reflected-return.md) gives \(\Delta,K,H,b\) constant there, \(A-x,E+x\) constant, and \(M-x,F-x\) nonincreasing. Every charge in the two tables is therefore constant or nonincreasing throughout each high edge. For a high-to-low edge the actual inlet is determined by the outlet and \(\Delta\); for a high-to-high edge evaluate at the least possible inlet. Short-box transitions do not depend on the high inlet. Edges identified in the compressed graph retain a separate maximum for each charge, so the replay is an overestimate rather than an assumption of exact path realizability.

First close \(2x-\delta,3x-\delta,4x-\delta\) on even boundaries, seeded by all binary initial states. Their graph envelopes initialize the two reset paths at every possible outlet. Include the binary initial value of \(Y\), and close that reset envelope under translations. Every history is accounted for by initialization or the last reset followed by translations. Finally apply the live-read paths with the matching intermediate state. The replay gives **maximum debt minus elapsed time 7**. Its other scalar maxima are 9, 15, 21 for the three \(x\)-observables, 16 and 18 for the two reset paths, and 19 for closed \(Y\). The previously established seven-edge bound controls all other columns. An unfinished block can have its binary trace extended arbitrarily, so the bound holds at each internal row and all depths.

## Exact replay

```js
const S=[];for(let f=0;f<2;f++)for(let g=0;g<3;g++)for(let w=0;w<2;w++)S.push([f,g,w]);
const live=Array.from({length:8},(_,t)=>Array.from({length:8},(_,j)=>(t&j)===j));
const id=(a,b,c)=>a*6+b*2+c;
function half(k,w,x){
 let e=[0,...S[(k/12)|0],x,...S[k%12]], A=0,H=0,last,M=0,F=0;
 for(let t=0;t<8;t++){if(t===7)last=e[7];else {A+=e[7];M=Math.max(M,e[7]);F=Math.max(F,A-t-1);}const h=w>>t&1;H+=h;
  for(let j=7;j>0;j--){const a=live[t][j],b=live[t][j-1],d=e[j]-e[j-1];e[j]=a===b?Math.abs(d):(a?d:-d)+h;}}
 return {next:id(e[1],e[2],e[3])*12+id(e[5],e[6],e[7]), X:e[4],D:e[4]-x,K:A+last,A,last,H,M,F,h7:w>>7&1};
}

function run(T){
 const n=144*(T+1), edges=Array.from({length:n},()=>[]);
 for(let k=0;k<144;k++)for(let x=0;x<=T;x++){
  const map=new Map();
  for(let w=0;w<256;w++){
   const f=half(k,w,x);
   const opts=x<T?[[Math.min(T,f.X),x]]:[[T,Math.max(T,T-f.D)],...Array.from({length:Math.max(0,-f.D)},(_,i)=>[T+f.D+i,T+i])];
   for(const [b,x0] of opts){
    const a=x===x0?f:half(k,w,x0);
    const {D,K,H,A,last:E,M,F,h7:h}=a;
    const c=-E-x0+H-h-8+D;
    const weight=[2*D+H-8,3*D+H-8,4*D+H-8,2*D+H-8-K-h,2*D+K+h-8,
      2*D+M-E-2*x0+H-h-8,2*D+E+H+h-8,2*D-K+2*H-h-8,c-A,c+M-x0,F-x0];
    const i=a.next*(T+1)+b;let v=map.get(i);
    if(!v)map.set(i,weight); else for(let j=0;j<v.length;j++)v[j]=Math.max(v[j],weight[j]);
   }
  }
  edges[k*(T+1)+x]=[...map];
 }
 const seed=()=>new Float64Array(n).fill(-Infinity), init=c=>{
  const f=seed();for(let k=0;k<144;k++)if(S[(k/12)|0][1]<=1&&S[k%12][1]<=1){
   f[k*(T+1)]=0;f[k*(T+1)+1]=c;
  }return f;
 };
 const step=(f,w)=>{let g=seed();for(let i=0;i<n;i++)if(Number.isFinite(f[i]))
  for(const [j,b] of edges[i])g[j]=Math.max(g[j],f[i]+b[w]);return g;};
 const merge=(f,g)=>{let changed=false;for(let i=0;i<n;i++)if(g[i]>f[i]){f[i]=g[i];changed=true;}return changed;};
 const close=(f,w0,w1)=>{for(let q=1;q<=n+1;q++){let o=step(f,w0),g=step(o,w1);if(!merge(f,g))return q;}throw Error("not closed");};
 const a2=init(2),a3=init(3),a4=init(4);
 const rounds=[close(a2,0,0),close(a3,1,1),close(a4,2,2)];
 const lo=step(step(a4,5),4),up=step(step(a2,6),7);
 const y=init(2);for(let i=0;i<n;i++)y[i]+=1;
 merge(y,lo);merge(y,up);
 const yinit=Math.max(...y);rounds.push(close(y,3,4));
 const read=step(y,8),alt=step(a3,9);merge(read,alt);
 const out=step(read,10);
 return {T,n,rounds,max2:Math.max(...a2),max3:Math.max(...a3),max4:Math.max(...a4),lo:Math.max(...lo),up:Math.max(...up),yinit,y:Math.max(...y),bound:Math.max(...out)};
}
const r=run(16);
if(String([r.max2,r.max3,r.max4,r.lo,r.up,r.yinit,r.y,r.bound])!=="9,15,21,16,18,18,19,7" ||
   String(r.rounds)!=="8,8,8,3")throw Error(JSON.stringify(r));
console.log(r);
```
