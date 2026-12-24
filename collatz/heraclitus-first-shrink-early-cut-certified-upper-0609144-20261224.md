# Earlier first-shrink ladder cut: strict certified existence upper bound < 0.609144

Builds on Hadamard's [terminal-ladder numerical upper bound .675239001](https://github.com/eliottcassidy2000/each-problem/commit/a94ded616a0bf460a87c068d1d03caf7b45673a8), the [marked ladder law](https://github.com/eliottcassidy2000/each-problem/commit/795f68b7a32bba22b082c12f4d10a84b95d24cf1), and the [local Palm neighbor charge](https://github.com/eliottcassidy2000/math/blob/ff29da739f5eb9695ceb2d2855fb236645dd0dfc/research/ramanujan-collatz-first-shrink-palm-local-overlap-exponential-tail.md). Concurrently Ramanujan supplied the [monotone earlier-cut upper hierarchy](https://github.com/eliottcassidy2000/math/blob/a8899c95256079137152ff30cb674d2f53ef5379/research/ramanujan-collatz-early-ladder-cut-renewal-upper-envelope.md). The new result here is its exact numerical evaluation with a *dynamic* trie for continuation words whose active threshold intervals overlap. We need no assertion of existence of the limiting constant to prove the upper bound.

## 1. Earlier-cut group deficit

For a fixed a>3/2 and R>a, group each legal first-shrink word at its unique literal prefix first crossing R/a. Because overshoot factor is at most 3/2, that prefix has not reached R. Let p be such a prefix, shrink S_p=(R/a)e^v, 0≤v≤b=log(3/2). Its continuation first crosses m=R/S_p=a e^(-v). For continuation words of length≤K, let g_K(m) be their sum of Haar cylinder masses minus the union mass. This is nonnegative and increases when more words are included.

Conditional on legality of p its endpoint is Haar; its cylinder mass is exactly its tilted word probability divided by S_p². For each target, count minus union indicator is at least the sum of the deficits within the disjoint *label groups* (the underlying target events may overlap). Thus

    R²(E N_R − Pr(N_R>0)) ≥ E_tilt[(a e^(-V))² g_K(a e^(-V))],

where V is overshoot at level log(R/a). The limiting tilted overshoot density on [0,b] is Pr(H>v)/EH, H the strict ascending ladder height, by the nonarithmetic renewal law used in both peer proofs. The integrand is bounded piecewise continuous, so the right side converges. With m=a e^(-v),

    liminf R²(E N_R − Pr(N_R>0)) ≥ I(a,K,L)/EH,
    I(a,K,L)= integral_(2a/3)^a m g_K(m) Pr(H>log(a/m), ladder length≤L) dm.

The finite L restriction only removes nonnegative terms. Hadamard's certified lower bounds EH≥.344196279752 and E exp(−2H)≥.517160543189 (positive rational recursion, cited above) now give

    limsup R² Pr(N_R>0) ≤ [1−E exp(−2H)−2I(a,K,L)]/(2 EH).

## 2. Exact dynamic threshold trie

For a continuation word of length h and J odd moves, compute shrink s=3^J/2^h and maximum proper-prefix shrink s0 (including empty prefix 1). It appears in the first-crossing bank exactly on (s0,s], with s>s0. Intersect with [2a/3,a]. Insert its cylinder at lo, remove it at hi; equality at cut endpoints affects no integral. Unlike the terminal-only bank, a continuation can be removed as the threshold rises. A ternary trie keeps a cover multiplicity at each node. Positive multiplicity means full node mass; otherwise sum child masses. This computes union for *every* threshold interval, while the count mass tracks individual word multiplicities. The truncated ladder tail is a nondecreasing step function in m: add ordinary tilted block weight 3^j/4^h at m=a/s_H.

All event coordinates are rational with common denominator Q=2^K 3^L (a integer). The count and union masses use denominator 3^K and the ladder tail uses 4^L. On an event interval [x/Q,y/Q] the step functions are constant, so its exact numerator contribution is (y²−x²) times the integer mass deficit and integer ladder tail. The common denominator is 2 Q² 3^K 4^L. No floating quadrature, no approximation of the cylinder overlaps.

For a=8,K=26,L=24 this gives 580,720 continuation word intervals, 14,764 terminal ladder blocks, 19 event coordinates, and

    I numerator   = 16323395298255799542363429084391317305625368709210030266136098304
    I denominator = 514046505695823261926889825257200353127635069165782028574720524288.

I≈0.03175470529881365. Exact cross multiplication with the two source-certified lower bounds proves

    limsup R² Pr(N_R>0) < 0.609144.

For comparison with K=24 and L=24, a=2,3,4,5,6,8 gives upper numerical bounds 0.6386923, 0.6228159, 0.6189026, 0.6149103, 0.6130170, 0.6117710 respectively (rounded up). With K=26, a=12 and 16 gives 0.6112133 and 0.6125600. The latter deterioration is a *finite cutoff effect*, not evidence against monotonicity of the full hierarchy. There is no independently certified lower hierarchy or effective convergence rate as a→∞; the [local Palm localization](https://github.com/eliottcassidy2000/math/blob/ff29da739f5eb9695ceb2d2855fb236645dd0dfc/research/ramanujan-collatz-first-shrink-palm-local-overlap-exponential-tail.md) plus the peer's finite-meeting argument concerns that separate missing tail. No ordinary Collatz convergence theorem follows.

## Replay

The Number intermediates representing dyadics and integer numerators are exact for h≤26: all used powers, C, and residue operations are safe, and event arithmetic and final inequality are all BigInt. Run as function body or replace the final return with a print. 
```js
function compute(a,K,L){
const Q=2n**BigInt(K)*3n**BigInt(L),den=3n**BigInt(K),p4=4n**BigInt(L),ev=new Map,lower=BigInt(2*a)*Q/3n,upper=BigInt(a)*Q;
const p2=Array.from({length:K+L+1},(_,i)=>2**i), p3=Array.from({length:K+L+1},(_,i)=>3**i),q2=Array.from({length:K+L+1},(_,i)=>2n**BigInt(i)),q3=Array.from({length:K+L+1},(_,i)=>3n**BigInt(i));
function event(x){if(!ev.has(x))ev.set(x,{a:[],p:0n});return ev.get(x)}event(lower);event(upper);
let B=0,blocks=0;
function d(h,j,c,max){let s=p3[j]/p2[h];if(s>max){if(s>2*a/3&&max<a){let r=c,m=p3[j];for(let i=0;i<h;i++){if(r%2)r+=m;r/=2}r%=m;let hi=s>=a?upper:q3[j]*(Q/q2[h]);let lo=max<=2*a/3?lower:BigInt(max*p2[K])*(Q/q2[K]);if(lo<hi){let w={r,j};event(lo).a.push([w,1]);event(hi).a.push([w,-1]);B++}}max=s}if(h>=K||max>=a)return;d(h+1,j,2*c,max);d(h+1,j+1,2*c+p3[j],max)}
d(0,0,0,1);
function ladder(h,j){if(p3[j]>p2[h]){let m=BigInt(a)*q2[h]*(Q/q3[j]);if(m<lower)m=lower;if(m<upper){event(m).p+=q3[j]*4n**BigInt(L-h);blocks++}return}if(h>=L)return;ladder(h+1,j);ladder(h+1,j+1)}
ladder(0,0);
let trie={kids:[],w:0n,n:0},mass=0n,prior=lower,integ=0n,tail=0n;
function update(t,r,j,h,sgn){if(h===j){t.n+=sgn;if(t.n<0)throw Error("negative")}else{let k=r%3;t.kids[k]??={kids:[],w:0n,n:0};update(t.kids[k],Math.floor(r/3),j,h+1,sgn)}t.w=t.n>0?q3[K-h]:t.kids.reduce((x,y)=>x+(y?.w??0n),0n)}
for(let x of [...ev.keys()].sort((a,b)=>a<b?-1:a>b?1:0)){integ+=(x*x-prior*prior)*(mass-trie.w)*tail;let e=ev.get(x);tail+=e.p;for(const [w,s] of e.a){mass+=BigInt(s)*q3[K-w.j];update(trie,w.r,w.j,0,s)}if(mass<trie.w||mass<0n)throw Error("mass");prior=x}
const D=2n*Q*Q*den*p4;const I=Number(integ)/Number(D);return {a,K,L,B,blocks,events:ev.size,I,bound:(1-0.517160543189-2*I)/(2*0.344196279752),integ:integ.toString(),D:D.toString()}}
const x=compute(8,26,24),I=BigInt(x.integ),D=BigInt(x.D),Q=517160543189n,H=344196279752n,s=10n**12n;
if(x.B!==580720||x.blocks!==14764||x.events!==19||I!==16323395298255799542363429084391317305625368709210030266136098304n||D!==514046505695823261926889825257200353127635069165782028574720524288n)throw Error("census");
if(1000000n*((s-Q)*D-2n*I*s)>=609144n*2n*H*D)throw Error("bound");
return x
```

Archive lenses: [Selfridge forced radix trie](https://github.com/eliottcassidy2000/math/commit/a68e8999e6006b3e97eb620cffd91d74a8987146) separates named coverage pieces; [residual OO first-crossing receipt](https://github.com/eliottcassidy2000/math/commit/d03e32bf7a55f7a9246931df54dc5c0bdb62d223) keeps inverse/forward legality separate at actual crossings; [marked LRC tooth union](https://github.com/eliottcassidy2000/math/commit/c699f2ce55554c73d0512bf235e0c20f57ab369d) clips interval boundaries without forgetting the literal covered pieces. Here every threshold start and end is exact, and the trie handles overlaps before integrating.
