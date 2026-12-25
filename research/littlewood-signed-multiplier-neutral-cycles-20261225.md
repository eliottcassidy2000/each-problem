# Littlewood transfer 470 — actual neutral edges in the signed multiplicative tournament cube

Source: [Opus March 12 S63](https://github.com/eliottcassidy2000/math/commit/c75dfea819b4e4501d82fae241af0baf508f29c0), especially THM-139, QR/NQR orbit pairing, and the order-13/17 counts. The source mixes the undirected QR graph at p=1 mod 4 with a tournament. We retain the literal signed orientation cube and prove its full one-multiplier displacement law and the induced cycles of neutral chord edges. This is a symmetry statement, not an assertion that H has no accidental ties.

## Signed multiplication as an exact negacyclic clock

Let p=2m+1 be prime, choose a primitive root g, and let G be the generator multiplying all vertex labels by g. A circulant tournament is a choice of one element from every pair ±a. Write the choices as signs w_i on exponent positions i mod 2m, so w_(i+m)=-w_i. Then G is rotation of the extended word by one site, or signed cyclic rotation on m independent bits. G^m is complement, and the full cyclic action has order 2m. Every G^k preserves H by graph relabeling, not by assuming any special anti-automorphism of a non-tournament QR set.

Let r=gcd(m,k), L=m/r, eta=k/r mod 2 (k=0 permitted, r=m). In the induced coordinate permutation on the m independent signs, there are r cycles, each length L. The product of the wraparound signs along one cycle is (-1)^eta, since exactly k/r half-turns accumulate. A displacement mask recording whether w_i differs from (G^kw)_i has parity eta on each cycle, and each such mask has exactly 2^r preimages. Hence the **whole count by Hamming displacement** is
```
sum_w z^dist(w,G^k w) = [(1+z)^L+(-1)^eta(1-z)^L]^r.
```
Each factor expands into twice the even or odd binomial coefficients. This is exactly the same parity-fiber mechanism as the physical [named difference histogram](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a), but the positions here are chord classes and the permutation is multiplicative.

## Orbit/stabilizer law, and why 17 was uniform

A stabilizer subgroup of size d can occur only for odd d dividing m, since an even subgroup contains G^m (complement), which fixes no word. The d-subgroup for odd d fixes precisely 2^(m/d) words, by the previous equation at k=2m/d. Inclusion-exclusion on odd divisors gives exact stabilizer counts:
```
W_d = sum_{e|m/d, e odd} mu(e) 2^(m/(de)),
number of orbits of size 2m/d = d W_d/(2m).
```
All orbits have full size precisely when m is a power of two; if m has an odd prime divisor, its fixed set is nonempty. For p=13 the full orbit sizes are one orbit of size 4 and five of size 12. For p=17 there are sixteen of size 16, and for p=19 there are one of size 2, one of size 6, and twenty-eight of size 18. This is the group-theoretic explanation, not the archive's invalid assertion that nonidentity QR multipliers fix no chord class (multiplication by -1 fixes every *unsigned* chord class).

The squares form the index-two subgroup <G²>. Every odd stabilizer is contained in it; therefore **every full orbit splits into exactly two square-subgroup orbits of equal size**, interchanged by every nonsquare multiplier. If m is odd the nonsquare -1 gives the pairing by complement; if m is even complement is within each square orbit. This proves the orbit statement uniformly without claiming every equal-H level is a single full orbit.

## The exact neutral-edge cycles

A native cube edge joins w to a one-bit flip. We now classify the edges which join two members of the same full multiplier orbit (group-forced H-neutral edges).

The displacement polynomial shows that distance one is possible if and only if r=1 and eta=1, equivalently gcd(k,2m)=1. For each such k it occurs on exactly 2m signs. Regard the whole extended word along the cyclic progression 0,k,2k,...,(2m-1)k. A single disagreement on the independent half means precisely two sign changes in that extended sequence, antipodal to one another. Thus the words are exactly blocks of m consecutive plus signs, followed by m minus signs, in the progression order. They form one full G orbit of size 2m.

On this orbit dist(w,G^(hk)w)=min(h,2m-h) for 0<=h<2m: shifting a semicircle block by h crosses h sites of the half-word before the antipode. In particular the only two same-orbit cube neighbors at each vertex correspond to k and -k. Consequently different unordered pairs {k,-k} of units give disjoint orbits, each an *induced* 2m-cycle. For m>=2 the total is exactly phi(2m)/2 such orbits, m phi(2m) cube vertices, and m phi(2m) undirected native cube edges. All other full orbits are independent inside the native cube. At m=1 there is just a single edge.

Examples:
- p=13: two induced 12-cycles, 24 of 64 words.
- p=17: four induced 16-cycles, 64 of 256 words.
- p=19: three induced 18-cycles, 54 of 512 words.
- p=23: five induced 22-cycles, 110 of 2048 words.

These exact plateaus hold for *every* isomorphism invariant, independent of actual Hamilton arithmetic. A strict one-flip maximum cannot occur on one of these cycles; accidental equal-value edges between different orbits are not classified. In particular this is a local-neutrality theorem, not the classification of all maxima in the [order-19 ascent graph](https://github.com/eliottcassidy2000/each-problem/commit/d941c4c1ec45da9376f65c6736ab826c899633e7).

## Exhaustive replay

The following independently checks all displacement coefficients and induced-loop counts m=2,...,12 (180,224 literal word–multiplier cases).
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function mul(w,k,m){for(let j=0;j<k;j++)w=((w<<1)&((1<<m)-1))| (1-((w>>(m-1))&1));return w}
function run(m){const N=2*m,W=1<<m,orb=new Map,disps=[];let cases=0;for(let k=0;k<N;k++){let g=gcd(m,k),L=m/g,e=(k/g)%2;
 let P=Array(L+1).fill(0);let c=1;for(let j=0;j<=L;j++){if(j%2===e)P[j]=2*c;c=c*(L-j)/(j+1)}
 let expected=[1];for(let i=0;i<g;i++){let out=Array(expected.length+L).fill(0);for(let a=0;a<expected.length;a++)for(let b=0;b<=L;b++)out[a+b]+=expected[a]*P[b];expected=out}
 let actual=Array(m+1).fill(0);for(let w=0;w<W;w++)actual[pc(w^mul(w,k,m))]++;if(actual.some((x,i)=>x!==expected[i]))throw Error("hist");cases+=W;
 }
 let loops=0,loopVerts=0,sizes={};for(let w=0;w<W;w++){let O=new Set;for(let k=0;k<N;k++)O.add(mul(w,k,m));let r=Math.min(...O);if(w!==r)continue;let d=0;for(let j=0;j<m;j++)if(O.has(w^(1<<j)))d++;sizes[O.size]=(sizes[O.size]||0)+1; if(d){if(d!==2||O.size!==N)throw Error("loop");loops++;loopVerts+=O.size;}}
 let phi=0;for(let k=1;k<N;k++)if(gcd(N,k)===1)phi++;if(loops!==phi/2||loopVerts!==m*phi)throw Error("count");return {m,cases,loops,loopVerts,sizes};}
console.log(Array.from({length:11},(_,i)=>run(i+2)));
```

Three archive lenses and search receipt:
- [Fermat antiperiodic necklaces](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/research/littlewood-crypto152-fermat-antiperiodic-necklace-clock.md): antiperiodicity is a real quotient, here on the exponent clock rather than additive Fermat residues.
- [Fixed-prime norm-one circle switch orbits](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/research/gauss-circle-fixed-prime-antiperiodic-switch-orbits.md): signed orbit stabilizers do not price actual native edge adjacency; the one-disagreement restriction above supplies the extra read.
- [Prime tournament diamond-necklace dyadic period law](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/research/cauchy-prime-tournament-diamond-necklaces-dyadic-period-law.md): the odd-divisor count works at every prime, not only the 3 mod 4 cases.
Search across each-problem, math, abstract-structures, numerology and translations used antiperiodic necklaces, signed cyclic rotation Hamming, chord-cube orbit loops and negacyclic. The direct matches concern orbit counting rather than induced neutral cycles. Next ask whether two different orbits can share an H-neutral edge for structural reasons besides the cyclic action (and whether those ties contribute new local minima).
