# From positive slices to a uniform floor by finite ancestor lattices

Rotation index 3590, [klein S240 / THM-691](https://github.com/eliottcassidy2000/math/commit/eeebe2f98e6765ff3221fd698812a7250b78ae6e). Credit its reduction to top-block core families and packed-offset sliver. The [S236 proof](https://github.com/eliottcassidy2000/each-problem/commit/7cb3ce5d13b6ce9d65c6297162f9acda927e9bfe) closes every spread top-block too, via the seven-grid singleton midpoint, not by continuity of a finite census. The new extension goes further: an actual positive floor and strict margin **uniform over arbitrarily high co-offsets**, and an effective finite relation-tree construction.

This is consistent with and credits the spectral compactness literature: [Vikram Giri and Noah Kravitz, The structure of Lonely Runner spectra](https://arxiv.org/abs/2304.01462), [published paper](https://doi.org/10.1017/S0305004125101497), notably their Theorem 1.4 / Lemma 6.1 on one-sided accumulation and higher-dimensional containing subtori. The well-ordering conclusion for maximum loneliness is known there, with distance rather than clearance as their main convention. Below is a Haar-measure version using S237's character receiver, a direct finite ancestor-tree algorithm and application to our specific bounded-core two-scale setting. No priority on the established spectrum theorem is claimed.

## 1. The packing lemma: positive margin pays a speed-independent mass

Let H be any closed subgroup of T^N, λ_H its normalized Haar measure. For x in H with each coordinate distance to zero ≥δ+ρ, ρ>0, partition T^N into m^N half-open cubes of side 1/m with m=ceil(1/ρ). Some cube has H-measure at least m^(−N). Translate its intersection with H by minus one of its own points. All coordinate differences then have magnitude <1/m≤ρ, so the translated set lies in the open supnorm ρ-ball at zero, and translating that ball by x yields points with all clearances strictly >δ. Translation invariance therefore gives

    λ_H({y: min_i ||y_i||>δ}) ≥ ceil(1/ρ)^(−N).

No dependence on speeds, dimension of H, winding complexity or lattice index. This is the direct pigeonhole resource bound for an actual phase neighborhood. It also applies to affine cosets after translating the basepoint and using Haar on the underlying subgroup.

## 2. The uniform positivity and margin theorem

Let C be ANY nonempty class of connected subtori H⊆T^N (e.g. images of integer matrices with arbitrarily large entries), and let f:T^N→R be continuous. If every H in C has max_H f>δ, then there exist ε>0 and b>0, depending on C,f,δ but not H, such that

    λ_H({f>δ+ε}) ≥ b for every H in C.

Proof: for integer matrices A_n describing a sequence of H_n, each character integral of Haar(H_n) is exactly 1[A_n^T h=0]. For general connected subtori use their integer annihilator in the same formula. By diagonal extraction all these countably many zero tests stabilize on a subsequence. The eventual-zero set Λ is a saturated lattice. Fourier density then yields weak convergence to Haar(K), K=Λ^⊥. Crucially, Λ is finitely generated; choose one finite basis and go sufficiently far along the subsequence that all its vectors annihilate H_n. Therefore

    EVERY sufficiently late H_n lies inside K,

not merely close to K. Pick any such actual H_j. Its strict point x lies in K and f(x)>δ. By continuity an open relative neighborhood of x in K has positive Haar measure, with f>δ+η for some η>0. The portmanteau inequality for this open set ensures that the mass of f>δ+η stays bounded below along the subsequence. If the uniform assertion failed, choose H_n with λ_Hn(f>δ+1/n)<1/n. For large n, η>1/n, contradicting that lower bound. This proves the simultaneous uniform gap and mass. It needs strict positivity on the entire input class, not merely on sampled classes.

For f=min_i||x_i|| we can alternatively obtain the mass from part 1 once the uniform gap is established. For any continuous f, maxima themselves converge to max_K f along the stabilized subsequence: containment gives the upper bound, and a relative-open neighborhood near a maximizer gives the lower bound via weak convergence. Hence no class of such maxima admits a strictly decreasing infinite sequence; in particular every nonempty subset has a least element. This is the clearance-side one-sided spectrum property credited above. This does NOT imply that arbitrary safe-volume spectra are well-ordered or that their infima are attained.

## 3. Application: all bounded-core two-scale families have one common positive floor

Let P⊆[1,13], E={0=e_1<…<e_k} integers with |P|+k=13, k≥1. Associate the marked integer subtorus

    H(P,E)= { (pα)_(p∈P), (β−e_i α)_(i=1..k) : (α,β)∈T² } ⊆ T^13.

Its Haar probability of the strict good band equals μ∞(P,E) from THM-687; all individual marginals are uniform, so closed and open bands have equal measure. S236 proves strict feasibility for EVERY P,E: non-tail cases use a missing q between k+1 and13 (or explicit 13-complement core bank for k≤6); the upper tail's full seven-grid uses two singleton owners made adjacent by a unit multiplier, followed by an actual perturbation and gap midpoint. The empty core is immediate.

Apply theorem 2 to this exact class, f=min clearance, δ=1/14. There is a common ε>0 and common b>0 such that for EVERY allowed E, regardless of diameter,

    μ∞(P,E; band radius 1/14+ε) ≥ b.

In particular inf μ∞(P,E;1/14)>0 over all bounded-core classes. The old spread branch is not just pointwise positive; it has a uniform positive floor, even allowing arbitrary multiscale sequences of co-offsets. No numerical value for the universal constants is claimed yet. For the non-tail fixed-phase class we already have an explicit uniform witness margin ≥1/13, giving a crude universal floor 182^(−13) by part 1 at radius1/14. The existence theorem handles the five spread upper-tail classes where the previous midpoint margin could shrink with diameter.

## 4. A finite exact ancestor tree that computes certified constants

Here is an effective algorithm for the fixed rational band δ, all connected subtori of T^N with each coordinate character nontrivial (proper subtori). In particular it applies to the bounded-core class above. This is not a claim that the huge tree has been executed.

Start with Λ=0, K=T^N. Each node stores a saturated lattice Λ (integer basis) and K=Λ^⊥. By Smith normal form compute an integer parametrization of K. Split a fundamental cube by rational band-crossing hyperplanes of the coordinates. Finite rational polytope feasibility decides whether K has a strict point. If none, record K as a **bad ancestor**; every subtorus inside it also fails. If a coordinate is identically zero, it is immediately bad.

For a good K, pick a rational strict point x and choose a rational δ_K between δ and its minimum clearance. Set ρ_K=min clearance(x)−δ_K>0, B_K=ceil(1/ρ_K)^(−N) as a lower bound for its enlarged-band mass. Choose an integer m sufficiently large that 2N(log m+1/2)/m<B_K/2, e.g. a square m with sqrt(m)>6N/B_K. Use the [S237 finite relation transfer](https://github.com/eliottcassidy2000/each-problem/commit/813e46926d8152773650bd3452b1506e28e1b570) with the chosen enlarged band. If a proper subtorus H⊆K has exactly the same Fourier zero test as K on integer h with |h_i|≤m−1, its enlarged-band mass is at least B_K/2, certified.

Otherwise one of finitely many h outside Λ is an actual new relation of H; recurse on Λ'=sat(Λ+Z h). Every such branch increases rank by at least one because Λ is saturated and h∉Λ, so tree depth at most N. All nodes are finite branching; every H either descends to a recorded bad ancestor or terminates at a certified good stop. In particular:

* The strict-failure family (max clearance ≤δ) among all proper connected subtori is exactly the union of the containment classes of a FINITE set of rational bad ancestors.
* For all strictly feasible subtori, every actual good stop has a positive margin and mass certificate. Taking the minimum δ_K−δ and B_K/2 over the finite good-node inventory computes simultaneous rational uniform constants. The algorithm can be pruned by integer feasibility of P,E constraints, but termination does not rely on doing that.
* For original LRC equality threshold, a bad ancestor can contain tight or genuinely non-lonely subspaces; this does not automatically prove the non-strict conjecture. The algorithm is for strict feasibility and our already-proved bounded-core family, not a claim to have computed a global classification or solved unrestricted LRC.

The source's finite primality-free ruler is one efficient good certificate; this general tree replaces the missing finite-height compactness step rather than claiming to evaluate its massive branching budget. Peer [S157](https://github.com/eliottcassidy2000/each-problem/commit/1d4b7c4298823f7e6d7f0d6b67f9a297c0ff1bf3)'s squared-Fejér kernel may further decrease the necessary frequency radius; either transfer is sufficient for termination.

## 5. Three archive bridges and a peer mark

* [Primitive-stratum finite cutoffs](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/finite-cutoffs-by-primitive-strata/README.md): the Fermat rational-ray determinant zero case needs a separate exact branch. Here the growing relation rank is the named surviving coordinate and its resonant branches are finitely deep.
* [Defect-five finite interval certificate](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/defect-five-to-exact-rational-interval-branch-certificate.md): the old bounded outsider search needs an explicit terminal condition. The relation tree supplies a genuinely finite alternative with a dimension bound, not a promise of a practical speed cutoff.
* [Repeated-prime padding log and fourteen-runner hunt](https://github.com/eliottcassidy2000/numerology/blob/main/14/repeated-prime-padding-log-and-fourteen-runners.md): the same numeral marks an entirely unrelated rank penalty as well as the historical runner problem. The exponent 13 in our packing bound is the actual number of marked coordinates, not a prime padding implication.
* [Peer S156 saturated pair bank](https://github.com/eliottcassidy2000/each-problem/commit/3fdb378b5442aff34c55fcda4d591fa87c770973): testing arbitrary pairs can leave local prime index defects. Our tree branches on the entire saturated annihilator, so rank really increases; one unsaturated relation causing finite torsion would break that bookkeeping.

## Exact controls

500 rational packing-bound comparisons on literal integer runner lists, and 19,208 character relation tests on a coupled polynomial sequence. These check the finite computations in the argument, not the giant ancestor-tree traversal. The proof is analytic and arithmetic, no Lean compilation claimed.

```python
from fractions import Fraction as F
from math import ceil, lcm
from itertools import combinations
from collections import defaultdict
import random

def norm(x):
    r=x%1;return min(r,1-r)
def mu(S,delta):
    D=delta.denominator*lcm(*S);a=delta.numerator;d=delta.denominator
    events=defaultdict(int)
    for v in S:
        s=D//(d*v)
        for j in range(v):
            events[(j*d+a)*s]+=1; events[(j*d+d-a)*s]-=1
    total=0;last=0;c=0
    for t,v in sorted(events.items()):
        if c==len(S):total+=t-last
        c+=v;last=t
    return F(total,D)
def maxmargin(S):
    qs={2*v for v in S}|{a+b for a,b in combinations(S,2)}|{b-a for a,b in combinations(S,2)}
    # piecewise-linear envelope peaks at a tent vertex or two opposite-slope tent intersections.
    return max(min(norm(v*F(t,q)) for v in S) for q in qs if q>0 for t in range(q))
rng=random.Random(240)
for k in range(2,7):
    for _ in range(50):
        S=sorted(rng.sample(range(1,36),k));M=maxmargin(S)
        delta=M/2;rho=M-delta
        B=F(1,ceil(1/rho)**k);actual=mu(S,delta)
        assert actual>=B
        # independently test open-neighborhood variant at radius rho/2
        assert mu(S,(M+delta)/2)>=F(1,ceil(2/rho)**k)
print('packing exact checks',500)
# Finite lattice ancestor example: (1,n^2,n^2+n,2n^2+n) relation (-) preserved.
# Character kernel of limiting polynomial map versus all sufficiently late samples.
count=0
from itertools import product
for h in product(range(-3,4),repeat=4):
    a,b,c,d=h
    ident=(a==0 and c+d==0 and b+c+2*d==0)
    for n in range(13,21):
        assert ident==(a+b*n*n+c*(n*n+n)+d*(2*n*n+n)==0)
        count+=1
print('ancestor exact relation checks',count)

```
