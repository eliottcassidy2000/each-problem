# Adjacent-gap triangle shadows double the complete four-comb tight cone

For every eight-small core P⊂{1,...,12} and arbitrary four exterior speeds k,k+a,k+b,k+c with 0<a<b<c and **c≤k/50**, a full k-gap contained in the strict core contains a surviving component longer than 1/[7(k+c)]. This doubles the slope in [transfer 625](https://github.com/eliottcassidy2000/each-problem/commit/64e4f936bededc1d100747e063bfd3cd6a6e89fe), without treating the actual arithmetic phases as independent. It does not close the intermediate cone or general Lonely Runner.

## 1. Project all adjacent constraints, not only opposite pairs

Let e=c/k. Import the physical midpoint comparison and actual-core count from 625. A bad full gap requires every ideal circular center spacing at its midpoint t_j=(j+1/2)/k to be at most
```
T = 2678/8925   (the value of [1+1/(1+e)+6e]/7 at e=1/50).
alpha = 4T−1 = 1787/8925.
```
Center ties cannot cause a bad gap since T<1/3. Pick any three of the centers; use the smallest frequency label of the three as origin, leaving phases x,y driven by positive offset frequencies s<t, each ≤c. Write the four center gaps as T−d_i, where d_i≥0 and Σd_i=alpha. If x and y are at positions i<j in the clockwise list after the origin, their coordinates satisfy
```
x=iT−u, y=jT−v,    0≤u≤v≤alpha.
```
The opposite label assignment swaps the coordinates. Thus for the chosen three physical centers, every bad midpoint lies in a union of **six right triangles** of projected area alpha²/2 each. This retains the joint adjacent-gap constraints dropped by an opposing-pair count.

## 2. Large reduced denominators: thicken along the literal sweep

For each midpoint in a projected triangle, its entire k-grid time cell maps into that triangle plus the segment ±(s,t)/(2k). The added area per triangle is alpha·t/k: the determinant range of its three vertices against (s,t) has width alpha·t. No independent square expansion is needed. The larger phase coordinate has support of width at most alpha+t/k in each thickened triangle (none wraps at these constants). Write q=t/gcd(s,t). Under uniform physical time, conditioning on the larger phase leaves exactly q equally spaced possible smaller phases, uniform. Each convex section is one interval; its grid probability is ≤ its length +1/q. Therefore the full-circle bad midpoint fraction is at most
```
3 alpha² + 6 alpha e + 6(alpha+e)/q.
```
For q≥124 this is at most 510168847/3292432500 <31/200. There is no assumption about the third phase. The 625 core atlas gives more than (31/200)k full core gaps whenever k≥3748. In particular this immediately covers the q≥124 range since k≥50c≥50q.

## 3. Smaller denominators: exact triangular line atlas

For reduced 1≤p<q≤123, intersect the six triangles with x={p t}, y={q t}. On each floor cell they are three linear inequalities, hence give exact closed rational intervals in t. If the union has measure m and C components, a scaled physical line with common factor h has at most k m + h C midpoint hits (per interval, the usual +1 endpoint charge). Because hq≤c≤k/50, its fraction is ≤m+C/(50q).

Only 15 reduced pairs fail the strict 31/200 bound:
```
(1,2); (1,3),(2,3); (1,10),(9,10);
(1,13),(2,13),(11,13),(12,13); (3,16),(13,16);
(1,20),(19,20); (1,23),(22,23).
```
Test the four triples of actual offset labels. If every triple has reduced largest coordinate ≤123, normalize by gcd(a,b,c). Set p=c/gcd(a,c), q=c/gcd(b,c); then c=lcm(p,q), and a,b are their unit numerators scaled by c/p and c/q. This enumerates every such primitive shape (allow swapping a,b). There are 300,739 with all four triples in the small bank, and ONLY (1,2,3) fails all four good-pair tests. The latter is the arithmetic progression, covered here by [transfer 622](https://github.com/eliottcassidy2000/each-problem/commit/226a2eba5e3c20a8057a6f431322d261cb038ba8). This proves the large-height part.

## 4. Bounded heights

For 200≤k<3748 and nonrectangle triples (rectangles already have [transfer 624](https://github.com/eliottcassidy2000/each-problem/commit/cdec5470198c31505478254429e35aef18c54a37) at this slope), compute exact counts using the same rational intervals, not a tail bound. The reduced orbit of the k midpoints through the common factor h visits a grid of size k/gcd(k,h), with shift 0 or one half grid cell according to the parity of h/gcd(k,h), and uniform multiplicity gcd(k,h). Compare the minimum of four pair counts with the minimum full k-gap count of all 495 cores. Of 58,991,616 nonrectangle tuples, only 396 need literal clipping (largest k=492); every one passes on all cores for which the count check is insufficient. For k<200 the slope forces c≤3, leaving only the already solved AP. Reflection permits exact clipping on [0,1/2] because even core speeds exclude a gap crossing the midpoint.

The two replay blocks below are standalone JavaScript. They use integer endpoint comparisons in the IEEE safe range, including the atlas comparison; interval endpoints are stored on the common denominator 8925·p·q·(q−p).

### Ratio atlas
```js
const Q=123,D0=8925,T=2678,A=1787,good=new Map(),bad=[];
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return a}
function clip(p,q){
 const D=D0*p*q*(q-p);let a=0,b=0,ij=[],sum=0,count=0;
 while(a<p&&b<q){
  const lo=Math.max(a*(D/p),b*(D/q)),hi=Math.min((a+1)*(D/p),(b+1)*(D/q));
  if(lo<hi)for(let h=0;h<2;h++){
   const s=h?q:p,t=h?p:q,u=h?b:a,v=h?a:b;
   for(let i=1;i<=2;i++)for(let j=i+1;j<=3;j++){
    let L=Math.max(lo,(D/(D0*t))*(D0*v+j*T-A)),R=Math.min(hi,(D/(D0*s))*(D0*u+i*T));
    const ex=(D/(D0*(t-s)))*(D0*(v-u)+(j-i)*T);
    if(t>s)R=Math.min(R,ex);else L=Math.max(L,ex);
    if(L<=R)ij.push([L,R]);
   }
  }
  const ab=(a+1)*q,bb=(b+1)*p;if(ab<=bb)a++;if(bb<=ab)b++;
 }
 ij.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);let last=null;for(const j of ij){if(!last||j[0]>last[1]){if(last)sum+=last[1]-last[0];count++;last=j.slice();}else last[1]=Math.max(last[1],j[1]);}if(last)sum+=last[1]-last[0];return {D,sum,count};
}
for(let q=2;q<=Q;q++)for(let p=1;p<q;p++)if(gcd(p,q)===1){const z=clip(p,q),bad0=200*(50*q*z.sum+z.D*z.count)>=31*z.D*50*q;
good.set(p+","+q,!bad0);if(bad0)bad.push([p,q,z.sum/z.D+z.count/(50*q),z.count,z.sum/z.D]);}
const units=Array.from({length:Q+1},(_,q)=>Array.from({length:Math.max(0,q-1)},(_,i)=>i+1).filter(x=>gcd(x,q)===1));
let left=[],max=0,total=0;
function isGood(a,b,c){let p=b-a,q=c-a,g=gcd(p,q);return good.get((p/g)+","+(q/g))!==false}
for(let p=2;p<=Q;p++)for(let q=p;q<=Q;q++){const c=p*q/gcd(p,q);
for(const u of units[p])for(const v of units[q]){if(p===q&&u>=v)continue;const x=(c/p)*u,y=(c/q)*v,a=Math.min(x,y),b=Math.max(x,y);
if(a===b||b/gcd(a,b)>Q||(c-a)/gcd(b-a,c-a)>Q)continue;total++;
if(isGood(0,a,b)||isGood(0,a,c)||isGood(0,b,c)||isGood(a,b,c))continue;max=Math.max(max,c);left.push([a,b,c]);}}
console.log({total,bad,left,max});
```

### Literal finite replay
```js
const Q=123,D0=8925,T=2678,A=1787,good=new Map(),bad=[];
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return a}
function clip(p,q){
 const D=D0*p*q*(q-p);let a=0,b=0,ij=[],sum=0,count=0;
 while(a<p&&b<q){
  const lo=Math.max(a*(D/p),b*(D/q)),hi=Math.min((a+1)*(D/p),(b+1)*(D/q));
  if(lo<hi)for(let h=0;h<2;h++){
   const s=h?q:p,t=h?p:q,u=h?b:a,v=h?a:b;
   for(let i=1;i<=2;i++)for(let j=i+1;j<=3;j++){
    let L=Math.max(lo,(D/(D0*t))*(D0*v+j*T-A)),R=Math.min(hi,(D/(D0*s))*(D0*u+i*T));
    const ex=(D/(D0*(t-s)))*(D0*(v-u)+(j-i)*T);
    if(t>s)R=Math.min(R,ex);else L=Math.max(L,ex);
    if(L<=R)ij.push([L,R]);
   }
  }
  const ab=(a+1)*q,bb=(b+1)*p;if(ab<=bb)a++;if(bb<=ab)b++;
 }
 ij.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);let last=null;for(const j of ij){if(!last||j[0]>last[1]){if(last)sum+=last[1]-last[0];count++;last=j.slice();}else last[1]=Math.max(last[1],j[1]);}if(last)sum+=last[1]-last[0];const merged=[];for(const j of ij){if(!merged.length||j[0]>merged[merged.length-1][1])merged.push(j.slice());else merged[merged.length-1][1]=Math.max(merged[merged.length-1][1],j[1]);}return {D,merged};
}
function clipCore(I,v){const out=[];for(let k=0;k<I.length;k+=4){
 const a=I[k],b=I[k+1],c=I[k+2],d=I[k+3];
 for(let j=Math.floor((v*a)/b);(14*j+1)*d<14*v*c;j++){
  let l=14*j+1,m=14*v,h=14*j+13,n=m;
  if(l*b<a*m){l=a;m=b}if(h*d>c*n){h=c;n=d}
  if(l*n<h*m)out.push(l,m,h,n);
 }
}return out}
function maxlen(I){let N=0,D=1;for(let k=0;k<I.length;k+=4){const n=I[k+2]*I[k+1]-I[k]*I[k+3],d=I[k+1]*I[k+3];if(n*D>N*d){N=n;D=d}}return[N,D]}
const pcache=new Map();
function pairCount(a,b,k){const h=gcd(a,b), p=a/h,q=b/h,key=p*128+q;let z=pcache.get(key);if(!z){z=clip(p,q);pcache.set(key,z);}
const m=gcd(k,h),v=k/m,shift=(h/m)%2,den=2*z.D;let n=0;
for(const [l,r] of z.merged){let L=Math.ceil((2*v*l-shift*z.D)/den),R=Math.floor((2*v*r-shift*z.D)/den);if(R>=L)n+=R-L+1;}return m*n;}
const cores=[];for(let mask=0;mask<4096;mask++){const P=[];for(let j=0;j<12;j++)if(mask>>j&1)P.push(j+1);if(P.length!==8)continue;let I=[0,1,1,2];for(const p of P)I=clipCore(I,p);cores.push([P,I]);}
function coreCount(I,k){let z=0;for(let i=0;i<I.length;i+=4){const a=I[i],b=I[i+1],c=I[i+2],d=I[i+3],l=Math.ceil((14*k*a-b)/(14*b)),r=Math.floor((14*k*c-13*d)/(14*d));if(r>=l)z+=r-l+1;}return 2*z;}
let tested=0,miss=0,maxmiss=0,rows=[],exactFails=[];
for(let k=200;k<3748;k++){
const C=Math.floor(k/50),w=C+1,ns=cores.map(([P,I])=>coreCount(I,k)),min=Math.min(...ns),FP=new Int32Array(w*w);
 for(let p=1;p<C;p++)for(let q=p+1;q<=C;q++)FP[p*w+q]=pairCount(p,q,k);
 for(let a=1;a<C-1;a++)for(let b=a+1;b<C;b++)for(let c=b+1;c<=C;c++){
  if(c===a+b)continue;tested++;
  const count=Math.min(FP[a*w+b],FP[a*w+c],FP[b*w+c],FP[(b-a)*w+(c-a)]);
  if(count<min)continue;miss++;maxmiss=Math.max(maxmiss,k);if(rows.length<30)rows.push([k,a,b,c,count,min]);
  // Direct exact finite check of the actual covered k gaps, for all 495 cores only on the misses.
  let hit=0;
  for(let j=0;j<cores.length;j++){if(ns[j]>count)continue;const [P,I]=cores[j];let pass=false;
   for(let t=0;t<I.length&&!pass;t+=4){const u=I[t],d=I[t+1],v=I[t+2],f=I[t+3],l=Math.ceil((14*k*u-d)/(14*d)),r=Math.floor((14*k*v-13*f)/(14*f));
    for(let h=l;h<=r;h++){let J=[14*h+1,14*k,14*h+13,14*k];for(const s of [a,b,c])J=clipCore(J,k+s);
      const [N,D]=maxlen(J);if(7*(k+c)*N>D){pass=true;break;}}}
   if(!pass){hit++;if(exactFails.length<30)exactFails.push([k,a,b,c,P]);}
  }
 }
}
console.log({tested,miss,maxmiss,rows,exactFails});
```

Three archive comparisons:
- [Full-projection CRT triangles](https://github.com/eliottcassidy2000/math/blob/7eb39f2a94630c7e0bacc3e2442d365fdbca948a/research/lonely-runner-full-projection-crt-triangles-sharp-all-dyadic-grids.md): projecting a marked triangle is useful without assuming a common phase lift.
- [Symmetry-line octahedron](https://github.com/eliottcassidy2000/math/blob/84a158352c2cc537e42afbdb45160607e436cad2/04-computation/symmetry_geometry_s90f.py): distinguish actual ordered centers from abstract opposite pairs, then exploit relabelling.
- [Pairwise co-emptiness driver](https://github.com/eliottcassidy2000/math/blob/3a5e0fd9e4e8676f0b27d284b0b2c9840bd6f006/04-computation/lrc_gk8_moment_decomposition_macmini_S60.py): the low-order support matters only after identifying the correct geometric event; here the ordered triangular support, not a raw pair-product assumption, pays for the larger slope.
