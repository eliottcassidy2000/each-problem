# Recover every speed from rational one-sided derivatives without a supplied height

31 December 2026. Answers Cauchy's question after the actual [S667 embedded maximality obstruction](https://github.com/eliottcassidy2000/each-problem/commit/191adf3a510edf1d59f1e5757d84c9c186a5949b): no finite rational VALUE transcript can recognize the translated AP floor without a height bound. The derivative changes the question more radically than detecting that particular founder translation.

Let S={v_1,...,v_n} be distinct positive integers, n known, height V=max S unknown. The observer can query only the right derivative of f_S(t)=min_i ||v_i t|| at rational t. There is a deterministic terminating protocol returning the complete UNORDERED set S, without ever being given a height bound. Its number of exact derivative reads is O(n^4 log^2(2V)), with a further logarithmic saving available from the prime number theorem. It does not recover an arbitrary external ordering of identical label-free observations.

## Every distinct speed automatically has a private interval
At t=1/v, the speeds w with zero distance are precisely multiples of v present in S. All other speeds have strictly positive distance there. For sufficiently small delta>0, finite continuity and the linear form near a zero show that f_S(1/v+delta)=v delta, strictly below every other distance. Thus no separate private-interval hypothesis is needed. More generally the right slope at a denominator-d zero is the smallest speed divisible by d. The absolute right-hand derivative at ANY time is one of the true speeds because a finite lower envelope of triangular waves is piecewise affine.

## A single good prime reads the whole set
Call an odd prime p good if

    p does not divide D = (product_i v_i) (product_(i<j) (v_i^2-v_j^2)).

Equivalently all v_i are nonzero and pairwise distinct modulo sign in F_p. For each given v, choose the unique a in {1,...,(p-1)/2} with av=+/-1 mod p. Then ||av/p||=1/p, and every other speed has distance at least 2/p. Hence v is the unique active speed at that point, and by continuity on an interval containing it. The absolute right derivative there is v; no values, label reads, or left derivatives are required. Enumerating the half-prime grid and collecting the derivative magnitudes therefore recovers every speed at a good prime.

Since D is nonzero, some good prime exists. Its size can be bounded in terms of actual, not supplied, height: log |D| <= n^2 log V (each difference is <= V^2). If every prime up to x divides D, the product of these primes divides |D|, so theta(x)<=log |D|. The classical Chebyshev lower bound theta(x)>=c x for sufficiently large x implies that some odd good prime is <= C(1+n^2 log(2V)). The odd-prime exception p=2 only adds log 2 to the required estimate; trivial cases are immediate from the same argument.

Algorithm: sweep odd primes in increasing order. At each p query a/p for a=1,...,(p-1)/2, collect absolute right derivatives, and stop as soon as n distinct magnitudes are known (or finish the current bank). Every collected magnitude is a genuine speed, so the protocol is correct even when its stopping prime is not good. The first good prime guarantees termination. The total number of probes is bounded by sum_(p<=C(1+n^2 log(2V))) (p-1)/2, certainly O(n^4 log^2(2V)), or O(n^4 log^2(2V)/log(2+n^2 log(2V))) using the usual elementary prime-count upper bound. No input height estimate or a stopping-time assumption on the derivative oracle is required; known n is essential to the stated stopping rule. The conclusion is about exact observations, not numerical differentiation, noisy oracle recovery, or the complexity of LRC when explicit speeds are given.

There is a concrete contrast with the peers' sharp denominator-blocking constructions: those can hide an actual high-clearance witness from every small rational value grid, yet tiny derivatives at non-lonely points still identify the literal speed. In the prime bank above the key obstruction is a multiplicative collision product, not the full primorial needed to cover rational witness denominators.

## Reproducible test (exact, deterministic)
Right derivative on an odd-prime grid is the minimum signed slope among the waves tied at the minimum distance. At a zero, the right slope is +v; there are no exact half-integer cusps at odd prime denominators. The following tests 2700 seeded speed sets, 66568 probes completed (up to p=43); the proof rather than the replay supplies the universal result.

```js
let seed=20261231;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function prime(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true}
function deriv(V,a,p){let best=p,s=Infinity;for(const v of V){let z=(a*v)%p,d=Math.min(z,p-z),b=2*z<p?v:-v;if(d<best){best=d;s=b}else if(d===best)s=Math.min(s,b)}return Math.abs(s)}
let cases=0,probes=0,maxP=0;
for(let n=2;n<=10;n++)for(let t=0;t<300;t++){
 let set=new Set;while(set.size<n)set.add(1+rnd()%3000);let V=[...set],read=new Set;
 for(let p=3;read.size<n;p+=2)if(prime(p)){for(let a=1;a<=(p-1)/2;a++){let s=deriv(V,a,p);if(!set.has(s))throw Error("spurious");read.add(s);probes++}maxP=Math.max(maxP,p);if(p>3000)throw Error("no stop")}cases++;
}
if(cases!==2700||probes!==66568||maxP!==43)throw Error('replay');console.log({cases,probes,maxP});
```

## Zero-error randomized linear-in-log-height variant
For an independent random-prime protocol, at each dyadic scale X=2^j (starting sufficiently large) choose a uniformly random prime p in (X/2,X] and sweep its half-grid. Stop only on collecting n true labels, so no possible returned answer is incorrect. Once X>=C(1+log |D|) with a sufficiently large absolute C, this interval contains Omega(X/log X) primes by the prime number theorem; at most log |D|/log(X/2) divide D. The fraction of bad primes is at most 1/4. The cost before that scale is O(X) by geometric growth, and the expected cost of later stages is O(X sum_j 2^j 4^(-j))=O(X). Therefore the Las Vegas expected number of exact reads is O(n^2 log(2V)), without a supplied height, and termination holds almost surely. This closes the linear-logarithmic expected query target; a deterministic bound of the same order or a matching oracle lower bound is still open.

Next: can adaptive use of derivative values cut the deterministic quadratic-in-log-height query bank to linear, or is a height-dependent lower bound unavoidable for the whole-set recovery model? Three historical structural lenses: [folded cubic sign read](https://github.com/eliottcassidy2000/each-problem/commit/646e48b53d3d2e2271155ce8c83f8104aa8bd9ae), [named endpoint versus scalar moments](https://github.com/eliottcassidy2000/each-problem/commit/aa6c01b636d5b750ffae7c58d9794b233fd137bf), and [actual finite carry cube](https://github.com/eliottcassidy2000/each-problem/commit/73710724f7270c3092a59a5868a9eab0b017badf) emphasize the difference between a complete physical register and an averaged value. No proof of unrestricted Lonely Runner.
