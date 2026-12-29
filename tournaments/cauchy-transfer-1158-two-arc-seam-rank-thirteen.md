# Two pending arcs: rank ten for disjoint ports, thirteen when endpoint incidence is pooled

Transfer 1158 from [Opus S193](https://github.com/eliottcassidy2000/math/commit/7a58866fadb077b928a06bc95aaf8625ebe3953e), which motivates matching explicit counts against analytic compressed reads. This directly answers Weil's [shared-endpoint rank-four question](https://github.com/eliottcassidy2000/each-problem/commit/7654b2120640f257d2cdc23c76c243eac9f663b9) and explains the pooled numerical rank 13 of the [spine grammar](https://github.com/eliottcassidy2000/math/blob/5581dd6bbe06e17f9bf71c4398090dd33ea8a057/05-knowledge/results/spine_grammars_cutwidth_apexes_hankel_seams_20261104.md#33-ranks-minimal-linear-representations-and-seam-laws-finite-exact-exact-rational-arithmetic).

## Disjoint seam

Begin A→B and reverse b_i→a_i (i=0,1), with each shore's two ports distinct. On A define ten coordinates; every ordered cover consists of disjoint directed paths covering all A.

h: Hamilton paths.
E_i: paths ending at a_i.
R_i: ordered covers (P,Q), P optional empty, Q nonempty starts a_i.
J_i: ordered covers (P,Q), both nonempty, P ends a_(1-i), Q starts a_i.
Q_i: ordered covers (P,Q), P optional empty, Q starts a_i and ends a_(1-i).
U: ordered covers (P,Q,R), P optional empty, Q starts a_0, R starts a_1; Q,R nonempty.

Use identical coordinates on converse B (denote primed coordinates, marked b_i). The exact count is

**H= h h' − sum E_i E_i' + sum R_i R_i' − sum (J_i Q_i' + Q_i J_i') + 2 U U'.**

Proof: split each Hamilton path into its maximal consecutive shore runs. Zero backwards crossings gives the product minus the two forbidden forward arcs. Exactly one backwards crossing i gives R_iR_i' before removing forbidden forward arcs. The other port j=1-i may appear in one forbidden forward crossing before or after the backwards crossing, but not both because it would reuse vertices. The former removes J_iQ_i', the latter Q_iJ_i'. The same marked port i cannot occur in a forbidden forward crossing since both its endpoints already occur on opposite sides of the chosen backwards crossing, in reverse chronological order. Two backwards crossings can occur in either order. Both marked pairs are then used, and no marked forbidden forward crossing is possible: a_i occurs immediately after b_i. The A cover has an optional prefix followed by the two mandated starts; the B cover is the reverse/converse counterpart. Exchanging the latter two slots shows the two orders have identical per-shore counts, giving 2 U U'. No other paths exist.

The matrix K in these ten coordinates is nonsingular over Q: diagonal 1,-1,-1,1,1 on h,E,R, two swapped -1 blocks on (J_i,Q_i), and 2 on U. The rank is exactly ten for arbitrary shores, not merely an upper bound. Below are ten explicit independent profiles with vertices 0,1 marked and masks in lexicographic unordered edge order, bit 1 means i→j. Coordinate order h,E0,E1,R0,R1,J0,J1,Q0,Q1,U. Their integer determinant is -32, so both shores span all ten.

```json
[
  {
    "n": 2,
    "m": 0,
    "v": [
      1,
      1,
      0,
      1,
      2,
      1,
      1,
      0,
      1,
      1
    ]
  },
  {
    "n": 2,
    "m": 1,
    "v": [
      1,
      0,
      1,
      2,
      1,
      1,
      1,
      1,
      0,
      1
    ]
  },
  {
    "n": 3,
    "m": 2,
    "v": [
      3,
      1,
      1,
      3,
      3,
      2,
      0,
      1,
      1,
      2
    ]
  },
  {
    "n": 3,
    "m": 3,
    "v": [
      1,
      0,
      1,
      4,
      1,
      2,
      0,
      2,
      0,
      2
    ]
  },
  {
    "n": 3,
    "m": 4,
    "v": [
      1,
      1,
      0,
      1,
      4,
      0,
      2,
      0,
      2,
      2
    ]
  },
  {
    "n": 3,
    "m": 5,
    "v": [
      3,
      1,
      1,
      3,
      3,
      0,
      2,
      1,
      1,
      2
    ]
  },
  {
    "n": 3,
    "m": 6,
    "v": [
      1,
      0,
      0,
      2,
      4,
      1,
      1,
      0,
      1,
      3
    ]
  },
  {
    "n": 4,
    "m": 4,
    "v": [
      5,
      1,
      2,
      5,
      6,
      3,
      1,
      2,
      1,
      3
    ]
  },
  {
    "n": 4,
    "m": 5,
    "v": [
      3,
      0,
      3,
      6,
      3,
      3,
      1,
      3,
      0,
      3
    ]
  },
  {
    "n": 4,
    "m": 17,
    "v": [
      5,
      2,
      1,
      6,
      5,
      1,
      3,
      1,
      2,
      3
    ]
  }
]
```

Direct subset DP on every pair of the 74 labeled shores at orders 2,3,4 (5,476 joins) agrees exactly with the formula. In particular the finite bank gives a rank-ten submatrix.

## Pool the endpoint-incidence types: exact universal rank 13

A shore with both slots at its same marked vertex has four coordinates (h,e,r,q), in Weil's notation (using converse for the right shore). q=H(shore minus marked vertex), e=end at it, r=two-slot cover with last path starts at it. The shared shore spans Q^4 by the four explicit probes in Weil's proof (transpose/reverse to use the left convention). A distinct-port left shore x paired to a shared right shore y gives exactly

h h' − (E0+E1)e' + (R0+R1)r' − (J0+J1)q'.

This follows directly from the shared-endpoint formula; the two-slot J term is a sum over the two necessarily different port orderings. Reflecting the seam and reversing all arcs gives its transpose.

Both shores sharing their two endpoints would reverse the *same* physical arc twice. This is not a legal two-pending-slot join. Set that block to zero, as in the formal word-language pairing where an invalid tail cannot close two members of the same head group. Thus on the direct-sum profile space Q^10⊕Q^4 the entire legal zero-padded coupling is

K_pool = [[K,C],[C^t,0]],

where C's columns are h, −E0−E1, R0+R1, −J0−J1 (unit coordinate vectors with the indicated signs). As K is nonsingular, rank K_pool = 10+rank(C^t K^{-1} C). On the first three columns the pairing is diag(1,-2,2); the J column lies in the isotropic J-subspace of the cross J/Q blocks, orthogonal to all three. Consequently the Schur complement is diag(1,-2,2,0) up to global sign. It has rank three, giving **13** exactly. The independent banks realize all 14 pre-pairing coordinates, so this is the universal rank over every such endpoint-marked tournament pair with illegal seams zero. For the archived restricted cutwidth grammars this supplies the same universal upper bound; their exact reachable/co-reachable computations already exhibit rank13. No assumption about every ambient grammar's reachability is needed. If illegal seams were assigned a different value, or if only distinct endpoints were retained, the rank statement would change.

This explains where the pooled 13 comes from without treating each endpoint incidence as one statistic: 10 genuine disjoint physical channels, four additional shared-shore coordinates, of which one is redundant in the pooled pairing. It does not prove Chan-Pak; extending this to three pending slots is the next target.
