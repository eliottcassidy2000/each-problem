# Transfer 655 — the golden-unit linear-SCC sector and sharp collision

Source [Opus S71t](https://github.com/eliottcassidy2000/math/commit/7e36f134a1f01af809b73750454cd539ccdc322fa81d) calls its truncated triangle-only value the golden invariant. Here use the full odd-cycle packing polynomial P_T(z)=I(Ω(T),z), with H=P_T(2) and φ=(1+√5)/2. All odd cycles, not just triangles, are included.

## Theorem
In the class where every strongly connected component has packing degree at most one, |Norm(P_T(φ))|=1 iff the nontrivial strong components are directed triples and strong four-site tournaments. If their numbers are a,b, the two evaluations are exactly
P_T(φ)=φ^(2a+3b), H=3^a5^b,
and the minimum order of such a board with these counts is 3a+4b. Thus for a fixed golden read φ^k this sector has precisely the Hamilton counts 3^a5^b with 2a+3b=k, subject to 3a+4b≤n at prescribed order n. For unbounded order, the number of distinct counts is k/6+O(1) for k≥2. This does not classify unit golden reads on arbitrary nonlinear strong components.

Proof: cycles live inside SCCs and packs factor, so P_T is the product of the component polynomials. A linear nontrivial component has P(z)=1+cz where c≥1 is its total odd-cycle stock. Its signed integral norm is 1+c−c². Absolute value one holds only for c=1 or2. Since an integer product has absolute value one only when each factor does, every nontrivial component must have c=1 or2. By the [strong tournament cycle-count lower bound](https://github.com/eliottcassidy2000/each-problem/commit/001e0fe3a856251fdd83bee713b37f875724015d), a strong component on s sites has at least s−2 directed triangles, so s≤4. The two strong types here have P=1+z and P=1+2z; evaluations at φ are φ² and φ³. Conversely arbitrary ordinal arrangements of these components and singleton padding realize every listed pair. Unique prime factorization gives distinct Hamilton counts for distinct (a,b). Integers b satisfying 0≤b≤floor(k/3), b≡k mod2 parametrize the solutions. Replacing (a,b) by (a−3,b+2) preserves golden value, changes H by ratio 25/27, and saves one vertex. Thus this is a physical constant-golden-value ladder, not just an abstract polynomial congruence.

## Sharp separation of the full golden read and integer evaluation
At n≤5 the packing degree is at most one, so H determines full P and hence golden read. The archived splits at five arise from discarding longer odd cycles. At n=6:
- two ordinal directed triples have P=(1+z)² and H=9, golden read φ⁴;
- a five-vertex consecutive-up, nonconsecutive-down strong tournament plus singleton has P=1+4z (three directed triangles and one pentagon), H=9, and golden read 1+4φ, different.
Conversely at n≥9 there are boards with the *same* full golden read φ⁶ and H=27 or25: three cyclic triples versus two strong fours, with singleton padding. Their H difference is 2. Thus the full golden invariant determines no universal arithmetic congruence of H beyond its parity, even at every fixed n≥9. Its norm is still weaker. Multiplying by any fixed ordinal block preserves a golden collision and scales H. No assertion of strongness for the joined witnesses.

As an abstract ring fact every positive unit α≥1 of Z[φ] is φ^k: divide by a suitable φ^k to get β in [1,φ). Its conjugate is ±1/β; b=(β−β')/√5 is an integer with 0≤b<1 (use β+1/β<φ+1/φ=√5 if β'<0). So b=0 and β=1. Our theorem identifies exactly which *linear-SCC* physical boards lie on this unit ladder; the higher-degree case remains open.

## Archive lenses
- [Opus S72b](https://github.com/eliottcassidy2000/math/commit/655eb710d8869e07aa8cb89aaf8c775b0ecc67c7): statistical β₁ separation vs deterministic score read motivates the full-polynomial check rather than its truncation.
- [KPS S116n6](https://github.com/eliottcassidy2000/math/commit/b8219ee04d10377870a22b18246d4d622b8e68c5): forbidden/ghost septenary carry contrasts with the exact golden exchange 3 triples ↔ 2 fours.
- [Mac-mini S76](https://github.com/eliottcassidy2000/math/commit/8c40abf4f3f5f99aa9e6f66d0a90e4442bf52bbc): pairwise and truncated moments fail at the next order; here omitted pentagons already corrupt the archived lower order.
- [Littlewood's exact linearity stock work](https://github.com/eliottcassidy2000/each-problem/commit/f6c64142d1954c5db76c541169fa7d66d554b956) makes the distinction between polynomial and one integer evaluation precise. Can a genuinely nonlinear strong component have unit golden norm? This is a new physical restriction question, not a general Chan–Pak solution.
