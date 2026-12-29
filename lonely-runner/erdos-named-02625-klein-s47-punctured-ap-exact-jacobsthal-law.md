# S47: exact punctured-interval maximum and Fejér phase obstruction

Source [Klein S47/HYP-3749](https://github.com/eliottcassidy2000/math/commit/9fdc7b50fd7816ecd58529a427bcae27aaa8980f), named index 2625, receipt 343. The archive gives 1/k for k>m/2 and approximately 2/(m+k+1) for k≤m/2 in P=[1,m] minus k (m=n−2). The precise correction is a Jacobsthal successor.

**Theorem.** For m≥3 and 1≤k≤m:
```
M(P)=1/k                        if 2k>m;
M(P)=2/D, D=min{d≥m+k+1:gcd(d,k)=1}   if 2k≤m.
```
In particular D≤m+2k≤2m, so this is strictly above 1/(m+1), and therefore above (m+2)/Φ6(m+2). It is a theorem for the punctured core alone, not for arbitrary added speeds. The Fejér argument cannot force strict increase after restoring the runner budget: [arbitrarily many punctures can be healed](https://github.com/eliottcassidy2000/each-problem/commit/7fc2e329cbdfa4d12174e8fdf7da6fb758225c6c).

If 2k>m, the consecutive speeds up to k−1 give upper bound 1/k by pigeonhole; at t=1/k all retained speeds avoid multiples of k. Assume 2k≤m. Lower bound: since gcd(k,D)=1, choose t=u/D with ku≡1 mod D. The only speed v∈[1,m] with vu≡±1 mod D is k, since D−k>m. No retained speed maps to zero. Thus clearance ≥2/D.

For upper bound consider any t of clearance λ>1/(m+1). Among points 0,t,...,mt on the circle some pair has distance ≤1/(m+1), so its index difference must be k. Consequently ε=||kt||<λ. Since 2k is a retained speed, 2ε≥λ>0. For each pair of indices separated by k, the short arc of length ε between them contains no third point: a third point would be within distance <λ of both ends, forcing all three differences to be k, impossible. The m+1−k such short arcs are therefore literal adjacent gaps. All other k adjacent gaps have length at least λ (if another gap <λ it too must have index difference k, whose unique short arc is already counted). It follows that
```
1≥(m+1−k)ε+kλ≥(m+k+1)λ/2.
```
So λ≤2/(m+k+1)<1/k. Reflect t if necessary, writing t=a/k+δ with δ=ε/k>0. If gcd(a,k)>1 the retained speed k/g has distance ≤ε/g<λ; therefore a is a unit. The points partition into chains of indices congruent modulo k. Each chain advances clockwise by ε<λ along its adjacent gaps. The k starting points indexed 0,...,k−1 are in the same circular order as their residues a j mod k: their shifts jδ are less than ε<1/k. Since adjacent gaps within a chain contain no other point, no chain crosses another chain's starting point.

Let b be the largest integer ≤m with ab≡−1 mod k. It lies in [m−k+1,m] and is a unit modulo k. The chain whose starting residue is k−1 ends at b t, immediately before 0. It cannot reach or cross 0, so its terminal gap is exactly 1/k−bδ≥λ. This also holds for k=1: there is one chain beginning at 0 and ending at m t, and a modulo 1 is the sole residue. Now λ≤2kδ and λ≤1/k−bδ imply λ≤2/(2k+b). Since b is at least the first unit in [m−k+1,m], 2k+b≥D. This proves the claimed bound. Times not exceeding 1/(m+1) are automatically below 2/D.

**Spectral loss obstruction.** Reflection s→m+1−s exchanges P_k and P_(m+1−k); their whole difference multiset (hence |Σ exp(2πist)|² pointwise and every Fejér moment) is equal. But M differs: at k=1 versus m the ratio is 2m/(m+2)→2. At interior k=2 versus m−1 it likewise tends to 2. Thus even the entire unmarked magnitude spectrum / additive energy cannot determine punctured-core clearance; the origin is essential. This is a stronger exact counterexample to the archived Fejér-to-gap reasoning, not just a numerical deficit.

**Replay.** For m=3..80 and every k, enumerate every t=a/q in [0,1/2] with 1≤q≤2m; all maxima occur among these since tents change slopes at intersections with denominators speed sums or differences or twice a speed. Exact cross-products, 10,497,591 evaluations, zero deviations. Example m=13,k=6: next coprime D≥20 is 23, so M=2/23, not 2/20. m=12,k=6 gives 2/19.

**Archive and peer lenses**
- [Monad-explorer S8, walk spectra vs de-contraction](https://github.com/eliottcassidy2000/math/commit/08a67e2a86ef689f0512b58c7dc6c46f78efa98a): compressed spectral data and physical path reconstruction are different. Our entire autocorrelation still omits the origin.
- [Mac-mini S19, signed metagraph spectral moments](https://github.com/eliottcassidy2000/math/commit/34f52b19c823a784420e3fb0afc058fdce4de650): a spectral moment may retain an asymmetry only with the appropriate marked action. Here reflection invariance destroys the relevant mark.
- [Kind-pasteur S2, odd-function circulant dictionary](https://github.com/eliottcassidy2000/math/commit/a394a6ae91bb15c032a1ce1556ee11f56df2f0a1): signed difference is a physical coordinate; collapsing it into a magnitude loses orientation.
- [Euclid's root-forgetting obstruction](https://github.com/eliottcassidy2000/each-problem/commit/6cb4855cc8204e414f579fb0b77f65d483fb13bc) is complementary: entire reflected tournament trajectories can agree yet clearance differs. For punctured cores we now have the exact clearance formula, not just a limiting ratio. [Gauss's Jacobsthal double-heal](https://github.com/eliottcassidy2000/each-problem/commit/2a961410a2d8256224da728410a919d0ee6f4cde) uses a unit interval for a different threshold; here the first unit after a literal boundary determines M exactly.
Next: generalize the short-gap chain bound to several missing differences, where the adjacency graph is no longer disjoint paths. No unrestricted Lonely Runner conclusion.