# Hasse jet bank at N=h+1: squarefree and first repeated support layers
2027-01-01. Extends Hadamard's h=2,3 optimum and all-h squarefree simplex/Turán equivalence (Slack 1798796956.496969, 1798796982.963119, 1798797001.159379); follows the minimal jet compiler c402c274fc63d3ba9aebfea9cc78b1383ebce6b0. This is an exact reduction to open extremal hypergraph problems, not a proof of their unknown densities.

Notation: τ_k(d,k+1)=binom(d,k)-ex_k(d,K_(k+1)^(k)), the minimum number of k-subsets hitting every (k+1)-subset. A named integral bank is Smith-sufficient if, for each input monomial, gcd of retained nonzero coefficients equals gcd of all coefficients, equivalently the prime-wise minimum valuations agree. At N=h+1 each eligible derivative is i-e_j and its coefficient is i_j. Thus all constraints are literal one-occurrence deletion constraints.

## Theorem: second support layer, every h>=4
For fixed h>=4 the minimum globally sufficient bank has size
  τ_h(d,h+1) + d τ_(h-2)(d-1,h-1) + R,
where
  0 <= R <= sum_{s=1}^{h-2} binom(d,s) binom(h-1,s-1) = O_h(d^(h-2)).
The first two terms are mandatory independently; choosing the optimum bank in each of these two layers and ALL jets with support size <=h-2 suffices. Hence after removing the leading squarefree simplex-cover cost, the next-order normalized cost is exactly the lower-arity simplex-cover density:
  lim_{d->infty} (minbank - τ_h(d,h+1)) / [d binom(d-1,h-2)]
  = 1 - π(K_(h-1)^(h-2)).
The upper term is genuinely lower order; for h=4 the second density is the graph triangle density, so it is known even though the leading 4-uniform simplex density is open.

Proof. On squarefree inputs of support h+1 the only jets have squarefree support h, and coefficient1, hence exact τ_h. Input support h has pattern (2,1^(h-1)); deleting its double gives a squarefree coefficient2, and deleting any singleton gives repeated jet (2,1^(h-2)) of coefficient1. At prime 2 at least one repeated jet must remain. That one coefficient1 then suffices at ALL primes. Fix the doubled coordinate i: selecting supports of the remaining h-2 ones must hit every (h-1)-set of the other d-1 coordinates. This is τ_(h-2) independently for each i; the named doubled coordinate ensures disjoint banks.

For input support h-1, its total degree h+1 forces pattern (3,1^(h-2)) or (2,2,1^(h-3)). Both have a singleton when h>=4, so a jet deleting that singleton has support h-2 and coefficient1. It is included in the full lower-support bank. For support <=h-2 all possible jets are in that bank and restore the exact gcd. The number of order-h nonnegative multiindices with exactly s nonzeros is binom(d,s)binom(h-1,s-1). This proves the bound and the limiting density by squeezing. No inference about unknown Turán densities is needed.

## Exact h=4,N=5
For every d>=1 the precise optimum is
  d + d(d-1) + binom(d,2)
  + d [binom(d-1,2)-floor((d-1)^2/4)]
  + binom(d,4)-ex_4(d,K_5^4).

All pure fourth powers are forced by input pattern [5]. Jets [3,1] in BOTH orientations and [2,2] are forced by inputs [3,2] and [2,3]: the two outputs have coefficients 2 and 3, so each is needed to preserve the gcd 1 (use primes 3 and 2 respectively). The other inputs with support <=3 are [4,1], [3,1,1], [2,2,1], which already have a coefficient1 in the retained pure/[3,1]/[2,2] bank. Thus all lower-support jets are forced and sufficient: exactly d+d(d-1)+binom(d,2). Input [2,1,1,1] independently imposes the triangle hitting condition on a graph of retained pairs per doubled vertex, whose exact size is binom(d-1,2)-floor((d-1)^2/4) by graph Turán, attained by two balanced cliques. Input [1,1,1,1,1] imposes the independent 4-uniform simplex cover τ_4. These exhaust the partitions of 5; no hidden cross-layer constraint remains.

For d<5 use ex_4(d,K_5^4)=binom(d,4) (vacuous squarefree constraint). For d=5 the final cover cost is exactly 1, giving 5+20+10+5*(6-4)+1=46 retained jets out of binom(8,4)=70. For d=4 the optimum is 4+12+6+4*(3-2)=26 of 35. The minimal-bank problem now has an exact quartic formula involving a famous but open 4-uniform extremal count, while the first correction is a lower-degree graph quantity. This is a literal nested arity reduction, not an argument that the simplex problem is already resolved.

Archive lenses: [marked Pascal deletion ranks](https://github.com/eliottcassidy2000/math/commit/157ded17f94464bbb52c5f1015921d1cc54dce42), [higher-order local statistic](https://github.com/eliottcassidy2000/math/commit/71bab4f14282e13f96e37b68770b8a67b18dfa0d), [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). The doubled vertex is a marked local port: its lower simplex-cover contribution survives even after the higher squarefree extremum has been priced.
