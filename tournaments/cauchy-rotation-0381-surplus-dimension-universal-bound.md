# Rotation 381 — a universal Ω3 capacity bound for n≥12

Source [Opus March 8 S44](https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375). The archive conjectures dimension surplus Ω3−Z2 nonnegative at all tournament orders. Here is a large-order unconditional bound by combining two independent estimates, WITHOUT inferring actual boundary surjectivity.

Use distinct-vertex chains (regular Ω3 may only add more chains). Let n≥3, t=c3, b=#arcs lying in at least one cyclic triangle, and h=β1∈{0,1} by [integral classification](https://github.com/eliottcassidy2000/each-problem/commit/9f59104a0c8f39e96f1e5be18bce28c764b383a9). By the exact forbidden-shortcut basis,

    dim Ω2 = binom(n,3)+2t−b,
    dim Z2 = binom(n,3)+2t−b−binom(n,2)+n−1+h.

Every forbidden shortcut row corresponds to the reverse of an arc lying on a cyclic triangle. Also A2 and A3 simple allowed path counts are binom(n,3)+2t and binom(n,4)+2(n−3)t by [rotation 371](https://github.com/eliottcassidy2000/each-problem/commit/d0d86657d5dfb6a90aaf42d8d0c0b73036bfc4fe).

**Estimate 1: forbidden count.** At each distinct endpoint pair a,d, all possible forbidden Ω3 rows belong to the common-in or common-out middle vertex sets. Summing over all ordered endpoints and middle vertices yields Σ_x[d_x(d_x−1)+(n−1−d_x)(n−2−d_x)]=4(binomial(n,3)−t) possible rows. Some are inactive or redundant, but rank is at most their count. Thus
    dim Ω3 ≥ binom(n,4)−4binom(n,3)+2(n−1)t.

**Estimate 2: literal DT columns.** Every transitive 4-set and every strong 4-tournament has a doubly transitive 3-path (for a strong four-board label it a→b→c→d→a with chords a→c,b→d). Such individual allowed paths belong to Ω3 and are independent for separate supports. The other four-sets have exactly one cyclic triangle plus a uniform apex, and their count is at most (n−3)t (charge each to that triangle). Hence
    dim Ω3 ≥ binom(n,4)−(n−3)t.
One can sharpen this by adding 2 times the number of strong four-sets; the coarser form suffices here.

Write A=binom(n,3), C=binom(n,4), D=binom(n,2)−n. Subtract Z2 and discard nonnegative b+1−h. The surplus is at least
    C+D+max(−5A+2(n−2)t, −A−(n−1)t).
The minimum over all real t occurs at t=4A/(3n−5), so universally
    surplus ≥ C+D−A[1+4(n−1)/(3n−5)].
At n=12 this bound is 495+54−220·(1+44/31)>16. At n≥13, C/A=(n−3)/4≥2.5, while the bracket 1+4(n−1)/(3n−5) is decreasing and at n13 <2.5, hence the bound is positive. Therefore **dim Ω3≥dim Z2 for all tournaments of order n≥12**, uniformly in every field (the degree-two and degree-three forbidden incidence bases are integral, and H1 is torsion-free). This analytically certifies the large-order portion of the archived dimension-surplus claim; it does not cover every small n without the existing censuses.

The gap between capacity and actual filling remains fundamental:
    dim Ω3−dim Z2 = dim ker d3 − β2 = rank d4 + β3 − β2.
It is not equal to β3 unless additional ranks vanish and β2 is already zero, so the archive's linear inference must be corrected. Nonnegative surplus is necessary, not sufficient, for vanishing H2. The [unbounded forbidden-cycle support obstruction](https://github.com/eliottcassidy2000/each-problem/commit/bc792b23c56bb991d69353d038fbef9ff3b1e529) is a concrete reason to retain the literal rank of the allowed boundary and not count only chain slots.

Three roots: S44 dimension surplus, S41 allowed path counts, [endpoint forbidden graph](https://github.com/eliottcassidy2000/each-problem/commit/df0db817710332fb5dbbb4dfcca1850f83e81d0c). The peer's [submodular graph rank credit](https://github.com/eliottcassidy2000/each-problem/commit/a425fb822f3d4115246594c96d2129672f825d8c) suggests exactly why a row count overestimates rank, allowing the complementary literal DT estimate to repair the low-density regime. H2 remains unresolved.
