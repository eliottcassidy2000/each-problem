# Mod27 H-context reset: curvature survives in the full jet, not in the contextual quotient (S254)

Source [S254 padding normal forms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session254_four_frontiers_20261111/chan_pak/PROOF.md) correctly proves the curvature obstruction for the full unweighted path-colour jet. Use [S253 weighted-context theorem](https://github.com/eliottcassidy2000/each-problem/commit/da6a4adf9d86aba8d18318ca94dba5fec2823803) instead when only actual enclosing Hamilton counts are requested. A different legal padding kills the apparent curvature obstruction at mod27.

## Exact stable interface

Let Q be the path-colour polynomial, H=Q(1), n order, eps=n mod2. After at least three ordinal singleton paddings Q(t) is divisible by t³ and Q(-t)=(-1)^eps Q(t). At every multiple of3 it vanishes modulo27. Write P=Q(2) mod27, D=Q'(1), E=Q^[2](1). Then

P=(-1)^eps (H−3D+9E) mod27.

The full contextual jet at modulus27 is F1,F2,F3 mod27 and F4,F5 mod9; higher terms are invisible by the second factorial. F1=H, F2=P−2H, F3=−3P+3H. Mod9, Q(4)=H+3D, Q(5)=(-1)^eps(H−6D); Q(0),Q(3) vanish. Given H,P and eps one recovers D mod3 and hence F4,F5 mod9. Therefore **for fixed parity after stable padding, contextual equivalence is exactly (H,P) mod27**, without needing E separately. Necessity follows from identity and the literal two-ear H+Q(2). No requirement that H be a unit.

For a 3-unit source, choose r>=3 with prescribed parity n+r=eps and 2^r Q(2)=(-1)^eps H mod27. The right ratio is a unit (Q(2) ≡ (-1)^n H mod3), and 2 generates (Z/27)^* with order18. The exponent solving it has exactly the required parity. Choose its representative in3..20. Thus ANY two equal-H unit sources can be made H-context equivalent modulo27 by count-preserving ordinal padding. They need not, and in general cannot, become equal in the full unweighted jet. This reconciles the genuine S254 curvature invariant with the extra factorial's loss of sensitivity.

Concrete H37 pair: archived Q_A=t^6+14t^4+22t², Q_B=t^6+12t^4+24t² have Q(2)=376,352. With even chosen parity, add14 sinks to A and6 to B. Both have H=37 and P=10 mod27; ALL enclosing H reads now agree, despite curvature K_A=2,K_B=0. Archived full-jet normalization uses20 and6, which preserves the curvature distinction. No arc reversal is required for the weaker H-context repair.

## Nonunit sources

If 3 divides H, then 3 divides Q(2). For fixed prescribed parity, stable padding orbits for P are classified by v=min(v3(Q(2)),3), and, if v<3, the residue of 3^(-v) Q(2) modulo3 with the sign adjustment (-1)^(eps−n). Indeed even exponent increments multiply by 4, which generates the units equal1 mod3 at every ternary modulus. Normalize P to 0 if v=3, else 3^v times the adjusted unit residue in {1,2}. Every such target is reached with r>=3 and r<=8 (period at most6), and the complete stable H-context invariant for fixed parity is then H and this normalized P. Here the word "stable" means after the three-padding bound; adding further filters cannot repair different valuation/residue orbits. Thus unrestricted unit-free scalar normalization is false, but the exact obstruction is one cyclic unit orbit on P.

Actual H141 source from [alternate141](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/chanpak_five_core_bridges_20261110/history/ALTERNATE141.md), rows (254,508,504,240,480,448,384,256,9). Literal subset DP gives H141 and Q(2)=5844, residue12. For even final parity r=5 yields normalized P=6, for odd final parity r=4 yields P=3. These are actual count-preserving paddings, not strong H141 replacements or ready-root repairs.

Exact control: all1458 formal H mod27,D mod9,E mod3,eps choices after zeroing the nonunit chart give a consistent weighted tuple (F1,F2,F3 mod27,F4,F5 mod9) for each H,P,eps. Finite evaluation of the explicit H37 and H141 records checked separately. The algebraic proof covers all sources. Distinct numerical outputs can remain enormous; no exact Chan–Pak target solution.

Three roots: THM-3166 ordinal Q multiplication, S251 physical source/compiler cost, alternate141 count-preserving vs count-excursion distinction. Compare Shannon S146's rational null sector: here a genuine full-jet coordinate is lost by physical contextual projection, not by reducing precision in the same observer. Next: analyze the mod81 contextual quotient and retain marked endpoint observables before attempting physical readiness.
