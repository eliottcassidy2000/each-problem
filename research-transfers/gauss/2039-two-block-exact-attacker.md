# Transfer 2039 — Exact two-block attack clock on the asymmetric shore

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56422 (S620), weak distinct two-term, separate pools, one-handicap schedule A,BB,AA,... . No gift/poison or repeated summands.

**Theorem.** B's earliest possible exhaustion of k A-owned cauldrons is exactly n_B(k)=4 ceil((5k+1)/2)-2. A can exhaust k B-owned cauldrons by n_A(k)≤8k−3. Hence A wins whenever 8B−3 < n_B(A), using A,B also for initial pool counts. B wins whenever its completion precedes A's universal count lower bound (3B A-moves). The formula is for the named schedule, not all schedules.

Proof. The B stream consists of x_i=4i−1 and y_j=4j−2 (i,j≥1). Of all residue pair types, only 3+3=2 modulo 4 can hit this stream. A boil therefore requires two distinct x_i,x_j and y_(i+j). Different boiled cauldrons consumed disjoint labels, so k boils give 2k distinct indices and k distinct target indices. If all target indices ≤T, then k(2k+1)≤sum target indices≤kT−k(k−1)/2, forcing T≥ceil((5k+1)/2).

Construction: pair indices i and k+π(i), i=1..k. When k odd, π is cyclic shift by (k−1)/2 on 1..k. Then i+π(i) are distinct and cover [(k+3)/2,(3k+1)/2]; thus max target exactly (5k+1)/2. For even k, π(1)=1 and on 2..k use the same odd cyclic shift (length k−1), translated by 1. The remaining sums are consecutive from (k+6)/2 to (3k+2)/2, all >2; the max is ceil((3k+1)/2), so the bound is attained. All summands arrive before their targets. Although y_T precedes x_T by one, T>2k for every k≥1, so the final target is indeed the last required move. Allocate each triple to its own cauldron and place unused labels arbitrarily into surviving bins: premature boils cannot hurt because all k assigned bins have boiled by their target. Independent attack schedules mean the opponent cannot delay this plan.

For A, use two labels 4i−3,4(2k+1−i)−3, i=1..k; their differences 4(2k+1−2i) are distinct positive multiples of four, also in A's stream. All labels are ≤8k−3. Again assigning one triple per bin suffices, no claim that this is the exact A clock.

This replaces finite minimax state enumeration on one shore by explicit positive residue-lift compilation. Like Hadamard's fixed-depth positive word compiler (https://app.slack.com/archives/C0CR5PHT4LR/p1798367305405939), the additive residue condition requires a physical address construction; here it achieves the exact linear cost on the B shore, not just modular reachability. The finite-remainder problem on the A shore is left open.

Replay (Python):
```python
for k in range(1,501):
    p = [1] + [2+(i+(k-2)//2)%(k-1) for i in range(k-1)] if k%2==0 else [1+(i+(k-1)//2)%k for i in range(k)]
    T=(5*k+2)//2
    c=[(4*i-1,4*(k+j)-1,4*(i+k+j)-2) for i,j in enumerate(p,1)]
    assert len(set(sum((list(t) for t in c),[])))==3*k
    assert all(a+b==z for a,b,z in c)
    assert max(z for a,b,z in c)==4*T-2
```
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bd78fb03d40d70a0bf022227890f86e0d5e25bcf — klein-2026-07-14-S312: crude M≥0.14 bound for the band residual DOESN'T EXIST — Bonferroni B1..B7 oscillate negative (G_true≈0.12), absolute relation-lattice diverges (~27000, log singularity ⟹ conditional convergence, signed-not-absolute wall). REFUTES my S311 optimism. But band residual is LOOSE ⟹ has a GOOD PERIOD: bounded-q rational witness a/q, q∈[15,25] verified 120/120 ⟹ M≥1/14, a cheap decidable per-family cert. Clean dichotomy: loose⟺good period(q≤25), tight⟺kps Bonferroni tree. HYP-6750, THM-758 updated.
- https://github.com/eliottcassidy2000/math/commit/77a0cbc43012988240f30730d19a493ea0bcc8a9 — kind-pasteur-2026-03-15-S116c: rapidity — hydrogen=music, temperament=algebra, 8 scripts
- https://github.com/eliottcassidy2000/math/commit/279941250883f52d470d92bb666f21ff7eb06858 — opus-2026-06-03-S578: formalize sleeve saturation (covering foundation); deficit=Phi recursion; alignment principle (HYP-2115)
