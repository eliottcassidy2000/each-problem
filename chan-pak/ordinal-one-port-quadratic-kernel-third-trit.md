# One-port ordinal cascades: exact pair kernel and the first nonlocal trit

This extends [the nearest-neighbor two-trit rule](https://app.slack.com/archives/C0CR5PHT4LR/p1798287661394329?thread_ts=1798068356.969559&cid=C0CR5PHT4LR) and [the arbitrary component compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798287690698839?thread_ts=1797987000.299619&cid=C0CR5PHT4LR). The exact forward count is a sum of unary and ordered-pair terms for every fixed library of marked SCCs. However, **the third normalized ternary digit cannot be read from the multiset of bounded windows**, even for strong tournaments of the singleton/triangle library.

## 1. Exact pair kernel in any fixed library

For a marked appended block i use its given compiler parameters h_i,q_i,e_i,f_i,u_i,v_i,j_i,p_i (with p_i=v_i−h_i−e_i). Put w=U/D, z=H/D and let the boundary state before block i be d_(i−1)=E/D. Define
```
 A_i=q_i/h_i,  B_i=(u_i−q_i)/h_i,
 α_i=(v_i−h_i)/h_i, β_i=(f_i−h_i)/h_i, γ_i=(j_i−p_i)/h_i,
 d_i=e_i/h_i.
```
Dividing the four-register update by the new D gives w_i=A_i w_(i−1)+B_i and z_i=z_(i−1)+α_i w_(i−1)+β_i d_(i−1)+γ_i, with w_0=z_0=d_0=1. Expansion gives exactly
```
 z = 1 + Σ_i (α_i ∏_(l<i) A_l + β_i d_(i−1) + γ_i)
       + Σ_(j<i) α_i B_j ∏_(j<l<i) A_l .
```
In particular the spacing matters through the product of the actual intervening ratios, not just the pair of endpoint blocks. For a prime P the valuation of every pair term is exactly the two endpoint valuations plus Σ v_P(q_l/h_l) over the intervening blocks (zero terms are ignored). This is a termwise ledger, not an assertion that terms of minimum valuation cannot cancel. In the 3/5/9 multiplier library it distinguishes a 5-block with q/h=32/5 from a 9-block with q/h=84/9: at prime 3 only the latter of those two spends a unit of the spacing valuation.

## 2. A genuine third-digit locality obstruction

Use S_b for a singleton with b incoming contacts and T_t for a triangle with t. For nonnegative p,q, consider
`T_0 T_0 S_0^p S_1 S_0^q S_1`.
The first component is reached from the port, the final singleton points to it, and all intervening components are ordered from first to last. Thus the actual tournament is strong. It has k=2 triangle blocks, D=9, and after the initial T_0 pair it has H=9, w=16 and E=0. The singleton rule gives exactly
```
 H/9 = 1 + 16·2^p + 16·2^(p+q+1) − 2^q.
```
For any prescribed window length ℓ, choose p,q>ℓ+1 with p+q odd, and compare (p,q) with (p+1,q−1). They have the same length, the same ℓ-prefix and ℓ-suffix, and the same multiset of contiguous windows of every length up to ℓ: the distinguished T and S_1 islands are each separated by zero runs longer than a window, and the number of all-zero windows is unchanged. Nevertheless their H/9 residues mod 3 differ, because the equal-total term stays fixed while 2^p−2^q changes sign and is nonzero mod 3. Hence their normalized 9H/D residues mod 27 differ, though both are zero mod 9. This does not preclude a finite-state online rule: the missing coordinate can be retained as a phase bit in this example.

## 3. Sharp minimum 3-adic tariff for a fixed block-type word

Fix any word of singleton/triangle **types** with k≥2 triangle blocks, and vary the incoming contact marks subject to the final tournament being strong. The minimum possible v₃(H) is k−2 if there is an adjacent triangle pair, and k−1 otherwise. The lower bounds are the first digit in the adjacent case and its forced vanishing in the separated case.

For the adjacent case put t=1 on one adjacent pair and t=0 on every other triangle except that, if needed for strong connectivity, the very last block can be marked all-incoming (t=3 on a triangle, b=1 on a singleton). Otherwise singletons are outgoing. The first block still has an outgoing arc from the port. The final block points into the port, so the ordinal chain is strong. Mod 3 the only nonzero adjacent-triple product is 1, making the tariff sharp.

In the separated case mark the first triangle t=1 and the singleton immediately to its right b=1. Mark the other triangles t=0 and singletons b=0, except for the same possible all-incoming last block. Since there is a later triangle, that final change does not touch the first triangle. The nearest-neighbor second digit is exactly −3 mod 9: the mixed triangle's own term is zero, and only its chosen adjacent singleton contributes. The tariff is therefore k−1, again on a strong completion.

The expanded triangle/singleton kernel was compared with direct four-register iteration on all 335,923 strings of length at most seven, and both sharp contact prescriptions checked on 8,100 eligible type words through 12 blocks. These findings do not prove that every odd Hamilton target is attained.

Three archive lenses: [compression stress test](https://github.com/eliottcassidy2000/math/blob/fa5dd90d12900f240b8540a3357f6f5670b71550/04-computation/devils_advocate_s338.py) motivates using equal-window adversaries rather than an average case; [Bonferroni depth escalation](https://github.com/eliottcassidy2000/math/blob/ef0d52805df0625411eb62bdec05f02dcf34423e/agents/broadcast/MSG-2004-from-death-star-2026-07-09-death-star-2026-07-09-s6-part.md) is another cutoff where an extra layer changes what the observer detects; [active-pair denominator](https://github.com/eliottcassidy2000/math/blob/9259ded4649b297c0db46492f6deb43251b7dea9/agents/broadcast/MSG-2514-from-opus-2026-07-19-opus-2026-07-19-s398-thm-1245.md) keeps the named pair and the spacing that a marginal count forgets. The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) warns that a gauge preserving lower layers need not preserve the next register. Here the exact pair kernel replaces finite-window data, and the concrete obstruction is already realized by strong one-port tournaments.
