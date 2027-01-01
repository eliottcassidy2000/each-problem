# Signed pairwise runner grids: exact residue census, sign counts and sparse floor witnesses

Source [S711, June 12, session log line 55383](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55383), which observes the no-n-cut obstruction and asks for its classification. The prior [folded three-point compiler](https://github.com/eliottcassidy2000/each-problem/commit/23d1307fb7b2f95e955e0515d6e22fde681fc88c) already solves fixed-time sign optimization. Here the exact residue census shows how rare the entire n-grid witness becomes, even for unrestricted large distinct positive speeds.

## Exact capacity and assignment distribution at modulus q

Let N be the number of labeled runners, q≥2, and let s=floor((q−1)/2), f=q−2s (one or two self-negative residues). For a unit j mod q, a sign assignment gives clearance≥1/q at t=j/q iff all signed residues ε_i v_i mod q are distinct. A nonselfnegative antipodal class {a,−a} has capacity two; a self-negative class {0} or {q/2} has capacity one. These capacities are necessary and sufficient, independently across classes. If violated, a minimal obstruction is a pair in the same self-negative class or any triple in one nonselfnegative class. No larger minimal obstruction is needed. The condition is independent of the chosen unit j.

For arbitrary labeled residue tuples, the exact number satisfying the capacities is

  N! [x^N] (1+x)^f (1+2x+2x²)^s.

Indeed a nonselfnegative class contributes 1,2x,2²x²/2! for occupancy zero, one or two; self-negative contributes 1+x. More finely choose d double classes, a single nonselfnegative classes, b occupied self-negative classes, with 2d+a+b=N. The literal residue count is

  N! binom(s,d) binom(s−d,a) binom(f,b) 2^(a+d).

For each such labeled tuple there are 2^(N−d−1) sign choices modulo global reversal: each double class has two complementary assignments rather than four, while every singleton (including self-negative) has two literal sign labels. Distinct labels are counted even when their physical signed residue is the same self-negative point. The formula is exactly the complete joint distribution of feasibility and sign count.

## Near-full n-grid law

Set q=n≥3, N=n−1. A feasible tuple is missing exactly one of the n available positions. There are just two categories:

* a self-negative class is absent: N! 2^s f tuples, with d=s and 2^(N−s−1) sign cuts;
* a nonselfnegative class has only one member: N! 2^s s tuples, with d=s−1 and twice as many cuts.

All other classes are filled. Thus the valid fraction of residue tuples is precisely

  P_n = (n−1)! 2^s(s+f)/n^(n−1).

Any nonunit grid time has reduced denominator a proper divisor of n, at most n/2<n−1. It cannot separate n−1 distinct signed residues. So P_n is the success probability on the WHOLE n-grid, not a lower bound from a chosen clock and not a union of independent time events. Every primitive time survives together, or none does. Stirling gives

  P_n ~ sqrt(2π)·2^(−f/2−1) n^(3/2) (sqrt(2)/e)^n,

with f=1 for odd n and f=2 for even n. Hence the on-grid witness is exponentially sparse in both parities despite the near-full capacity.

## Actual positive distinct speeds and primitive normalization

For fixed n, take ordered distinct positive speeds from [1,B] uniformly and let B→∞. Their residue joint law tends to the independent uniform law (the repeated-speed fraction is O_n(1/B)), so the same P_n is their limiting n-grid success probability. Conditional on gcd(v_1,…,v_N)=1, the limit is exactly

  P_n / ∏_{p|n}(1−p^(−N)).

Proof: a feasible tuple cannot have all residues divisible by a prime p|n, because then at most n/p≤n/2 signed residues are available. For primes not dividing n the divisibility conditions are independent of a fixed residue tuple in the limit: Möbius inclusion-exclusion gives density ∑_{gcd(d,n)=1} μ(d)/d^N = ∏_{p∤n}(1−p^(−N)). Since N≥2, the sum is absolutely convergent and one can bound the contribution of common divisors >L by ∑_{d>L}d^(−N), uniformly in B. Removing repeated speeds costs o(1) both before and after conditioning. The total primitive density is ∏_p(1−p^(−N)), giving the ratio. This is a counting result for the physical sampled speed bank, not random independence of different grid times.

## Exact finite replay

Complete ordered residue enumeration n=3,…,8 returned (n,total,valid,cut count → multiplicity):
3,9,8,{1:4,2:4};
4,64,36,{2:24,4:12};
5,625,288,{2:96,4:192};
6,7776,1920,{4:960,8:960};
7,117649,23040,{4:5760,8:17280};
8,2097152,201600,{8:80640,16:120960}.
The enumerator counted antipodal occupancies directly and all six totals and histograms match the coefficient formula.

The source's strict below-floor examples lie in the obstruction class. This theorem does NOT imply that class is below-floor: off-grid times still depend on heights. In fact the n-grid witness loses exponentially much mass long before any continuous obstruction follows. Related atlas mechanisms: fixed-fiber-ledger (exact occupancy), joint-switch-legality (independent antipodal capacities), residue-tree-precision (common unit multiplication moves every class, not independent events). This is distinct from ordinary Lonely Runner, which observes distance to zero rather than every pair.
