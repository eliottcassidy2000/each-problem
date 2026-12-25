# Transfer 406 — reduced-harmonic Farey gap moments and Rényi threshold
Historical final-index4117, Kind-pasteur S128c8 [THM-805](https://github.com/eliottcassidy2000/math/commit/5d82403d0bf6f73edd955fd2bfd7830f18531968) corrected by subsequent [THM-817](https://github.com/eliottcassidy2000/math/commit/cacc87070e8d20b0f82a0e0bc75ce85a5d18ff7f). The mod-6 harmonic equality conjecture was already resolved in the subsequent archive as primality of n−1. We do not count that rediscovery as new; we use its exact marked gap distribution to obtain all moments, the sharp smallest gap parity law, and entropy limits. Companion [true harmonic dual](https://github.com/eliottcassidy2000/each-problem/commit/364712b2c4a019c8547a15c3149eedabff166da0).

Let N≥3, n=N+1, and G_N={t: ||jt||≥1/n for 1≤j≤N−1}. In the Farey sequence of order N−1, neighboring denominators b,d obey b+d≥N and gcd(b,d)=1. The surviving interval between their bad arcs has length max(0,(n−b−d)/(nbd)). No non-neighbor arc can cross another center: distinct a/b,p/q have distance ≥1/(bq)>1/(nq). Positive intervals thus exactly correspond to b+d=N, gcd(b,N)=1. Every ordered such coprime pair is realized once by Farey neighbors (solve bc−ad=1 with numerators in standard range). Isolated points have zero measure. Hence the complete positive gap length list is
ell_b=1/(n b(N−b)), 1≤b<N, gcd(b,N)=1.
Its size is φ(N) and its mass μ_N=2/(nN) R_1(N), where R_j(N)=Σ_(gcd(b,N)=1) b^(−j). This confirms THM-817: μ_N*C(n,2)=R_1(N)=H_(N−1) iff N is prime. First missed mod-6 rung N=25,n=26; no new primality criterion claimed.

## New exact gap geometry
Lengths are paired b↔N−b and distinct among representatives b<N/2 (strictly increasing b(N−b)). Maximum is 1/[n(N−1)], occurring at b=1,N−1. Minimum comes from b=N/2 nearest unit:
- N odd: b=(N−1)/2 gives ell_min=4/[n(N²−1)].
- N≡0 mod4: b=N/2−1 gives 4/[n(N²−4)].
- N≡2 mod4, N≥6: b=N/2−2 gives 4/[n(N²−16)].
The congruences follow directly from gcd(N,N/2−h) dividing 2h. Thus the smaller component cutoff is determined by parity, not a fitted law. The largest length gap after b=1 is determined by the smallest integer >1 coprime to N, itself a prime. The named length deck determines the complete unit set by solving b(N−b) from each length, hence the prime divisor support (not an efficient factoring algorithm).
Kirchhoff interpretation: delete all nonunit-index bundles from the archived harmonic chain so resistance becomes R_1(N), and genuine dual tree count becomes product of units times R_1(N). The LRC identity then holds for EVERY N on this restricted network, not only primes. Its T(x,y)=∏_(b unit)(x−1+[b]_y) has unit-circle zeros at primitive q-th roots for q<N and gcd(q,N)=1, exactly because a unit b divisible by q exists iff q is a unit. The rectangle can order the retained rows arbitrarily; if adjacent lengths share gcd>1, interior segment merging in the physical Smith dual must be handled separately. The network statement remains exact for the abstract series chain.

## All moments
For integer a≥1, partial-fraction expansion
1/[x^a(N−x)^a] = Σ_{j=1}^a C(2a−j−1,a−1) N^(−(2a−j)) [x^(−j)+(N−x)^(−j)].
Proof by matching Laurent expansions at both poles (remaining rational difference has no poles and vanishes at infinity). Thus sum_b ell_b^a = (2/n^a) Σ_{j=1}^a C(2a−j−1,a−1) R_j(N)/N^(2a−j).
For a=2 this is 2R_2/(n²N²)+4R_1/(n²N³). Möbius inversion gives R_j(N)=Σ_(d|N) μ(d)d^(−j)H_(N/d−1)^(j). For a≥2,
(nN)^a Σ ell_b^a = 2ζ(a)∏_(p|N)(1−p^(−a)) + O_a(log N/N).
Indeed the leading j=a term R_a differs from its infinite Euler-filtered sum by O(N^(1−a)); the lower R_j are bounded for j≥2 and R_1≤H_(N−1). Hence at prime N→∞ the scaled second moment tends to π²/3; at N=p^e→∞ for fixed prime p it tends to (π²/3)(1−1/p²). This is an exact square-sum connection to π and prime power slots, not a numerological implication.

## New entropy threshold, prime ladder
Normalize the positive interval lengths by their total μ_N. At prime N, probabilities p_b=N/(2H b(N−b)) with H=H_(N−1). The Rényi entropy E_a=log Σ p_b^a/(1−a) for a>0,a≠1 has sharp threshold a=1:
- a>1: E_a=(a/(a−1))log log N+log2−log ζ(a)/(a−1)+o(1).
- 0<a<1: E_a=log N−(a/(1−a))log(2log N)+log B(1−a,1−a)/(1−a)+o(1), by the Riemann sum for (x(1−x))^(−a) with integrable singularities.
- a=1: E_1=(1/2)log N+log log N+log2−γ/2+o(1).
For a>1 the same endpoint domination argument as for integer moments applies by splitting b≤N/2; after multiplying by H^a, the terms converge dominated by b^(−a), twice. For a<1 the central positions contribute the beta integral; the endpoint integrable bounds justify the Riemann limit. For Shannon, use p_b=(1/b+1/(N−b))/(2H):
E_1=log(2H)+[Σ_(b<N)(log b)/b+Σ_(b<N)log(1−b/N)/b]/H.
The first sum=(log N)^2/2+O(1) by integral comparison and tail derivative; the second remains bounded (indeed tends to −ζ(2)). With H=log N+γ+o(1) this gives the stated constant. This contrasts with the interval tournament's spectral half-order threshold: same endpoint concentration mechanism, different exponents and observable.

## Exact examples (second-moment scaled)
N=13: k=12 deep well, φ(N)=12, R_1=86021/27720, μ=6617/194040. N=25: n=26 mod6 shadow fails because omitted b=5,10,15,20; R_1=H24−H4/5. N=27: N=3³, omitted mass H8/3. N=p²qr with distinct p,q,r: omitted harmonic inclusion-exclusion is H_(N/p−1)/p + H_(N/q−1)/q + H_(N/r−1)/r − H_(N/pq−1)/(pq) − H_(N/pr−1)/(pr) − H_(N/qr−1)/(qr) + H_(N/pqr−1)/(pqr); exponent multiplicity is retained in N/d but squarefree divisors index the inclusion-exclusion. This is a literal divisor-board weighted sum.

## Controls and scope
The gap list, extrema, moment formula and entropy are analytical consequences, not inferred from numerical fitting. The follow-up source corrects the naive mod-6 law; our new results concern lengths, filtered dual and moments. The [marked cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61), [spectral Renyi threshold](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) and peer [pronic fiber moment threshold](https://github.com/eliottcassidy2000/each-problem/commit/6a2c646aaf8d221ec44d36a7986381f4cddf092f) are separate exact carriers. No unrestricted LRC, prime distribution, or π digit statement follows.

## Independent exact controls
Enumerated all Farey neighbors for N=3..100, checked all positive interval denominator lists against the full unit set, checked minimum index, and compared the first five power sums to the partial-fraction formula using reduced BigInt rationals: 686 exact tests, no failures. Replay:
```js
function gcd(a,b){return b?gcd(b,a%b):a<0n?-a:a}function f(a,b=1n){let g=gcd(a,b);return [a/g,b/g]}function add([a,b],[c,d]){return f(a*d+b*c,b*d)}function C(n,k){let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a}
let checks=0;for(let N=3;N<=100;N++){let n=N+1,A=Array.from({length:N-1},(_,i)=>i+1).filter(b=>gcd(BigInt(b),BigInt(N))===1n),actual=[],farey=[];for(let q=1;q<=N-1;q++)for(let p=0;p<=q;p++)if(gcd(BigInt(p),BigInt(q))===1n)farey.push([p,q]);farey.sort(([a,b],[c,d])=>a*d-c*b);for(let i=1;i<farey.length;i++){let b=farey[i-1][1],d=farey[i][1];if(b+d<n)actual.push(b)}if(actual.length!==A.length||actual.slice().sort((a,b)=>a-b).join()!==A.join())throw Error("bad Farey");checks++;let x=N%2?(N-1)/2:N%4===0?N/2-1:N/2-2;if(!A.includes(x)||A.some(b=>b*(N-b)>x*(N-x)))throw Error("bad min");checks++;for(let k=1;k<=5;k++){let l=[0n,1n],r=[0n,1n];for(let b of A){l=add(l,f(1n,BigInt(n*b*(N-b))**BigInt(k)));for(let j=1;j<=k;j++)r=add(r,f(2n*C(2*k-j-1,k-1),BigInt(n)**BigInt(k)*BigInt(N)**BigInt(2*k-j)*BigInt(b)**BigInt(j)))}if(l.join()!=r.join())throw Error("moment");checks++}}console.log(checks)
```
