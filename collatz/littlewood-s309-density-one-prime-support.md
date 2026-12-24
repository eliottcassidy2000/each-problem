# S309: bounded mixed Collatz descendants have unbounded prime support for density-one prime sources

[Archive S309 prime collision](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session309_changing_module_returns_20261113/PRIME_COLLISION.md) uses CRT and Dirichlet to construct infinitely many hostile prime starts whose entire finite signed odd tree avoids prime and 7p states. We strengthen infinitude to **relative natural density one** for every fixed depth and every fixed prime-factor budget, in every reduced starting progression. We also keep the exact joint finite-prime observation law; contacts of two affine forms are not presumed independent.

## 1. Statement

Fix L≥1, J≥1, a lower prime-factor cutoff B, and any reduced progression q≡r mod m for the prime source q. Consider the full mixed-sign odd-step trees from q and 7q, through depth L, with the **actual unrestricted** 2-adic valuation at every step. For relative density one of primes q in this progression, **every positive-depth endpoint in both trees has ≥J distinct prime divisors greater than B**.

In particular a bounded-depth target compiler that demands endpoints with bounded prime-factor support fails on a density-one subset of the prime lane, not just on some infinite exceptional starts. This statement does not concern unbounded depths, joint growth of L,J with q, ordinary single-sign convergence, or existence of a physically marked tournament realizing any endpoint.

## 2. Effective finite dyadic screen

For an odd 2-adic Haar variable x and fixed sign s, the exact valuation a=v2(3x+s) has distribution Pr(a=t)=2^(-t), t≥1. Conditional on a=t, the normalized output (3x+s)/2^t is again uniform on odd 2-adics: x is in a single odd cylinder of modulus 2^(t+1) and the map is an affine bijection onto the odd units with normalized Haar. Consequently along any fixed sign word each successive valuation has this distribution (indeed the valuations are independent on that fixed route). Multiplication by 7 preserves odd Haar, so the same holds from 7x.

Let P=2(2^(L+1)−2) count the nonempty signed words at the two roots. Union bound: the Haar probability that any edge in either full tree has valuation exceeding K0 is at most P2^(−K0). If we condition on the 2-part of q≡r mod m, this bound increases by at most 2^max(v2(m)−1,0), the reciprocal odd-Haar mass of that cylinder. Denote the resulting bound ε_K. No independence across different signed routes is required.

On the remaining good addresses, every total prefix valuation is ≤LK0. Thus precision max(v2(m),LK0+1) fixes all edge valuations in the whole tree, producing finitely many disjoint dyadic cylinders. The accepted and rejected finite screen is measurable at this precision (an over-cap edge is detected by the prefix numerator's divisibility by the next power). The classical prime number theorem for arithmetic progressions gives the same limiting relative proportions among primes as the conditional odd-Haar proportions at these fixed moduli. In particular the limiting mass of discarded prime addresses is ≤ε_K→0. This step uses *fixed* moduli, not a uniform prime distribution theorem with growing modulus.

## 3. Prime support on one fixed good cylinder

There are now P fixed affine expressions

    f_i(q)=(u_i q+b_i)/2^A_i,

where u_i=c·3^k, c∈{1,7}, k≥1, b_i odd nonzero (the first carry is odd and every later carry is even), as in S309. Combining the dyadic cylinder and original progression gives a single fixed reduced progression for q.

Choose a finite bank E of primes ℓ>B, ℓ not dividing 2,3,7, the progression modulus, or any b_i. For endpoint i its divisibility by ℓ is precisely

    q≡−b_i/u_i mod ℓ.

The designated residue is nonzero. By CRT and the prime number theorem for arithmetic progressions, the residues of q modulo the primes in a **fixed finite** bank converge to independent uniform nonzero residues. In particular for each fixed form i, its indicators of divisibility across ℓ∈E are independent Bernoulli in this limiting measure with probabilities 1/(ℓ−1). Define
    μ=Σ_(ℓ∈E)1/(ℓ−1).
Then X_i, the number of these prime factors of f_i(q), has limiting mean μ and variance ≤μ. For μ>J a Chebyshev bound yields

    limsup_{q prime} proportion(X_i<J) ≤ μ/(μ−J)^2.

Euler's divergence of Σ_p 1/p allows μ as large as desired, omitting any finite set of forbidden primes. Union bound over P forms yields total bad fraction at most P μ/(μ−J)^2. Although X_i counts only selected primes, X_i≥J implies the actual distinct-factor target.

For any ε>0 first take K0 large enough that ε_K<ε/2. There are finitely many good cylinders; choose such a bank in each with P μ/(μ−J)^2<ε/2 (one common bank also works since finitely many coefficients are involved). Then take q→∞ using PNT AP at the resulting fixed moduli. The limiting bad fraction is at most ε. Since ε is arbitrary, it is zero. This proves relative natural density one in the prescribed progression, including for both roots simultaneously.

This is an ordered two-limit argument: no effective rate in q, and no assumption that a growing product modulus is already in the uniform prime-counting range.

## 4. Exact joint local law: map equality versus marginal independence

On one fixed good cylinder, group the forms by exact rational root ρ_i=−b_i/u_i. Exclude in addition primes dividing any nonzero determinant u_i b_j−u_j b_i; this is another finite exclusion. For a fresh prime ℓ, distinct root groups occupy distinct nonzero residue classes, whereas equal root groups always occur together. If there are D distinct groups, choose ℓ>D+1 as well. The limiting joint observation at each ℓ is therefore categorical:

    Pr(division of a given root group) = 1/(ℓ−1),
    Pr(no root group divides) = 1−D/(ℓ−1).

These outcomes are independent across finite-bank primes, but *mutually exclusive across distinct root groups at the same prime*. In particular for two distinct root groups their aggregate count covariance over E is exactly −Σ_(ℓ∈E)(ℓ−1)^(-2); identical groups have identical counts. This is why the lower bound needs only a union bound; no unjustified independent-descendant approximation is made. The variance deficit and common-root alias are actual modular consequences of the marked affine intercepts, not their scalar slopes alone.

The original default "reserve two fresh primes per form" remains useful for explicit CRT worst-case progressions. It is not the typical behavior: allowing every admissible prime to act statistically, the fixed-depth support restriction is almost always violated.

## 5. Small exact joint-law example

Depth one from odd q with q≡1 mod4 has actual valuations a_+=2+... and a_−=1; after further dyadic refinement their root ratios still differ. For the four first-step numerators from q and 7q, the distinct roots are ±1/3 and ±1/21. Modulo 11 and 13 they are all distinct and nonzero. Thus the joint no-divisor probabilities are 1−4/10=3/5 and 1−4/12=2/3, product2/5. For a named one of the four groups, its two-prime count has mean 1/10+1/12=11/60; for two different groups covariance −1/100−1/144=−61/3600. This is about divisibility of actual odd outputs, since powers of two in denominators are units.

```python
from fractions import Fraction as F
from itertools import product
primes=[11,13]
roots=[(c,s) for c in (1,7) for s in (-1,1)]
banks=[]
for p in primes:
    residues=[(-s*pow(3*c,-1,p))%p for c,s in roots]
    assert len(set(residues))==4 and all(residues)
    banks.append(residues)
N=(11-1)*(13-1)
pairs=list(product(range(1,11),range(1,13)))
def obs(pair,i):
    return sum(r==R[i] for r,R in zip(pair,banks))
assert F(sum(all(obs(x,i)==0 for i in range(4)) for x in pairs),N)==F(2,5)
m=F(sum(obs(x,0) for x in pairs),N)
assert m==F(11,60)
assert F(sum(obs(x,0)*obs(x,1) for x in pairs),N)-m*m==-F(61,3600)
```

## Retrieval and proof direction

* S305 cap-three hard cylinder and cap-four compiler: exact valuation guard and complete signed branch tree, not a single greedy trajectory. This result rules out bounded-support intermediate states on almost all prime starts but says nothing against a genuinely composite-ready compiler.
* S306 finite-horizon state budget and S297 optimal physical queries: the bank of affine root groups is a marked observer, not an independent collection of scalar residue readouts.
* S307 automorphism order budget: the arithmetic many-prime composite endpoints and symmetric tournament carriers are distinct necessary dimensions. Large prime support can permit symmetry but does not force it.
* Shannon's recent bilinear one-apex residue law has a shared parity-pair latent state; here joint local covariance explicitly comes from affine root collision, despite exact independent CRT margins across different primes.
* Older prime-wheel and Gilbreath adjacency work: fixed finite prime sieves can prove prevalence of many distinct factors along known affine forms, not adjacency of genuine consecutive primes or uniform high-depth behavior.

Primary classical inputs are Euler's reciprocal-prime divergence and the prime number theorem for arithmetic progressions (natural density of each fixed reduced residue among the primes). No Dickson, simultaneous prime values, or uniform growing-modulus theorem is invoked. Chan–Pak, ordinary Collatz and Gilbreath all remain open.
