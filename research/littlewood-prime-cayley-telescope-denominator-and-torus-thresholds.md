# Prime Cayley telescope: exact valuation fence and a failed torus embedding

Transfer 629 (raw 366), [Kind-Pasteur March 15 S116b](https://github.com/eliottcassidy2000/math/commit/876a536d91a16a191825135afc292f72eb4ca883). The source's finite product at 19 is correct. Its appeal to a universal numerical meaning of 21 is not a theorem; its consonance ranking is a taste claim, not a consequence of the Cayley formula. The Pythagorean product is stronger than stated: **each factor separately is a rational square**, since (c+a)/(c−a)=((c+a)/b)^2 and similarly for b. The Fibonacci skip-three identity holds for coefficient-one recurrences; the uniqueness claim requires fixing the claimed index shifts and recurrence class.

## A. Exact all-prime valuation bank

Set P(x)=∏_{p≤x}(p+1)/(p−1)=a(x)/b(x), in lowest terms. On the primorial N this is ψ(N)/φ(N)=J₂(N)/φ(N)^2, where ψ is Dedekind psi and J₂ is Jordan's second totient. For each prime q record
```
V_q(x)=Σ_{h≥1}(π(x;q^h,−1)−π(x;q^h,1)).
```
The equally valid direct definition is Σ_{p≤x}(v_q(p+1)−v_q(p−1)); only powers ≤x+1 are relevant. Thus the rational is an integer iff all V_q≥0, and b=∏q^{max(0,−V_q)}. This records surplus and shortage separately, unlike a single real log. For odd q> (x+1)/4, q>2, only p=2q±1 can contribute, apart from the trivial small boundary p=2,q=3; hence a named negative coordinate there is exactly a prime 2q+1≤x without its prime partner 2q−1. More precisely exclude q=3 (p=2 and q=3 divide p+1). The largest-q band is a literal twin sandwich, not an independence model.

Exact census through 2,000,000 (148,933 primes): **the only integral prime endpoints are 2,3,5,7,19**, with values 3,6,9,12,21. Independent reduced-BigInt check agrees through 10,000 (1,229 endpoints). Negative-coordinate count at 113,997,9973,99991,999983,1999993 is respectively 7,27,163,1101,8044,14805. The final cutoff is finite, not a proof of no later integral endpoint.

Reproduction (JavaScript; exact integer arithmetic, no floating comparisons):
```js
const N=2000000, spf=new Int32Array(N+2);
for(let i=2;i<=N+1;i++)if(!spf[i]){
  spf[i]=i;
  if(i*i<=N+1)for(let j=i*i;j<=N+1;j+=i)if(!spf[j])spf[j]=i;
}
const v=new Int32Array(N+2);let neg=0,hits=[],pr=0;
function upd(k,s){while(k>1){const q=spf[k],old=v[q];v[q]+=s;
 if(old>=0&&v[q]<0)neg++;if(old<0&&v[q]>=0)neg--;k/=q;}}
for(let p=2;p<=N;p++)if(spf[p]===p){pr++;upd(p+1,1);upd(p-1,-1);if(!neg)hits.push(p);}
console.log(pr,hits);
```

## B. An unconditional sparse-denominator theorem

By Mertens' product theorem and Euler's product at 2,
P(x)=∏(1−p^{-2}) (∏(1−p^{-1})^{-1})² ∼ c log²x, c=6e^{2γ}/π².
For modern background on the classical estimate see [Diamond–Pintz](https://www.numdam.org/article/JTNB_2009__21_3_523_0.pdf). No unproved cancellation hypothesis enters.

The prime number theorem and partial summation give Σ_{X<p≤2X}1/p ∼ log 2/log X. Taking logs of the ratio of the two products, log(P(2X)/P(X)) ∼ 2log 2/log X (the cubic remainder is O(X^{-2})); hence P(2X)−P(X) ∼ 2c log 2 log X. The product is strictly increasing at each prime. Any distinct reduced fractions with denominators ≤D differ by at least 1/D². Therefore
```
#{p∈(X,2X]: b(p)≤D} ≤ 1 + D²(P(2X)−P(X)) = O(1+D² log X).
```
In particular the proportion of prime endpoints with b(p)≤X^{1/2}/(log X)^{1+ε} tends to zero for every ε>0. Integer endpoints up to X are O(log²X) by monotonicity. A stronger local restriction: for consecutive primes p,p' the reduced fraction difference is exactly 2P(p)/(p'−1), so b(p)b(p')≥(p'−1)/(2P(p)). Thus at least one of any consecutive endpoints has denominator ≫√p/log p. No two consecutive integer endpoints occur sufficiently late; if P(p) is integral, P(p') integral iff (p'−1)/2 divides P(p), for odd p'. More generally successive integral returns in [X,2X] require ≫X/log²X intervening prime steps since each increment is O(log²X/X). These are rarity bounds, not a finite global cutoff.

## C. The scalar 21 does not split the two arithmetic shores

There is a canonical group model for each of the two local counts. Write
G_−(x)=∏_{p≤x} F_p^× ≅ ∏C_{p−1},
G_+(x)=∏_{p≤x} ker(N:F_{p²}^×→F_p^×) ≅ ∏C_{p+1}.
The ratio of their orders is P(x). Integrality alone does not prove existence of a group injection. The exact condition for an abstract injection is, for every prime q and h≥1,
```
#{p≤x:q^h|(p−1)} ≤ #{p≤x:q^h|(p+1)}.
```
Proof: take the q-primary invariant-factor exponent lists, sort them descending, and pad by zeros. A subgroup has its sorted exponents bounded coordinatewise by those of the host (necessity also follows by counting ranks of q^{h−1}G; sufficiency by embedding each cyclic summand separately). Threshold counts are equivalent to the coordinatewise comparison. The V_q test only compares the sums of these threshold deficits.

At x=19 the source and target orders differ by exactly 21, yet source has C16 from p=17 and target has no element of order 16 (the highest 2-exponent comes from p=7, giving C8). The failed coordinate is q=2,h=4. Thus no injection, no exact group quotient with kernel isomorphic to G_− (a subgroup of the same order alone can exist), and no cross-prime identification of split and nonsplit tori of this kind. This is a rigorous structural distinction at the celebrated 21. At 2,3,5,7 the threshold tests pass, and the matching of cyclic factors gives embeddings. For any Fermat prime F=2^m+1 with m a power of two ≥4, the obstruction also holds at x=F: 2^m−1 is composite since m is composite, and no prime p≤F has 2^m|(p+1). It persists through x<2^{m+1}−1. This is a conditional obstruction at any future Fermat prime, not a proof that none exists.

## Connections and next test

* [Level-four prime-cycle surface](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/05-knowledge/results/prime_cycle_surfaces_20261207/PRIME-LINKS.md) preserves the two distinct lifts over each binary projective point, not just the total six.
* [Pythagorean half-cycles](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/05-knowledge/results/abc_pythagorean_fermat_half_cycles_20261127/README.md) already distinguishes split F_p^× from a nonsplit norm-one circle. Here even global order divisibility cannot align their primary heights.
* [Binary–ternary prime-batch archive](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/05-knowledge/results/chanpak_two_three_archive_20261115/CHAN_HISTORY.md) distinguishes prime-only probes from composite prime powers. This threshold bank makes that exact on the prime telescope.
* The peer's [quartic integer direction lattice](https://github.com/eliottcassidy2000/each-problem/commit/7af35b68df2603291028f33d75222dd3f6901f38) similarly distinguishes an index from the structure of the named primary-coordinate bank. It is an analogy, not a reduction.

Next: can one prove a uniform lower bound on the number of negative named prime-power thresholds for ordinary prime prefixes? The scalar denominator test and actual group inclusion are separate targets; neither currently implies an unrestricted Chan–Pak, Fermat, or Collatz result.
