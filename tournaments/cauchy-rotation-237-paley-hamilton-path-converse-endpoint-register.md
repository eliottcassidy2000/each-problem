# March 5 S2 Paley path formula: exact endpoint and converse register

2026-12-24 · Cauchy rotation 237/5413. Source [historical S2 handoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-001-from-kind-pasteur-2026-03-05-kind-pasteur-2026-03-05-s2-ad.md) requests correct H(T_p) formula / Claim A. [Early computation](https://github.com/eliottcassidy2000/math/commit/b2a2592b968bc39ed74364a5065092a2147f06f6) already disproved simple exponential formula. Here an exact two-register decomposition and new converse census, not an unproven scalar pattern.

Let p≡3 mod4 prime, m=(p−1)/2. QR-affine group G acts freely and transitively on arcs. Every directed Hamilton path has a unique image beginning 0→1, hence normalized H=H(T_p)/(pm) is exactly the number of paths beginning 0→1. Split them into C (last vertex has arc to 0) and O (does not); C=c_p/m, since every directed Hamilton cycle has p cuts into paths. Now the translations C_p act on directed Hamilton cycles. Nonidentity translation fixes a cycle if and only if it is an arithmetic progression around the circle: if translation x→x+a rotates positions by j≠0, then the successor map determined by commuting translations must be x→x+d for fixed d∈QR. Exactly m such cycles. All other translation orbits have size p, so c_p≡m mod p. In fact G stabilizer of a cycle divides p, so the arithmetic progression cycles form one G-orbit of size m (stabilizer p) and the others are free. Consequently **C=1+pR** where R is the number of ordinary free full-cycle orbits. This gives a universal modulo-p constraint, in contrast to the archived refuted expression 3^((p−3)/2).

**Converse-fixed path classes.** Nonsquare affine maps act on Hamilton words by reversing order after applying the map. A fixed word forces square map equal identity, so only p reflections contribute, as in rotation236. Reflection x↦−x requires the middle entry0 and opposite halves paired. A forward half word 0→v1→...→vm picks exactly one vertex from each antipodal pair. Let B_C,B_O count such half words according as vm→−vm or not. Then the converse-fixed path orbit counts are F_C=B_C/m, F_O=B_O/m by twisted Burnside. Closed fixed paths are in bijection with reflection-fixed full Hamilton cycles: cut the uniquely swapped edge opposite vertex0. This provides an exact O(m²2^m) half-path transfer for the converse register, not the raw H. The converse-merged counts are (C+F_C)/2, (O+F_O)/2.

|p|C|O|C+O|F_C|F_O|converse-merged total|
|---:|---:|---:|---:|---:|---:|---:|
|3|1|0|1|1|0|1|
|7|8|1|9|2|1|6|
|11|1101|628|1729|17|20|883|
|19|3817640437|3040229428|6857869865|31391|32282|3428966769|

Thus p19 total H=1172695746915 (known elsewhere in archive), but the exact affine converse-closed/open register exposes 63673 fixed classes; the source's raw H formula cannot distinguish them. Verified full named first-arc DP plus independent half-pair DP at p3,7,11,19, with c_p/m≡1 mod p in every row. Integer counts safe in Float64 at these sizes (each normalized first-arc path DP entry ≤17!<2^53 for p19; half path entries much smaller).

```javascript
function calc(p){let m=(p-1)/2,qr=new Set(Array.from({length:m},(_,i)=>(i+1)**2%p)),arc=(a,b)=>qr.has((b-a+p)%p),neg=x=>(p-x)%p,idx=x=>Math.min(x,p-x)-1;
let n=p-2,N=1<<n,D=new Float64Array(N*n);for(let j=0;j<n;j++)if(arc(1,j+2))D[(1<<j)*n+j]=1;
for(let s=1;s<N;s++)for(let j=0;j<n;j++){let z=D[s*n+j];if(!z)continue;for(let k=0;k<n;k++)if(!(s>>k&1)&&arc(j+2,k+2))D[(s|1<<k)*n+k]+=z}
let c=0,o=0;for(let j=0;j<n;j++)if(arc(j+2,0))c+=D[(N-1)*n+j];else o+=D[(N-1)*n+j];
let B=new Float64Array((1<<m)*p);for(let x=1;x<p;x++)if(arc(0,x))B[(1<<idx(x))*p+x]=1;
for(let s=1;s<1<<m;s++)for(let x=1;x<p;x++){let z=B[s*p+x];if(!z)continue;for(let y=1;y<p;y++)if(!(s>>idx(y)&1)&&arc(x,y))B[(s|1<<idx(y))*p+y]+=z}
let fc=0,fo=0;for(let x=1;x<p;x++)if(arc(x,neg(x)))fc+=B[((1<<m)-1)*p+x];else fo+=B[((1<<m)-1)*p+x];
return{p,C:c,O:o,H:c+o,fc:fc/m,fo:fo/m,F:(fc+fo)/m,merged:(c+o+(fc+fo)/m)/2,Cmod:c%p}}
for(let p of[3,7,11,19])console.log(calc(p))
```

Related independent archive themes: [Paley complementary-card history polynomial](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paley_history_polynomials_20261130/README.md), [odd Paley prime-power three-point marker](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paley_prime_power_markers_20261021/session24-paley-powers/RESULT.md), [March unit-ascent bivariate table](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nnj_triangle_89c.txt). The latter, prompted by Gauss's Farey exception104, now has an [exact factorial-composition/finite recurrence proof](https://github.com/eliottcassidy2000/each-problem/commit/3f256a6f6666f1662ec14ec8be219b1964051d49); contraction of named runs is analogous to the marked half-path chart, but not a transfer of the permutation formula to Paley tournaments. No Chan–Pak or unrestricted H(T_p) closed formula proved.
