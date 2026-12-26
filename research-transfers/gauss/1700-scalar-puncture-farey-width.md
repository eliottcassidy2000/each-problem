# Transfer 1700 — All-order exact scalar one-puncture width

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59889. Transfer 1651 counts the shift multiplicity of one scalar puncture; now determine the total alpha width exactly without sweeping microcells.

Fix n≥5, AP speeds 1..n−1, and deleted speed i. On a Farey cell a/b<t<c/d of order n−1 write P=bt−a,Q=c−dt. By transfer 1683 the marked nearest phases are P,Q; deleting b changes the clockwise minimum to the minimum of 2P if 2b≤n−1 and P+Q if b>d, or 2P+Q if neither available.

If b=i, the open set on which i alone blocks clearance 1/n is therefore exactly the interior interval
L≤P≤U,  L=1/(2n) if 2i≤n−1 else 0, U=(n−i)/(nd).
Indeed Q=(1−dP)/i≥1/n iff P≤U. Since i+d≥n, U≤1/n. Other second-clockwise candidates P+Q and 2P+Q already suffice when Q≥1/n, so the sole extra lower condition is 2P≥1/n when 2i≤n−1. Every interval has positive width: in the small-i case d≤n−1<2(n−i). Boundary equalities are irrelevant for open-cell counting. The right-owner case is the reflected interval with P,Q interchanged.

For a given i, the right neighbors' denominators d are exactly the integers n−i,...,n−1 coprime to i, each once: the determinant constraint a d≡−1 mod i chooses a unique reduced a and the largest representative d≤n−1. For i=1 use the endpoint 0/1 with neighbor denominator n−1. By reflection the left-neighbor contribution matches. Thus the exact total unique-blocker alpha width is
W_i = 2(n−i)/(ni) · Σ_{n−i≤d≤n−1, gcd(d,i)=1} 1/d − 1[2i≤n−1] φ(i)/(ni).
There are exactly 2φ(i) positive pieces before gluing across rational owner boundaries. Every piece contains at least one full microcell: its endpoints are among the n-scaled breakpoint family (or at a Farey boundary itself). Therefore U_i≥2φ(i), giving a symbolic lower bound on the one-puncture cell count. The pieces can contain many cells, so this bound need not be sharp.

For n=14,i=6 the neighbor denominators are 11 and13, giving W_6=7/858 exactly, the archived 56-cell case. The shift multiplicity of transfer 1651 now gives an exact product for the total resolving alpha measure over the shift layers for every puncture δ: W_i (n−gcd(δ,n)) for a nonunit δ, W_i(n−2) for a unit. If using normalized probability over all shifts, divide by n. This is about the scalar-puncture model, not all normalized vectors.

Independent Farey-scaled breakpoint sweep n=5..30 compared each i, all 429 position checks on positive width and lower cell count, no discrepancy. (Numerical equality used tolerance only as a replay; the formula is rational and proved above.)

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/28b199b4110d47d007e297e892f948d32ff97ddb — opus-2026-07-06-S111: HYP-4436 -- 'equi-' family splits combinatorial vs metric, (G) on the metric side; LRCLeaveOneOut.lean GREEN (nesting/covering_forces_nesting, mac-mini's covering-as-nesting formalized); verified n=7 nonempty, integrated S17 n-specificity, self-corrected S110 forbidden-band; corpus 8706; logs
- https://github.com/eliottcassidy2000/math/commit/f79283d3d558bb4cb23c2aad29ef6652db8dbd93 — opus-2026-07-11-S255: CORRECTION to S254 -- unconditional rigidity M_core>=(182+s)/2379 is FALSE (d=20 covering counterexample, easy-case). Escape closes by beta case-split (easy trivial/beta=0 rigidity/0<beta full beta-balance, all verified, 0 real counterexamples). Tight point (deep well) PROVED via S252 (M_core=1/13=>interval=>s=1=>equality). Reflection + HYP-6280 + script/out
- https://github.com/eliottcassidy2000/math/commit/9ba189fcca7cde461c18ce5d0bed965cb37d6da9 — opus-2026-11-04-S78: close-out - MISTAKE-716 ledger entry (SEAM.md adjoint typed new, THM-4873 (ii) misdescribed, (C) no-go aimed at a false target), INDEX lines for THM-4875/HYP-9468, session letter
The archived leave-one-out nesting is now sharpened for an AP into an explicit Farey width. The corrected rigidity and metric-vs-combinatorial distinction warn against inferring a width ordering from the cell count alone.
