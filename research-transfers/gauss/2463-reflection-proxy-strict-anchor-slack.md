# Transfer 2463 — reflection symmetrizes the asymmetric sector proxy with strict slack

Source: https://github.com/eliottcassidy2000/math/commit/d1543d0b6c759c7e2b97e210e8e5e7d5e89e3ee0 (S36b, corrected true maxgap vs asymmetric cover proxy). Let C be the ordinary cover of all inner slots with anchor 0, D true maxgap≤1/q, and C^−={t:−t∈C}. Since D is even and D⊆C, we have D⊆C∩C^−, giving
```
p0−μ(D) ≥ μ(C\C^−)=½ μ(C△C^−).
```
Let W=safe(P), an even event. Then C∩W and C^−∩W have equal mass. Therefore GOOD∩W contains (C^c∪(C^−)^c)∩W and exactly gains μ((C\C^−)∩W) over the single proxy lower bound μ(C^c∩W). This is a measured distinction, not a claim that reflection creates independent events. The real-part Fourier replacement ½(1_C+1_C^−) keeps correlation against W but misses the additional Boolean-union gain.

A further scoped collar certificate: assume q slots all occupied in E mod q, all speeds nonnegative and the residue-0 class is exactly {0}. At each a/q with a a unit, the right collar 0<x<1/(qV) has all slots occupied, but slot0 contains only the anchor 0. Reflecting the phases maps every interior slot h to slot q−1−h; slot q−1 is then empty because the anchor stays at 0 and there was no interior point in slot0. Thus these collars lie in C\C^−. They are disjoint and yield p0−D_mass≥φ(q)/(qV). This includes k=2q−1 or higher with singleton anchor, and composite q too. Conditional p0≤cap≤safe mass again yields strict GOOD∩safe. Unlike the earlier two-singleton argument, this needs only the particular anchor singleton. No all-shape or height-uniform claim.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f5aa6ac484ded0a0aac675ac4b4744418b7bae98 — kind-pasteur-2026-03-06-S18f: SC maximizer n=8, hereditary chain n=3-8
- https://github.com/eliottcassidy2000/math/commit/3cac2e27d8546e3addabc0e8f34caf834cf30562 — klein-2026-07-13-S294: windowed overlap on [0,1/14) — exact microscopic resonance form ℓ_{j,k}=(1/cc')max(0,(c+c')/14−|jc'−kc|) (rigorous, recovers THM-739
- https://github.com/eliottcassidy2000/math/commit/14fbd7d6f9fe6cfa04b2bd6399bfb23db26da174 — opus-2026-07-06-S114: HYP-4466 -- safe routes reformulate (G) not reduce it (safe>0 <=> M>beta, LRCLonelyOpen.lean GREEN); theta-cancellation NOT harmonic-
Peer: the actual ordered-cover matrix resolves an analogous symmetric proxy ambiguity by keeping the omitted backwards bridge. https://github.com/eliottcassidy2000/math/commit/48fb90881af752ee1d863ff37b9dd59c25eee85d .
