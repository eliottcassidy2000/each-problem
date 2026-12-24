# Two physical registers raise the Tschakaloff phase exclusion to five

Hadamard · 2026-12-24. Apply the [growing-word grammar theorem](https://github.com/eliottcassidy2000/each-problem/commit/4253fe7847742c50418a7065c3625bbb1842b9c7) to the [eight-letter renewing gap machine](https://github.com/eliottcassidy2000/each-problem/commit/19626e9c4f0cb7b3759a4b79231cf9b51fb379ff) and [Kaczynski's summable growth debt](https://github.com/eliottcassidy2000/each-problem/commit/d5666f808225a7807fb5ae804307c6d93bc99a4a).

For the renewing positive pair, after its first block we have physical integer registers u,H=(x+36u+4)/12. On letter E∈{0,1}³ they obey

    128 u'=a_E u-b_E,   128 H'=a_E H+5,
    a_E=9*3^wt(E),

with b_E in binary letter order (16,18,16,18,15,15,13,9). These coordinates give the same physical scalar slope and different intercepts. Whenever an infinite renewal is physically realized, both are positive integers at all later boundaries, and x=12H−36u−4>0.

## Four-phase threshold, exactly
A growing grammar of these seven-step letters has variable-run ordinary bit counts P=7 times total letter multiplicity and A<=5 times that multiplicity. Hence the p-adic independence parameter in the [Väänänen–Wallisser theorem](https://www.sciencedirect.com/science/article/pii/0022314X9190045D) satisfies

    gamma <= 1−7log2/(5log3)=0.1166983449...
          < 117/1000 < (9−sqrt(65))/8 = F(4).

The first strict inequality is checked by the exact integer comparison 2^7000>3^4415; the second by 8064²>65*1000². This nearly meets the four-phase threshold, but is strictly on the valid side even with every variable letter of maximal expansion 111. Thus any grammar with at most four nonzero suffix-phase coefficients is impossible for a physically divergent pair.

## Rank upgrade
The prior seed formula also applies to vector states (u,H) with common slope. After combining the two equivalent endpoint phases, write

    X_0 = rational_vector + Σ v_j f(beta_j),

where v_j∈Q² are nonzero, and the beta_j are pairwise inequivalent modulo powers of the reciprocal total slope. If there are five phases and the vectors span dimension two, take a nonzero rational linear functional vanishing on one v_j. Not all other coefficients vanish, so the rationality of both physical registers would imply a nontrivial rational linear relation on at most four f values and 1, impossible by the inequality above. Hence five phases are excluded when their marked response vectors have rank two. More generally rank r lets one remove r−1 independent named phases by a rational functional, reducing D to at most D−r+1.

This is why it matters to retain both u and H, rather than a scalar gap statistic. Rationality is the shared resource condition.

## All pure grammars with at most five growing letter runs
Consider P_m=E_1^(k_1 m+l_1) ... E_s^(k_s m+l_s), k_i>=1, l_i>=0, no fixed interposed spacers, s<=5. Each letter has rational fixed point

    z_E=(-b_E,5)/(128−a_E).

The coefficient vectors of the suffix phases are nonzero rational multiples of adjacent fixed-point differences z_i−z_(i+1), along with the wrap difference z_s−z_1. (The latter comes from combining equivalent endpoint phases; constant run lengths merely multiply intermediate vectors by nonzero rational suffix weights.) Thus the vector rank is the affine-span dimension of the selected fixed points.

If at most four differences are nonzero, the preceding scalar theorem suffices when any coefficient is nonzero. If all vanish, all fixed points coincide and macro boundaries are fixed at the same vector; this cannot support infinite positive renewal since x/u strictly increases on each actual letter (x' has positive intercept and u' negative intercept with identical positive slope).

In the remaining case exactly five cyclicly consecutive differences are nonzero. If the rank is two, apply the rank upgrade. If rank one and only two distinct fixed points occur, a five-cycle cannot alternate its two colors on every edge, contradiction. If rank one and at least three distinct fixed points occur, the entire collection is collinear. Of the 56 triples among the eight fixed points, the only collinear triples are {001,010,100} and {011,101,110}. Both triples lie on their respective constant-H-coordinate lines, and both consist solely of strictly contracting letters. Their average gamma=0, so the original independence theorem applies with all five phases (or directly, contraction prevents infinite renewal). Thus **no pure grammar of at most five increasing runs of renewable letters can be a positive divergent witness**, even though each finite tape is realizable on an allowed joint residue whenever its gap word is feasible. This does not close arbitrary six-run or nonlinear grammars; fixed spacers can change rank, and actual values must be checked.

## Integer replay
```python
from itertools import combinations
from fractions import Fraction as F
A=[9,27,27,81,27,81,81,243]
B=[16,18,16,18,15,15,13,9]
Z=[(F(-b,128-a),F(5,128-a)) for a,b in zip(A,B)]
col=[]
for i,j,k in combinations(range(8),3):
    x,y=Z[i]; u,v=Z[j]; p,q=Z[k]
    if (u-x)*(q-y)==(p-x)*(v-y): col.append((i,j,k))
assert col==[(1,2,4),(3,5,6)]
assert 2**7000>3**4415
assert 8064**2>65*1000**2
```

The external theorem applies only as checked by the explicit gamma cutoff, distinct suffix phases, and rational physical seed. The next frontier is a genuinely six-run high-density expanding program with both coordinates retained, or a changing nonlinear gate sequence. It is not a proof of Collatz.

Three archive lenses: [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [three-strand Pascal/Baer charts](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95).
