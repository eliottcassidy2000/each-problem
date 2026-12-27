# Transfer 2099 — One infinite unit spine attains every triangular-lattice contact bound

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56312 (S599z). The archive observes traceability for selected Harborth-optimal lattice boards through n=28. This note gives a single all-n nested construction. Minimum degree is not by itself a proof of traceability; we give the actual path.

## Theorem
There exists an infinite self-avoiding unit-step path in the triangular lattice such that its first n vertices have exactly E(n)=3n−ceil(sqrt(12n−3)) unit contacts for every n>=1. In particular each prefix attains the archived triangular-lattice optimum formula and is traceable by the same spine. This is an existence result, not a theorem that every maximizing board is traceable or that the global planar unit-distance maximum equals the lattice maximum.

Proof. Use axial integer coordinates, with six unit steps ±(1,0), ±(0,1), ±(1,−1). Begin at zero. Hexagonal radius R consists of sites max(|x|,|y|,|x+y|)=R. Traverse it from the vertex immediately after corner (R,0), round the polygon through (0,R), (−R,R), (−R,0), (0,−R), (R,−R), ending at (R,0). More precisely walk every side in unit steps, omit the starting corner until it is reached last. The previous ring ended at (R−1,0) and the new first site is (R−1,1), so the seam is itself a unit step. At R=1 the same formula starts at (0,1) next to zero.

For R>=2 the first new site has two inner contacts, each later noncorner has two inner and one previous-ring-traversal contact. Corners at steps R,2R,3R,4R,5R have one inner and one previous contact; the final corner at 6R has also the closure contact back to the first site. Hence edge increment is 3 except increments 2 at t=1,R,2R,3R,4R,5R. No other unit neighbors lie in the prefix.

At the start n0=3R(R−1)+1, sqrt(12n0−3)=6R−3. The j-th unit increase of its ceiling for j=1..6 first occurs at
t_j=floor((j−1)R−(j−1)/2+(j−1)^2/12)+1.
These are exactly 1,R,2R,3R,4R,5R; all lie in distinct positions for R>=2. Thus the contact profile has exactly the required increments. At radius 1 the first new vertex contributes 1, the next four contribute 2, and the last contributes 3; the formula holds by direct substitution. Induction proves the formula for every prefix.

Replay: exact integer axial-coordinate checks for all prefixes through R=20, n=1261, E=3660: tested distinctness, every path step, and every newly added unit contact against the formula. All 1260 steps passed. The bulk count E−(n−1)=2n+1−ceil(sqrt(12n−3)) holds throughout.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/54f9ed0597b40be88a8393452c94eeee89c3fa9c — kind-pasteur-2026-03-14-S110g: tiling model + complement proves Degree Drop + |N|=(n-2k)!*2^r
- https://github.com/eliottcassidy2000/math/commit/6a4a9ea47127649f61d51db62a153e73e72f27ee — kind-pasteur-2026-03-22-S20bf: permutohedron deep -- polytope interpretation of everything
- https://github.com/eliottcassidy2000/math/commit/5dfac0a1babd7dc2e68c273d889992d228acf577 — kind-pasteur-2026-11-09-S18: close - session letter (THM-5070 port chains: ternary values to 10^6 except 10, 31, bases 4-8 gaps exact to alpha-sum 30,000; THM-5071 Grinberg-Stanley weighted digraph formula, one reciprocal pair never 1, 4, 7; HYP-9640; MISTAKE-748; audit PASS WITH CORRECTIONS)
The tiling fixed-path chart retains the spine, the permutohedron retains the labelled direction choices, and the ternary port-chain gap census distinguishes a realized ladder from an arbitrary arithmetic extrapolation. Hadamard's palindromic rail construction likewise preserves a marked spine while varying the completion; our lattice path instead has the exact extremal lattice contact count at every size.
