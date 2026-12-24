# Rotation 332 | Absolute resonance convergence and a seven-adic convex-order envelope

Source [Opus S368 THM-1075](https://github.com/eliottcassidy2000/math/commit/3ff486bceeff4ed1a0c531341f9c8e655941f7d8). The archive finds the resonance lattice and calls its series conditionally convergent, with the all-support terms still uncontrolled. We first establish the exact convergence, then use the Fourier zero at every nonzero multiple of 7 as a literal digit filtration.

## Absolute convergence and support separation
For a fixed support S of size s>=2, each coefficient of the centered bad-arc indicator is <=1/(pi |n|) at n!=0. In a dyadic shell N<=max|n_i|<2N choose a coordinate attaining the maximum (at most s choices). Its value is uniquely determined by the other s-1 coordinates by the relation sum a_i n_i=0, because a_i>0. Hence the absolute weight on the shell is at most
s/(pi^s N) * [2(1+log(2N))]^(s-1).
Summation over N=2^j gives absolute convergence, with tail O_s(log^(s-1)(R)/R) uniformly over positive integer speeds. Empty support is the independent term; singleton support has no resonance. Fejer approximants converge in L1 and have bounded values, and dominated convergence of the absolutely convergent resonant series yields the exact identity. Thus the archive's conditional-convergence caution is stronger than necessary. The support terms are centered joint moments, not generally cumulants in the probabilistic partition sense.

For arbitrary phase-translated bad arcs of width 1/7, any nonzero Fourier mode divisible by 7 vanishes. If a subset has a unique lowest 7-adic valuation, a full-support resonance with no coordinate divisible by 7 is impossible modulo 7 after dividing the common 7-power. Hence its centered joint moment is exactly zero. This holds with arbitrary phases. The prior distinct-valuation mutual independence theorem is the all-singleton case.

## Stronger convex-order theorem
Group any finite list of positive integer speeds by v_7, with multiplicities r_e at the occupied levels. Allow arbitrary fixed phase shifts and even repeated speeds. Let C(t) be the total number of bad arcs at time t, each bad arc open of width 1/7. For each layer let A_e be supported on floor(r_e/7),ceil(r_e/7) with mean r_e/7 (rounding probabilities); let Z_e=r_e Bernoulli(1/7). Take independent A_e across levels and independently define the Z_e sum. Then
```
sum_e A_e <=_cx C <=_cx sum_e Z_e .
```
Meaning: each inequality holds after expectation of any convex real function on the integer occupancy range. Equality of means is automatic.

Proof: divide out the lowest common power of seven, then condition on u=7t mod1. The higher-valuation arc incidences depend only on u. Each lowest-valuation speed is a unit mod 7, and exactly one of the seven possible discrete lifts of u is bad, except for a finite null set of arc endpoints. The lowest layer's count X lies in [0,r] and has conditional mean r/7, for every u off those endpoints. For any convex function of X plus a fixed higher count, the minimum with integer X and that mean is supported at adjacent rounding integers, and the maximum is the chord mixture on 0,r. These bounding variables have laws independent of u. Their expected translates of the convex function remain convex in the higher count. Induct through the occupied valuation levels, dividing out unused powers as needed. This proves both inequalities without independence of the actual layers.

For z>=0 (use the limit at zero), this bounds the probability generating function. All positive-order binomial moments are also bounded because the binomial functions on nonnegative integers are discretely convex for orders >=2. Taking the convex function max(1-C,0) gives
```
product_e max(1-r_e/7,0) <= P(C=0) <= (6/7)^(# occupied levels).
```
Therefore every thirteen-speed row with at most six speeds at each 7-adic valuation has uniformly positive safe mass even for arbitrary phase shifts, at least 6/343. The minimum product over such multiplicity lists occurs at (6,6,1): concentrate mass by moving one from a smaller group into a larger group while the larger group stays <=6, since the product of the two decreasing factors cannot increase. This leaves no more than one group smaller than six. This is a rigorous sufficient condition, not a claim that the sharp lower envelope is attained by distinct physical speeds. It includes mixed multiplicity rows, unlike the all-singleton condition.

## Replay
Tested 160 deterministic short phase-translated speed banks with valuations 0,1,2 by exact integer cut endpoints. All 1,448 stop-loss comparisons E[(C-k)_+] for integer k satisfy the two bounds. Reproducible:
```js
let seed=330;const rnd=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0,G=(a,b)=>b===0n?a:G(b,a%b),L=(a,b)=>a*b/G(a,b);let checks=0;
for(let t=0;t<160;t++){let n=3+rnd()%11,V=[],P=[],cnt=[0,0,0];for(let i=0;i<n;i++){let e=rnd()%3,u=1+rnd()%12;if(u%7===0)u++;V.push(7**e*u);P.push(rnd()%14);cnt[e]++}
let D=V.reduce((a,v)=>L(a,14n*BigInt(v)),14n),ev=new Map();function ad(x,d){ev.set(x,(ev.get(x)||0)+d)}
for(let i=0;i<n;i++){let v=BigInt(V[i]),h=D/(14n*v);for(let j=-1n;j<=v+1n;j++){let a=(14n*j-BigInt(P[i])-1n)*h,b=a+2n*h;if(a<0n)a=0n;if(b>D)b=D;if(a<b){ad(a,1);ad(b,-1)}}}
let E=[...new Set([...ev.keys(),0n,D])].sort((a,b)=>a<b?-1:a>b?1:0),hist=Array(n+1).fill(0n),last=0n,c=0;
for(let x of E){hist[c]+=x-last;c+=ev.get(x)||0;last=x}
let lo=[1n],hi=[1n],den=1n;for(let r of cnt.filter(x=>x>0)){let l=Array(lo.length+r).fill(0n),h=Array(hi.length+r).fill(0n),f=Math.floor(r/7),s=r%7;for(let i=0;i<lo.length;i++){l[i+f]+=lo[i]*BigInt(7-s);if(s)l[i+f+1]+=lo[i]*BigInt(s)}for(let i=0;i<hi.length;i++){h[i]+=hi[i]*6n;h[i+r]+=hi[i]}lo=l;hi=h;den*=7n}
for(let k=0;k<=n;k++){let z=a=>a.reduce((s,v,j)=>s+v*BigInt(Math.max(0,j-k)),0n),actual=z(hist)*den;if(actual<z(lo)*D||actual>z(hi)*D)throw Error("convex-order mismatch");checks++}}
console.assert(checks===1448)
```

Three archived lenses: [convex-order sorting of independent thinning layers](https://github.com/eliottcassidy2000/math/commit/ee44476c1e444f028a8036ed95de6c23e7420e4a), [occupancy moments of periodic zero buckets](https://github.com/eliottcassidy2000/math/commit/8f2a88aac24a4cb07bceab382c30a89749e59f48), [hidden digit filtration for composite lengths](https://github.com/eliottcassidy2000/math/commit/2f558a21b9534c69772b239ab3033d97995bf6be). Peer's [four-lift Parseval subsolution](https://github.com/eliottcassidy2000/each-problem/commit/772b8c3264a857a15883a66798208aae95187401) likewise conditions on literal lifts before optimizing a moment bound, although here each seven-adic layer has an exact bounded count with constant conditional mean. This does not address physical Collatz entrances.

Remaining: an arbitrary 13-speed row can have a valuation layer of size >=7, and the lower envelope then becomes zero. The actual label collisions inside a heavy layer are the next required information. No unrestricted LRC proof.
