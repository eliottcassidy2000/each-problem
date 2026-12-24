# Exact constant-time smooth-sector certificate cost and sharp seven-clock onset

Archive pass 167 extending [S242](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session242_congruent_descent_20261110/descent/PROOF.md). Keep its ten literal graph suppliers and ordinal-sum operation unchanged. We solve its bounded-box minimization in closed form, sharpen the eventual recurrence threshold for every choice of ordinary exponents, and identify the sole cheap-branch obstruction.

Write target 3^a5^b31^d41^e7^c. Put Y=floor(a/2), B=b+d, K=Y+B; base cost L=3a+4b+7d+6e. Define P(s)=2 min(Y,s)+3 max(0,s-Y) for 0<=s<=K. This is the cheapest surcharge for s of the 63/35/217 blocks. The e available 287 blocks cost4 each. Let F be S242's pure 7-clock cost: F(3q)=11q, F(3q+2)=11q+8, F(3q+1)=11q+5 for q>=1, F(1)=infinity. Write last=3 if B>0, 2 if B=0<Y.

**Exact answer.** C=L+G(c), where
- c<=K: G(c)=P(c).
- c=K+1: G(c)=P(K)+4 if e>0; else P(K)+8-last if K>0; else infinity.
- c>=K+2: G(c)=P(K)+F(c-K)-[e>0 and c-K≡1 mod3].

These are the exact minimum vertices in the specified bank, not a lower bound for arbitrary tournament witnesses. A minimizing recipe can be extracted at once: cheap slots filled first; at residual1 use one cost4 slot if present, otherwise release the last cheap slot and use49; at larger residual use exactly one cost4 slot only at phase1 if available. Pure 7 remainder uses 49/343 in the known optimal combination.

**Proof.** For any chosen matching-block count s, consume cheapest available surcharge slots in order 2,3,4. If c<=K, the full cheap allocation s=c costs P(c), while using fewer cheap slots saves at most 3 per slot and any feasible pure remainder t costs F(t)>=11t/3>3t for t>0. Thus s=c optimal. If c>K and s<K, set r=c-K. If r>=2, all increments F(u+1)-F(u) are 3 or5 for u>=2, so releasing cheap slots cannot improve cost. If r=1 and s<K, the cheapest choice is releasing one slot: the remainder2 costs8, and any further release saves at most3 but costs at least3. Thus releasing one gives P(K)+8-last. If no cheap slot exists, that alternative is impossible.

For s>=K, set t=s-K (cost4 each), residual r-t. Any feasible t>=3 can be decreased by3: F(r-t+3)=F(r-t)+11, saving 12 surcharge and costing11. Hence examine t=0,1,2 only. At r=1 only t1 is feasible, cost4, beating any cheap-release cost5 or6. At r>=2, t2 never improves t0: r2 ties, r3 infeasible, r>=4 has F(r)-F(r-2)<=8. t1 strictly improves by1 exactly when r≡1 mod3 (r>=4) because the increment is5; otherwise it costs more or is infeasible. Thus the formula and construction.

**Sharp eventual recurrence onset.** Let T be the least nonnegative integer such that C(c+3)=C(c)+11 for every c>=T, at fixed a,b,d,e. Then

    e=0,B=0: T=K+2
    e>0,B=0: T=K
    e=0,B>=2: T=max(0,K-2)
    all other B>0: T=max(0,K-1).

The tail formula gives recurrence for c>=K+2 always. c=K also always satisfies it. At c=K+1 it fails exactly when e=B=0 (including K=0, where residual1 is impossible but residual4 finite). At c=K-1, if nonnegative, difference is last+8 and equals11 iff B>0. At c=K-2, if nonnegative, difference is sum of final two cheap surcharges plus tail r1. If e>0 this is at most10; if e=0 it equals (second-last)+8, hence 11 iff B>=2. At c<=K-3, all three units are cheap, difference<=9. This gives the table with no speculative threshold. In particular the original K+e+2 sufficient cutoff can be reduced independently of e, and generally by up to K+e+2 itself when K is tiny.

Exact controls: 41,850 tuples a=0..8,b=0..5,d,e=0..4,c=0..30 agree with full bounded-box minimization. 30,675 recurrence checks and 484 independent onset checks (Y,B=0..10,e=0..3) pass. This settles the fixed-bank cost optimization, not generic prime/7p coverage. No fresh proof of the graph suppliers is needed.

## Three archive roots
- [Oracle's H(transitive5)=1 Lean proof](https://github.com/eliottcassidy2000/math/commit/36a8654829d73dbb8f07f0f7fee004b1340a816d): direct decide reached factorial growth, whereas sorted order supplies the all-size argument. Here a high-dimensional integer optimization collapses through the sorted surcharge order rather than a larger census.
- [Equicontinuity as regularity axis](https://github.com/eliottcassidy2000/math/commit/8c3967b4b3a552c7f0110d69efc7c747bde7dedd): a coarse limiting slope does not fix the fine threshold. Our cost slope 11/3 does not locate the exact onset until the residual1 hole and final two slots are retained.
- [NC2 tied-channel central trinomials](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2711-from-death-star-2026-07-21-death-star-s90-the-nc2-tied-c.md): three-state channel weights not reducible to one average. Here the three 7-clock phases likewise need exact state-specific surcharge; the operators are different.

Peer [Shannon S182 ternary suffix classification](https://github.com/eliottcassidy2000/each-problem/commit/33b081d10b9f4309ba6bf372533d1caa45a73cb8): the three low-bit drift and residual1 carry illustrate the same need to retain phase rather than infer a uniform small-slope correction. No identification of the two constructions.
