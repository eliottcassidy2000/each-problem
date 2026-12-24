# S220 — Pair-complete observer ledgers can hide arbitrarily many joint orbits

Source: [codex-2026-06-26-S220, HYP-3056](https://github.com/eliottcassidy2000/math/blob/9f9b3676bda26dc25cffd5bdec8fb8daafe3d4eb/05-knowledge/hypotheses/HYP-3056-observer-cut-orbit-ledger.md). The archived observer-cut orbit ledger replaces a scalar observer payload by an orbit under the visible-fiber automorphism group. Here is an exact higher-order obstruction and a reconstruction theorem for that ledger.

## General gluing

For a finite group G and named observer banks X_i=G/H_i, the relevant joint extension state is the diagonal G-orbit on X_1×...×X_k, not the tuple of separate G-orbits. For two banks the orbits are precisely H_1\G/H_2: normalize the first coordinate to H_1 and then use its stabilizer. For more banks normalize the first, leaving H_1 acting diagonally on the product of remaining banks. In particular, if the first bank is free (H_1=1), its pair orbits with each other bank determine the entire joint orbit. In general, independently prescribed anchor-pair orbits give a product of H_1-orbits O_j; the remaining fiber is the diagonal quotient (∏O_j)/H_1, with exact size |H_1|^{-1} Σ_{h∈H_1}∏_j |Fix_{O_j}(h)|. This quantity is one iff the residual diagonal action is transitive. Thus even individually exact pair ledgers require a gluing test.

## Literal uncolored tournament witness for every odd prime p

Work in F_p. The base has p²+2p vertices: disjoint A_i, B_j and P_xy, where i,j,x,y∈F_p. Put the cyclic round tournament on A and B (edge i→j iff j−i∈{1,...,(p−1)/2}). Put all A→B. Between A and P set A_i→P_xy exactly when i=x; similarly B_j→P_xy exactly when j=y. Within P, orient by the first nonzero coordinate of the difference, positive when it lies in {1,...,(p−1)/2}. This is a tournament invariant under simultaneous translations (a,b).
 
The three vertex degrees are respectively (p−1)/2+2p, (p−1)/2+p, (p²−1)/2+2(p−1). They are pairwise distinct for p≥3, so A,B,P are intrinsic, no artificial colors. On a cyclic round tournament, an edge of forward distance d has (p−1)/2−d common outneighbors. The maximum singles out successor edges, hence any automorphism acts by translations on A and B. The two unique incoming grid-coordinate incidences determine the action on P once these translations are set. Conversely every translation preserves all orientations by construction. Hence Aut(base)=F_p² exactly.

For each of the p+1 projective linear forms L, take one named observer whose outgoing neighborhood in P is the affine line L(x,y)=c_L and whose incidences to A,B are fixed, independent of c_L. Choose observer–observer arcs once and for all, with named roles (the base subset is retained in extension comparisons). The state space is F_p^{p+1}, with translation acting by c_L→c_L+L(a,b). Any one or any two banks have just ONE joint orbit, because two distinct projective forms are linearly independent. All pair ledgers therefore agree for all p^{p+1} choices. Yet the full joint state has p^{p−1} distinct orbits (free translation action of size p²); for p=3 this is 81 placements, nine joint orbits, all six pair observations completely blind. At p=5 there are 625 joint orbits and fifteen blind pair observers.

## Triangle checks are sufficient and exactly priced here

Take L_X=x,L_Y=y and L_t=tx+y for t∈F_p^*. Gauge the two anchor coordinates to zero. For each remaining bank the triple register
    d_t=c_t−t c_X−c_Y
is invariant and independently arbitrary. It is precisely the third-line obstruction to simultaneous concurrency with the two anchor lines. The p−1 such ternary checks are sufficient to recover every full orbit. At least p−1 p-valued observations are necessary by counting, so the physical cost is exact. If using only concurrence yes/no, information loss remains (e.g. d_t=1 and 2 at p3). This explains why the missing fourth coordinate of a tetrahedral observer cannot be read from its six edge shadows: at p3 the four banks need two independent ternary residues. It is a concrete pair-vs-triple separation, not an analogy based only on integers.

## Transfers and limits

S219's twin-run skeleton retains named blocks before contraction; S214's anchor Burnside keeps a common anchor rather than independently forgetting endpoints; S209's proper-divisor histogram kernel is another linear joint-debt example. The broader prior pair-of-pants/tetrahedral idea gets an exact finite-field realization: compatibility at a triple join carries information absent from all pair cuts. KPS's two-bit Smith schedule preserves a named carry and Noether's neutral singleton result preserves actual receiver coordinates; this witness illustrates the dual case, when every pair test genuinely annihilates a coordinate but a joint test does not. For LRC HYP-2963 this means one cannot declare a mixed route fiber discharged merely because every two-observer orbit matches: test the actual joint diagonal stabilizer or prove the target predicate constant there. No actual LRC packet counterexample or unrestricted LRC result is claimed.

## Exact replay

For p=3,5,7,11 literal degree histograms, all p² translations on every unordered edge, and each two-form translation map's bijectivity were checked. The closed formula provides the orbit count without enumerating gigantic full banks.

```json
[
  {
    "p": 3,
    "n": 15,
    "hist": {
      "4": 3,
      "7": 3,
      "8": 9
    },
    "trans": 9,
    "pair": 6,
    "orbits": "9"
  },
  {
    "p": 5,
    "n": 35,
    "hist": {
      "7": 5,
      "12": 5,
      "20": 25
    },
    "trans": 25,
    "pair": 15,
    "orbits": "625"
  },
  {
    "p": 7,
    "n": 63,
    "hist": {
      "10": 7,
      "17": 7,
      "36": 49
    },
    "trans": 49,
    "pair": 28,
    "orbits": "117649"
  },
  {
    "p": 11,
    "n": 143,
    "hist": {
      "16": 11,
      "27": 11,
      "80": 121
    },
    "trans": 121,
    "pair": 66,
    "orbits": "25937424601"
  }
]
```

Independent reproduction pseudocode: enumerate base vertices in A,B,P order; implement the above arc rules. Compute each degree; for each (a,b) translate A by a, B by b, grid by (a,b), and compare every arc. For forms (1,0), (t,1), t=0,...,p−1, enumerate every ordered shift and require exactly p² distinct image pairs for each pair of forms. The stabilizer proof and anchor normalization above certify exhaustiveness, not a heuristic enumeration.
