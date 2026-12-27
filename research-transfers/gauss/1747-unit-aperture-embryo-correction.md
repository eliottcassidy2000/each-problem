# Transfer 1747 — correct unit aperture budget and exact embryo escape criterion

Source https://github.com/eliottcassidy2000/math/commit/10e4c363051eebe26ce68e7ae230f93de56d77cf (S518 n=145 CRT aperture route). Status: correction to the missing-residue inference, exact local formulas, and conditional escape. No unrestricted n145 proof.

For n≥3 and n−1 distinct positive speeds, let k be the number divisible by n. On every unit wall t=a/n (gcd(a,n)=1), the only blockers are exactly these k multiples; all other speeds are safe. A missing nonzero residue is NOT enough to provide a one-sided aperture at a unit wall: the missing residue must be a unit. In the n145 case φ=112 and there are 32 nonunit nonzero residues. For example take {1,...,144}\{5}∪{145}. All unit residues are occupied, k=1, so at each unit wall both boundary residues ±1 are occupied and no one-sided aperture is available at that wall. This directly refutes the general aperture inference in S518. It is not a counterexample to LRC.

Write M for the number of missing unit speed residues. Then M≥max(0,k−(n−1−φ(n))) by counting the n−1−k nonzero speed slots. This bound on M is sharp for any k, by filling as many unit residues as possible first, then any remaining nonunit slots (using distinct multiples for the zero block). Exactly 2M oriented (unit wall,direction) pairs provide positive aperture: a forward aperture exists iff speed residue −a^(-1) is absent, backward iff +a^(-1) is absent. Each missing unit contributes once to each sign, via the bijections on units. At n145 this guarantees an aperture when k≥33, not when k≥1.

More precisely for each nonmultiple v put r_v=av mod n in {1,...,n−1}. The maximal continuous closed interval on the forward side before any of the nonmultiples becomes unsafe has length
δ_+(a)=min_{n∤v}(n−1−r_v)/(nv);
δ_−(a)=min_{n∤v}(r_v−1)/(nv).
An empty nonzero set has unbounded aperture. This follows by tracking the first forbidden-boundary contact of each positive-speed moving phase; a zero numerator means immediate loss in that direction. Because safety is closed, the contact itself is permitted.

Within such aperture put s=n|t−a/n| and write zero-residue speeds as n*w_i. Their safety reduces exactly to ||w_i s||≥1/n for all i, independently of a and direction, on 0≤s≤nδ. Two useful sufficient certificates:
1. A first-lobe witness exists if w_max≤(n−1)w_min and δ≥1/(n²w_min). Take s=1/(n w_min); all w_i s lie in [1/n,1−1/n].
2. If k<n/2 and δ>(n−2)/(n²(n−2k)) Σ_i 1/w_i, a witness exists by union measure. On [0,L], bad time for each speed w is at most (2/n)L+(1/n)(1−2/n)/w, by integrating one period of the indicator and maximizing prefix discrepancy (at phase 1/n). Sum these bounds with L=nδ; the displayed strict inequality makes total bad measure<L. This uses actual zero-residue velocities, not only their CRT residues.

Exact n145 controls: missing only nonunit5 gives M=0, no oriented unit aperture; missing unit144 (V={1,...,143,145}) gives M=1, two oriented apertures, maximum δ=1/(145·143) at a=1 forward. Its one zero blocker w=1 meets the first-lobe criterion, producing t=1/145+1/145². Zero-heavy V={1}∪{145j:1≤j≤143} gives M=111 and 222 oriented apertures, max δ=143/145. The last model is outside the second certificate's k-bound. These controls were checked by modular arithmetic and exact rational minimum comparisons. The remaining global task must either force a missing unit or use nonunit walls/multi-stage crossings, and then show the actual embryo escapes; a nonzero residue vacancy alone cannot do it.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/73adaa139374ba805f44ee5768698e8ab94146f1 — opus-2026-03-16-S90du: natural numbers as 1D shadow of the infinite Bott tower — formal group manifold with 8-fold periodicity
- https://github.com/eliottcassidy2000/math/commit/1baf8ab20b2e546404908e74bd056f3eea397f2f — kind-pasteur-2026-03-16-S116m7: understanding 7, 47, 2207, 4870847 — the chain fully understood
- https://github.com/eliottcassidy2000/math/commit/4c8081701ca00fdb8a348b26015263736a04f915 — kind-pasteur-2026-03-15-S116g4: 5 buildable tools from partial bit accumulation
