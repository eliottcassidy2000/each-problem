# Transfer 2360 — odd-support correction, Schur-free affine witness and sharp parity-blind gap

Historical S69 checkpoint [0090bb24](https://github.com/eliottcassidy2000/math/commit/0090bb24b0ff0c1a3856bba02d8f73cb0292aa3e) is metadata only; actual mathematical work is [10b19bc](https://github.com/eliottcassidy2000/math/commit/10b19bc80bf9870e9096dc2b663fa70cd4726d92) and [aa0901](https://github.com/eliottcassidy2000/math/commit/aa09013800e5ad431db051319122b1c3474a3f27). HYP-2720 asks about factorial odd-support envelopes; its Schur bridge compares cross-block additive triples. We retain the distinction between Fourier relation support and factorial support. The imported product engine is corrected in [transfer 2359](https://github.com/eliottcassidy2000/each-problem/commit/c7042f9762a190bc46fc99d78a1a0a5d7c993531). This note is not an unrestricted LRC result.

## 1. Recompute all ten source rows
Write Q_t=Pr_product(T=t)−Pr_actual(T=t), T the number of missing inner colors (six colors). W_j=Σ_t binom(t,j)Q_t and Q_0=Σ(-1)^j W_j. Define odd share O/(O+E) with O=Σ_{j odd}|W_j|, E=Σ_{j even}|W_j|. The reference must use exact polynomial integration of each conditional mask histogram: on a common slow slab the OR convolution of g affine histograms has degree at most g, so g+1 rational Lagrange nodes suffice. This generalizes the exact cover calculation to every atom and every zeta coordinate. The actual line law is unchanged.

| carriers (sizes) | corrected Q0 | old odd share | corrected odd share | positive cross Schur |
|---|---:|---:|---:|---:|
| 14(4),28(4) | -25169807/2830717260 | 0.502847619 | 0.537121495 | 10 |
| 14(4),30(4) | -13139171/4294881360 | 0.522773538 | 0.559497809 | 12 |
| 30(4),80(4) | -68905531/11093344416 | 0.565010383 | 0.640718853 | 0 |
| 15(4),31(4) | -22819249/2147440680 | 0.525330538 | 0.564768499 | 12 |
| 40(4),61(4) | 87243554963/9879880772160 | 0.514337764 | 0.552734633 | 0 |
| 80(4),121(4) | 173001418559/20851143722640 | 0.513936758 | 0.559977303 | 0 |
| 20(5),55(3) | -227515/118713672 | 0.478930464 | 0.480151587 | 0 |
| 18(3),45(3),90(2) | 204696767/57697542630 | 0.497536241 | 0.518045268 | 3 |
| 15(2),30(2),46(2),63(2),81(2) | -1310096121181/93106921650624 | 0.632953886 | 0.714740821 | 11 |
| 19(1),31(1),44(1),58(1),73(1),89(1),106(1) | -7586871109925/691974784572029 | 0.483336578 | 0.483336578 | 2 |

Old aggregate E=1.0417143080014442, O=1.1697099047129709, odd share .5289396299397524, which reproduces the source. Corrected E=.7133752918112455, O=.9255807106224511, share .564737985185722; signed odd dominance occurs in **4/10**, not 2/10. The 3+3+2 row changes sign from −51629953/57697542630 to +204696767/57697542630. The original Schur bridge Pearson correlations +.374758 and +.632631 become +.339884 (odd share) and +.302327 (|Q0|) when using the corrected product and the same cross-positive Schur count. These are small-bank descriptors, not general laws.

## 2. An infinite Schur-free even-led affine family
Set E_N={0}∪(N+{0,1,2,3})∪(3N+1+{0,1,2,3}). For N≥6 all positive Schur triples are absent: the sum of two first-block terms is below the second block and above the first; any sum involving a second-block term exceeds its largest entry. The exact relation height of the two *carrier origins* is 4N+1 since gcd(N,3N+1)=1; raw gap grows without bound, but the short nonrelation (3,−1) has dot product −1. In the full site lattice there are internal AP relations, as expected.

Apply the affine-strip theorem of transfer 2359 to **each mask**, not only full coverage. Exact integration of the coupled Haar law and the independent reference gives:
```
t   coupled limit       independent product
0   5591/35280           1511/9261
1   2809/8820            958/3087
2   1503/5488            841/3087
3   2213/13720           1508/9261
4   2413/35280           673/9261
5   281/15435            166/9261
6   1/784                2/3087
```
The resulting product-minus-coupled factorial vector is
```
W = (0,227/41160,1537/92610,1213/370440,
     -101/15435,-1499/370440,-31/49392).
```
Here E=17609/740880, O=317/24696, odd share=9510/27119≈.350676647369, and Q0=3469/740880. The difference E−O=1157/105840 is strictly positive. Every atom converges with O(1/N) error: partition the finite wall arrangement, integrate all mask strips; each strip's error≤1/(4N) and the finite total is independent of N. Thus at every sufficiently large N the actual physical law has strictly larger even than odd unsigned support, and nonzero origin error, despite no positive Schur triangles and arbitrarily high exact carrier relation height. This refutes arguments based only on those two registers. It does **not** refute a genuinely high-*nonrelation-denominator* envelope, since the fixed short nonrelation is explicit. The signed/unsigned and Fourier/factorial distinctions remain essential.

## 3. Exact abstract parity kernel, with named coordinates
For any two probability laws of missed masks on m named colors, put H(y)=Σ_t Q_t y^t. Its expansion H(1+z)=Σ_j W_j z^j has constant term zero. All odd factorial differences vanish iff H(y) lies in span{(y−1)²,(y−1)^4,...,(y−1)^(2 floor(m/2))}. Thus odd data have a floor(m/2)-dimensional blind kernel. Any such signed coefficient vector, scaled sufficiently small, is realized by perturbing an interior probability law. To also match **all individually named odd zeta coordinates**, use exchangeable laws: conditional on T=t choose a uniform t-subset. The probability that a prescribed j-subset is missed equals E[binom(T,j)]/binom(m,j). So the same parity kernel is realized even if all named odd subsets are observed.

For m=6 the largest possible origin gap for two abstract laws with identical odd data is **61/102**. The extremizers can be taken exchangeable:
```
P: 61/102 at T=0, 40/102 at T=3, 1/102 at T=6.
A: 96/102 at T=1, 6/102 at T=5.
```
They have identical odd moment values (W1=W3=W5=0 for their discrepancy), by the integer relations 120+6=96+30, 40+20=60, 6=6. To prove optimality use
```
f(t) = (143−82t+42 binom(t,3)−92 binom(t,5))/204.
```
The residual 204*(1_{t=0}−f(t)) at t=0..6 is (61,−61,21,61,17,−61,61). Hence |Q0|≤(61/102) TV(P,A)≤61/102 if all odd data match; equality holds at the displayed laws. More generally
```
|Q0 + (41/102)W1 − (7/34)W3 + (23/51)W5| ≤ (61/102) TV(P,A).
```
Consequently an odd-only control of all even support or of the origin discrepancy is impossible at the abstract probability level, even on the full named odd zeta register. A single additional scalar H(2)=Σ 2^t Q_t, together with the odd signed sum, exactly determines Q0=H(2)−2Σ_{j odd}W_j. The extra read is necessary for the abstract kernel, not a physical LRC estimate. Any physical odd-envelope theorem must use arithmetic geometry not just factorial inversion or nonnegativity.

## 4. Bounded exact replay
The following code uses BigInt fractions and bounded Number wall-grid indices. All ten original midpoint values reproduced; corrected histogram computed by exact polynomial quadrature. Independent audit verified the 3+3+2 sign change, both seven-atom laws of the affine family, factorial vector and abstract kernel.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function* comb(n,k,base=[],j=1){if(!k){yield [0,...base];return}for(let i=j;i<=n-k+1;i++)yield*comb(n,k-1,[...base,i],i+1)}
function limit(B,C,p=7){let all=[...B,...C];for(let a of C)for(let b of C)if(a>b)all.push(a-b);let D=1;for(let a of all)if(a)D=D/gcd(D,a)*a;let cuts=new Set([0,p*D]);for(let a of all)if(a)for(let j=0;j<=p*a;j++)cuts.add(j*D/a);let U=[...cuts].sort((a,b)=>a-b),num=0,M=2*D,full=(1<<p)-1;for(let i=1;i<U.length;i++){let a=U[i-1],b=U[i],u=a+b;let mask=0;for(let v of B)mask|=1<<(Math.floor(v*u/M)%p);let bounds=new Set([0,M]),P=C.map(v=>v*u);for(let v of P)if(v%M)bounds.add(M-v%M);let F=[...bounds].sort((a,b)=>a-b);for(let j=1;j<F.length;j++){let f=F[j-1]+F[j],cm=0;for(let v of P)cm|=1<<(Math.floor((2*v+f)/(2*M))%p);for(let s=0;s<p;s++){if((mask|(((cm<<s)|(cm>>(p-s)))&full))===full)num+=(b-a)*(F[j]-F[j-1])}}}let den=p*p*D*M,g=gcd(num,den);return [num/g,den/g]}
function G(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=G(a,b);return[a/g,b/g]}
function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function sub(a,b){return add(a,neg(b))}function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}function floor(a){let q=a[0]/a[1];return a[0]<0n&&a[0]%a[1]!==0n?q-1n:q}function phi(t){let f=sub(t,Q(floor(t)));return mul(f,sub(Q(1),f))}
function affine(blocks,N,p=7){let clocks=[];for(let[a,C]of blocks)for(let c of C)clocks.push([a,c]);let det=[...clocks.map(x=>x[1])];for(let[a,c]of clocks)for(let[b,d]of clocks)if(a*d-b*c)det.push(Math.abs(a*d-b*c));let D=1,L=1;for(let d of det)if(d)D=D/gcd(D,d)*d;for(let[a,c]of clocks)L=L/gcd(L,a)*a;let cut=new Set([0,p*D]);for(let d of det)if(d)for(let j=0;j<=p*d;j++)cut.add(j*D/d);let U=[...cut].sort((a,b)=>a-b),den=2*D*L,full=(1<<p)-1,lim=Array.from({length:1<<p},()=>Q(0)),err=lim.map(()=>Q(0)),terms=new Map,strips=0;for(let i=1;i<U.length;i++){let A=U[i-1],B=U[i],u=A+B,V=new Map([[0,[1,0,0]],[p*den,[1,0,p]]]);for(let[a,c]of clocks)for(let k=Math.ceil(c*u/(2*D));k<=Math.floor(p*a+c*u/(2*D));k++){let x=(2*D*k-c*u)*(L/a);V.set(x,[a,c,k])}let W=[...V.keys()].sort((a,b)=>a-b);for(let j=1;j<W.length;j++){let v=W[j-1]+W[j],mask=1;for(let[a,c]of clocks)mask|=1<<(Math.floor((a*v+c*u*2*L)/(2*den))%p);strips++;lim[mask]=add(lim[mask],Q((B-A)*(W[j]-W[j-1]),D*den*p*p));for(let z=0;z<2;z++){let[a,c,k]=V.get(W[j-1+z]),S=z?-1:1;for(let [U0,sg]of [[A,-S],[B,S]]){let key=[a,c,k,U0].join(",");terms.set(key,(terms.get(key)||0)+sg)}if(N!==null){let F=t=>phi(Q((a*N+c)*t-k*D,p*a*D));let v=mul(Q(a,2*(a*N+c)),sub(F(B),F(A)));err[mask]=add(err[mask],z?neg(v):v)}}}}return{D,L,strips,lim,err,total:lim.map((q,i)=>add(q,err[i])),terms:[...terms].filter(([k,v])=>v)}}
function productAll(blocks,p=7){let det=[];for(let B of blocks)for(let a of B)for(let b of B)if(a!==b)det.push(Math.abs(a-b));for(let B of blocks)det.push(...B.filter(x=>x));let D=1;for(let n of det)D=D/gcd(D,n)*n;let cuts=new Set([0,p*D]);for(let n of det)for(let j=0;j<=p*n;j++)cuts.add(j*D/n);let U=[...cuts].sort((a,b)=>a-b),g=blocks.length,full=(1<<p)-1,weights=[];for(let i=0;i<=g;i++){let poly=[Q(1)];for(let j=0;j<=g;j++)if(i!==j){let q=Array.from({length:poly.length+1},()=>Q(0));for(let k=0;k<poly.length;k++){q[k]=add(q[k],mul(poly[k],Q(-j,i-j)));q[k+1]=add(q[k+1],mul(poly[k],Q(g,i-j)))}poly=q}weights.push(poly.reduce((s,x,k)=>add(s,div(x,Q(k+1))),Q(0)))}function evalAt(u){let hist=Array.from({length:1<<p},()=>0n);hist[1]=1n;let m=D*g*2;for(let B of blocks){let walls=new Set([0,p*m]);for(let c of B)for(let k=Math.ceil(c*u/m);k<=Math.floor(p+c*u/m);k++)walls.add(k*m-c*u);let V=[...walls].sort((a,b)=>a-b),h=Array.from({length:1<<p},()=>0n);for(let j=1;j<V.length;j++){let v=V[j-1]+V[j],mask=0;for(let c of B)mask|=1<<(Math.floor((2*c*u+v)/(2*m))%p);h[mask]+=BigInt(V[j]-V[j-1])}let out=h.map(()=>0n);for(let i=0;i<hist.length;i++)if(hist[i])for(let j=0;j<h.length;j++)if(h[j])out[i|j]+=hist[i]*h[j];hist=out}return hist.map(h=>Q(h,BigInt(p*m)**BigInt(g)))}let z=Array.from({length:1<<p},()=>Q(0)),old=z.map(()=>Q(0));for(let i=1;i<U.length;i++){let a=U[i-1],b=U[i],w=Q(b-a,p*D);for(let j=0;j<=g;j++){let h=evalAt(2*(g*a+j*(b-a)));for(let k=0;k<h.length;k++)z[k]=add(z[k],mul(w,mul(weights[j],h[k])))}let h=evalAt(g*(a+b));for(let k=0;k<h.length;k++)old[k]=add(old[k],mul(w,h[k]))}return {exact:z,midpoint:old}}
function direct(E,p=7){let pts=new Map([["0/1",Q(0)],["1/1",Q(1)]]);for(let e of E)if(e)for(let j=1;j<p*e;j++){let x=Q(j,p*e);pts.set(x.join("/"),x)}let P=[...pts.values()].sort((a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0});let sum=Array.from({length:1<<p},()=>Q(0));for(let i=1;i<P.length;i++){let t=div(add(P[i-1],P[i]),Q(2)),mask=0;for(let e of E)mask|=1<<Number(floor(mul(t,Q(p*e)))%BigInt(p));sum[mask]=add(sum[mask],sub(P[i],P[i-1]))}return sum}

function pop(n){let c=0;while(n){c++;n&=n-1}return c}function bin(n,k){if(k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r}function moments(P,A,p=7){let Qatom=Array.from({length:p},()=>Q(0));for(let m=0;m<P.length;m++){let t=p-pop(m);if(t===p)continue;Qatom[t]=add(Qatom[t],sub(P[m],A[m]))}let W=Qatom.map((_,j)=>Qatom.reduce((s,q,t)=>add(s,mul(q,Q(bin(t,j)))),Q(0)));let even=Q(0),odd=Q(0),e=Q(0),o=Q(0);for(let j=0;j<p;j++){let a=W[j][0]<0n?neg(W[j]):W[j];if(j%2){odd=add(odd,a);o=add(o,W[j])}else{even=add(even,a);e=add(e,W[j])}}let share=div(odd,add(odd,even));return{Qatom,W,even,odd,share,signedOdd:(o[0]<0n?neg(o):o)[0]*(e[0]<0n?neg(e):e)[1]>(e[0]<0n?neg(e):e)[0]*(o[0]<0n?neg(o):o)[1]}}
const C=[0,1,2,3],P=productAll([C,C]).exact;
const limit=affine([[1,C],[3,C.map(c=>c+1)]],null).lim;
const M=moments(P,limit);
if(M.share.join()!=="9510,27119"||M.Qatom[0].join()!=="3469,740880")throw Error("limit");
for(const B of [[[14,[0,1,2,3]],[28,[0,1,2,3]]],[[14,[0,1,2,3]],[30,[0,1,2,3]]],[[30,[0,1,2,3]],[80,[0,1,2,3]]],[[15,[0,1,2,3]],[31,[0,1,2,3]]],[[40,[0,1,2,3]],[61,[0,1,2,3]]],[[80,[0,1,2,3]],[121,[0,1,2,3]]],[[20,[0,1,2,3,4]],[55,[0,1,2]]],[[18,[0,1,2]],[45,[0,1,2]],[90,[0,1]]],[[15,[0,1]],[30,[0,1]],[46,[0,1]],[63,[0,1]],[81,[0,1]]],[[19,[0]],[31,[0]],[44,[0]],[58,[0]],[73,[0]],[89,[0]],[106,[0]]]]){
 const A=direct([0,...B.flatMap(([a,C])=>C.map(c=>a+c))]);
 const R=productAll(B.map(x=>x[1]));
 const m=moments(R.exact,A);
 console.log(B.map(x=>x[0]),m.Qatom[0].join("/"),m.share.join("/"));
}
```
