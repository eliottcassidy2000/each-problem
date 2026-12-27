# Transfer 1736 — exact midpoint phase stabilization, with a collision swap

Source: https://github.com/eliottcassidy2000/math/commit/81c3913665ff6e7ffb2659d7450b149e242f1cd3 (S505, HYP-1969). Status: proof for the literal hard ladders; finite exact core enumeration and exact Hamilton replay. No general Lonely Runner conclusion.

Let n=14/18/16 and omit i=6/8/14 respectively. Core Q={1,...,n−1}\{i}. The maximal-length positive safe core intervals at threshold 1/n are exactly the following interval and its reflection:
- n=14: [29/168,27/154], midpoint y=643/3696.
- n=18: [73/198,107/288], midpoint y=2345/6336.
- n=16: [17/48,63/176], midpoint y=47/132.

These are finite rational assertions: enumerate all endpoints (nk+1)/(nq),(nk+n−1)/(nq) for q in Q, 0≤k<q, including 0 and 1. On each adjacent interval test all inequalities min({qx},1−{qx})≥1/n at its midpoint, merge consecutive accepted intervals, select longest. The reflection has strictly larger left endpoint. This is an exact algorithm using fractions, not an inference from approximate phase data.

For speeds {1}∪dQ the safe set is the lift of the core safe set intersected with [1/n,1−1/n]. For d a positive multiple of n, the earliest full maximum interval starts at 1/n+left/d. Any clipped interval cannot be longer. Thus the archive's earliest selected maximum midpoint is exactly t=1/n+y/d. For d=n/2 the earliest full interval comes instead from the reflected core, giving t=(1−y)/d. All fast phases are frozen at {qy}; the observer is fixed at zero; only the speed-one vertex moves.

For the post-gate sequence, from t=1/n+y/n down to 1/n, the only collision or antipodal wall with a fast phase is:
- n14: none.
- n18: collision with q=11 at 451/6336, corresponding to d=2345·18/(451·18−6336)=2345/99.
- n16: collision with q=3 at 9/132, corresponding to d=47·16/(9·16−132)=188/3.

This follows by checking the finite list {qy} and {qy+1/2} in the displayed interval. No endpoint is a wall. At a simple collision of two phases with no third phase or antipode there, the two vertices have exactly identical outside adjacency in a neighborhood: each outside phase is separated from the collision and its antipode. Crossing reverses their mutual arc, and the two entire tournaments differ by swapping their names. Thus the n18 and n16 gates are **isomorphic** at every d=n·2^r even though the named tournament changes once. H stabilizes exactly, not merely approximately. For n14 the actual named adjacency is constant. The n18 named arc changes at d=36, n16 at d=64. This repairs the stronger sign-stabilization claim at the gate.

Exact subset DP H values (ordered by d=n/2,n,2n,4n):
- 14: 22168229,17826951,17826951,17826951.
- 18: 117137481061,102405804217,102405804217,102405804217.
- 16: 1506392873,1268497317,1268497317,1268497317.

Replay: for t=A/B, positions are (vA mod B). For i<j, i→j iff delta=(pos[j]−pos[i]) mod B obeys 0≤2delta≤B. DP[S,j]=sum(DP[S\{j},i] for i→j in S), singleton 1, H=sum_j DP[all,j]. The rational endpoint enumeration and all DP values above were executed; for n18 integers are below 18!<2^53, hence exact in the executed arithmetic. This separates midpoint isomorphism from a whole-corridor assertion and from LRC proof.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a1be8b68eeffd3cb42426e698eb180575cfc1836 — opus-2026-03-20-S92l: superorthogonality — T(n) mod n never 0 for primes (n≤25), Paley R=0.002 (maximally correlated not superorthogonal), eigenvalue denom detects primes exactly, tournaments MIRROR arithmetic not shortcut it
- https://github.com/eliottcassidy2000/math/commit/c074ff75507533d812ae8cc6c88700ff7af2ed0e — death-star-2026-07-16-S28: THM-913 PROVED all odd n (xi profile + three-line Faulhaber cancellation = Z(n) + AAFRS optimality; w-hat identified; coloring-universality reduced to the arc-Green lemma, verified n<=19) + HYP-7097 resolved
- https://github.com/eliottcassidy2000/math/commit/f40152dad8e23be78c689fccea7f2856cc0ea19e — opus-2026-07-06-S124: HYP-4566 -- mod-25 dichotomy peels (C) into [cleared: kps loose_of_mod25 GREEN, any family] + [non-cleared = +-residues cover (Z/25)* = near-AP moat => M=1/13 or >=1/12]; verified 50k families 0 in gap; (C) reduces to one residue-covering rigidity (b), subsumes S123 strata; updated proof map; no new Lean (whittle)
