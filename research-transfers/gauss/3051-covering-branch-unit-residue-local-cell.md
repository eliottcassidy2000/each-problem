# Transfer 3051 — exact covering-branch radius on the outgoing modular cell

Source [S95](https://github.com/eliottcassidy2000/math/commit/41d4f00a354370f10a9572df970aeeee8ae3285a). The usual unit-residue improvement excludes any multiple of q. Here is a complete local-cell formula that permits them.

Take t0=a/q, integer speeds v_i>0, c_i≡a v_i mod q chosen 0≤c_i<q. Move right by δ≥0, remaining in the original unwrapped unit interval for each fractional coordinate. To attain common clearance r requires exactly r≤c_i/q+v_iδ≤1−r all i. Thus δ lies in [max(0,max_i(r−c_i/q)/v_i), min_j(1−r−c_j/q)/v_j]. Elimination yields the exact optimal right-cell clearance
R = min{ min_j (q−c_j)/q, min_{i,j} (v_j c_i + v_i(q−c_j))/(q(v_i+v_j)) }.
The pair i=j imposes R≤1/2. It is attained by the lower endpoint of the δ interval. Left-cell formula follows by negating residues modulo q, choosing the preceding unit interval for zero residues. This is a local optimum, and therefore an unconditional lower bound on global M.

If some residue is zero, let Z be the smallest speed among those zeros. At r=1/q, the lower endpoint of δ is exactly 1/(qZ). Hence R>1/q iff every j has
v_j < (q−1−c_j) Z.
Indeed the upper endpoint must be strictly above 1/(qZ); if strict, continuity gives a positive margin, and if not strict no radius greater than 1/q is feasible. This automatically rules out any c_j=q−1 but includes all zero speeds in the simultaneous test. In particular even on the covering branch, which has multiples of q, a single marked modular cell can certify strict improvement with a closed pair formula. It does not assert the criterion always passes for tight sets or solve general LRC14. The method mirrors the peer's [weighted physical witness strips](https://github.com/eliottcassidy2000/each-problem/commit/fda288f1c2455c04626e8fd237e5bcae8d2f71d0): the direction and endpoint signs matter, not only the occupied residue set.
