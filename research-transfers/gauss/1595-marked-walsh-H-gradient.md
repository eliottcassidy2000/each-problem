# Transfer 1595 — exact geometric dependence of the squared H-gradient

Archive https://github.com/eliottcassidy2000/math/commit/3ac3e2a1078ad414d7623b2b7005b2422c084049 (KPS May29 S3). Its fixed-path empirical structured projection defects distinguish H and score movement. Here is an all-order analytic separation in the uniform labelled tournament model (not fixed path).

Let f=H/(n!/2^(n−1)) and D be a deterministic arc flip mask. On independent skew signs, the Walsh coefficient of edge set F in f is zero unless F is a disjoint collection of nonempty undirected paths, EACH of even edge-length. Reason: a permutation can contain F as adjacent edges only if F is such a linear forest; every component is a run. Contract its r runs to blocks; reverse a run of odd edge length to cancel its contribution. For total e=|F| and r nonempty runs all even, the magnitude is 2^r (n−e)!/n!; both orientations give the same sign and remaining blocks are arbitrary. Hence the full exact read is
  E[(f(T^D)−f(T))²] = 4 Σ_{even-run F: |F∩D| odd} 4^r [(n−|F|)!/n!]².
It depends on the marked intersections with each even-run forest, not just on distance |D| or score change.

In particular the degree-two contribution alone is
  16/[n²(n−1)²] · Σ_v d_D(v)(n−1−d_D(v)),
because odd overlap of a 2-edge path means choosing one flipped and one unflipped edge sharing the center. This is an exact nonnegative lower bound. By contrast for centered score vector s, each Δs_v=−2Σ_{w:vw∈D} sign(v,w), so E||Δs||²=8|D|, irrespective of mask geometry. Two-edge adjacent and disjoint masks thus have identical mean squared score displacement, whereas their leading H-Walsh energies differ by 32/[n²(n−1)²]. The full H-energy likewise differs already on four sites: exhaustive values [n, adjacent H-energy, disjoint H-energy] (unnormalized H) are [[4,6,8],[5,24.75,28.5],[6,146.25,161]]. These are exact rational averages over all 2^C(n,2) labelled tournaments.
This is a literal gradient law, not a proposed proxy for quotient defects. Uniform fixed-path weighting is a different distribution and needs a new argument. The named even-run intersection is analogous to the peer's ordered two-fugacity decoration, where equal scalar totals miss interaction.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/15d81e0287592f9349b093a431810fc344e605f1 — mac-mini-2026-06-28-S75e: the cap is a totally-real CYCLOTOMIC quantity in Q(cos2pi/7) (HYP-3235) -- conductor 7^{1,2} in the binding rows cap_8/cap_9 (disc=49); the Fejer magic fn F_7=(de Moivre cubic)^2 is the totally-positive cyclotomic SQUARE (=> Bochner positivity, even half SOS); n=14's TWO heads (7-cap=Q(cos2pi/7) + 3-witness=2n-1=27=3^3 ramification HYP-2436), both depth 3; converges kps S31ar; NOT a proof
- https://github.com/eliottcassidy2000/math/commit/ed680d1cac49999ca588dbe16e7e71f30bbf87e3 — oracle-2026-06-01-S521o: permutohedron geometry of LRC + n=14 attempt (HYP-2001)
- https://github.com/eliottcassidy2000/math/commit/8f12b47148fbf77c84e5a74516c16a345123538b — opus-2026-03-14-S89c: session close — THM-215 A000255, CV² n=7, Gauss spectral
