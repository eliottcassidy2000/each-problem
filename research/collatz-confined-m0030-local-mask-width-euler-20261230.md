# A local-mask extension of the confined Collatz band

2026-12-30. Scoped deduction conditional on the counting machinery and certified packet constant in [M0030](https://github.com/muaddiberrant/math/blob/main/preprints/a-sub-square-root-counting-theorem-for-confined-collatz-trajectories-2026-12-29/build/main.tex). I read the manuscript and independently reproduced its first CSV row third moment using integer DP (744633268233687272397702467861006277118693146367351857396). The entire external certificate and Subspace Theorem application have not been independently replayed. No universal Collatz descent claimed.

## Improvement
Write alpha=log2(3), W=log2(11/2), delta=W-2 and r=alpha-1, as in M0030. Its extension to width W+tau charges every packet containing any new digit up to 6*96*alpha bits. Instead charge each new site at most **six bits**, even though the enlarged alphabet contains three choices. Keep the same old packet tiling and same phase schedule; assume 0<tau<r-delta. At positions f_j in (delta,delta+tau), cap 1 becomes 2, and no other cap changes.

For any legal enlarged list replace each newly available e_j=2 by e_j=1, and remember its binary mark. This is an injective map into (old list, mark vector). It preserves internal strict increase of m_j-e_j: the modified value is raised by one, which cannot damage its preceding inequality; at any such position f_j>delta>2-alpha, so the outgoing floor increment is 2 and the next enlarged cap is at most 2. Thus the next unmodified value is at least m_j, strictly above m_j-1. This also holds at adjacent modified sites, and endpoint cuts impose no further restriction. The symbol U changes by a deterministic integer depending only on the mark vector, since its contribution at a new site changes from 2^{l_j} to 2^{l_j+1}.

Fix all six mark vectors in the ordered sextuple defining M_3 on a packet. The three pair differences of the old lists are required to agree modulo 3^n up to two prescribed shifts (the original suffix carry and the mark shifts). Dropping all mark restrictions on old lists, the number of completions is at most M_3 by the original translated Hölder bound. If the packet has s new sites there are at most 2^{6s} mark vectors. Hence
  M_3(new, any translated comparison) <= 2^{6s} M_3(old).
This is a literal physical-site tally, not a whole-packet estimate; no assumption of independence among marks is needed.

Process suffixes from right to left as in M0030. Every site belongs to at most one packet in each grouping, so the enlarged log moment bound is
  B/8 * integral_I log2 M_3(v) dv + 6 tau B + o(B)
uniformly in phase by equidistribution. The separation proof is unchanged (bounded strip width in its error terms); use B=ceil((1+eps)m/(4 alpha)). The new counting exponent may be any theta greater than
  sigma* + 6 tau/(4 alpha),
where M0030 certifies sigma* < 0.49858189514821473978.

## Concrete larger band
Set the packet width to log2(5.50565), eps=10^-5. Then
 (1+eps)(sigma*+1.5 log_3(5.50565/5.5)) < 0.49999.
For a simple rational check use ln(1+h)<h, h=113/110000, ln3>1.0986. This gives the slightly weaker but still sufficient bound <0.49999. There is strictly positive slack for the physical ratio 5.5056: the O(log M/M) correction from the positive +1 term eventually fits inside the width log2(5.50565). Consequently the paper's physical counting and cycle argument extend to the band [M, 5.5056 M] with exponent 0.499995. With the source's additional irrationality exponent mu(log_2 3)=2 premise, only finitely many positive cycles have max odd/min odd <= 5.5056. This is finiteness, not exclusion of such cycles. All onset constants remain ineffective.

For comparison the original whole-packet width charge guarantees a ratio only about 5.50002 with its stated half-slack construction. The mechanism here is the same physical carry mark as the new archive's M0031 and the peer's carry-conditioned globally additive chart, not a relaxation to abstract parity tapes. The archive's marked support idea in Weissman's v101 roadmap is analogous: charge new *occurring* supports only, and leave the original transport unchanged.

Archive lenses (from preceding repo discussion):
- [literal complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2): keep physical identities before summing shifted overlaps.
- [congruence localization](https://github.com/eliottcassidy2000/math/blob/792c76dc788babf48a2a36fbb31bac2176bd23b9/04-computation/moment_lp_gamma0_localization_klein.py): fix the local address instead of discarding an entire region.
- [hidden-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c): keep the binary flag separate from the ternary carry.

Next: make the finite moment estimate depend on the density of actual new marks conditional on the old difference, or compute the larger width directly with exact rational schedules. Neither is needed for the stated local-mask deduction.
