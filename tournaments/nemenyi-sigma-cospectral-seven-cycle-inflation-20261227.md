# Transfer 621 — S61: the complete Sigma spectrum is not a cycle observer

[Archive S61](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5) found three Sigma power sums determine c7 at order seven. The extension fails even for the complete spectrum and regular tournaments.

With A ordinary 0/1 adjacency, S=A-A^T, J all ones, Sigma off-diagonal = n-2-(A^2+(A^T)^2)_{ij}, diagonal zero. Because A=(J-I+S)/2,
`Sigma=((n-2)J - S^2 - (2n-3)I)/2`.
This holds for all tournaments, no commuting assumption (cross terms cancel). Row sum at vertex u of outdegree s_u is (n-1)(n-2)/2+(n-2)s_u-2 sum_(u->v) s_v. Half the total row sum is sum s_u^2 - n(n-1)/2. On a regular board, S1=0, so complete Sigma spectrum is determined by complete signed skew spectrum.

Use the [previous 9-site cospectral triangle-flip founders](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613), row masks (156,105,58,480,202,337,389,294,23) vs (154,108,57,480,202,337,389,294,23). Their simple cycle counts for k=3,...,9 are (30,74,176,330,473,457,225) and (30,74,176,330,471,461,224). In particular c7 differs despite full Sigma spectrum, even the named scores, and all smaller cycle counts agreeing.

Replace each site by the same regular b-site tournament (b odd). Full skew spectrum persists: S_new=S_old tensor J_b + I_9 tensor S_fiber and both summands split on the constant vs sum-zero fiber sectors. Thus full Sigma spectrum still ties. The seven-cycle gap is exactly **2 b^5**, independent of fiber.

Proof: a simple cycle upstairs projects to a cyclic word in base vertices, collapse maximal same-label runs. With 2..5 distinct transitions, projection is a simple base directed cycle (a repeated vertex in a closed walk requires length >=6), so these contributions tie for each possible internal run length. With 6 transitions exactly one run has two vertices; ratios of choices for this one internal directed edge are 1/2 of unrestricted distinct ordered assignments in that fiber (for b=1 the assignment count is zero). Since all base six-step support histogram bins agree, so do these contributions. With 7 transitions there are no internal steps; each vertex appears at most twice (three visits would require >=9 transitions). For support size s every projected closed-word lift has weight b^s(b-1)^(7-s). The exact rooted closed-word histogram by support is
```json
[{"6":[0,0,0,90,444,1542,1980,0,0,0],"7":[0,0,0,0,1036,4900,7812,3311,0,0]},{"6":[0,0,0,90,444,1542,1980,0,0,0],"7":[0,0,0,0,1036,4886,7840,3297,0,0]}]
```
so the difference divided by 7 is 2 b^5(b-1)^2 -4 b^6(b-1)+2b^7=2b^5. All internal-only cycles cancel as fibers are identical. The expansion holds for b>=1.

This is stronger than a failure of a few spectral moments: no Sigma spectral statistic at all can reconstruct c7 in this family. The factor b^5 also echoes the earlier degree-six Walsh theta scaling, but this is a separate simple-cycle count.
