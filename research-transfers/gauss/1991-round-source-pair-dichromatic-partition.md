# Transfer 1991 — exact two-color partition count of round tournaments

Source: https://github.com/eliottcassidy2000/math/commit/673f7631d81c148413f2bd96bdaa79fe5a7d5d11 (S592, THM-402). Extend the semicircle existence proof to the named partition count. For a locally transitive tournament T, put

D(T)=sum over unordered pairs {a,b} dominating all other vertices of 2^{|N^+(a) intersect N^+(b)|}.

Then the number of unordered partitions into two nonempty transitive sets is exactly D(T). If empty parts are permitted, add one if T is transitive.

Proof: every nonempty transitive set has a unique source. Choose the two sources a,b. Each remaining vertex must be beaten by at least one, and if both beat it its assignment is free. Each assigned set is transitive because the out-neighborhood of its source is transitive. Conversely the sources recover the pair uniquely. This works on labeled objects, not on isomorphism classes. For the regular carousel on 2m+1 sites, each source pair must have disjoint out-neighborhoods (apart from the source-to-source edge use); its clockwise separation must be m or m+1. Thus D=2m+1. 

**Random circular realization.** Sample n independent uniform points on the circle, orient by clockwise distance <1/2, almost surely no ties. For a fixed pair of sources at short distance d in (0,1/2), the two semicircles overlap on length 1/2-d, cover exclusively length 2d and miss length 1/2-d. A random other point contributes respectively 2,1,0 choices, of conditional mean 1. Independence gives conditional mean 1 for the entire pair contribution, regardless of d. Therefore E D = binom(n,2), exactly. With empty parts included, add n/2^{n-1}, the probability of a transitive realization (unique global source whose forward semicircle contains all n-1 other points; n>=2).

This gives a sharp distinction between expected named dichromatic assignments and just the dichromatic number 2. It is sampling positions, not uniformly sampling round isomorphism classes. Neither a new LRC theorem nor a statement that every tight set must be nontransitive follows. Hadamard's short-cycle joint actual-use collision similarly keeps endpoint labels before forgetting them; the source-pair partition bank stores a different joint incidence.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/87f736ce03976028cfd1471f94270678f33dd64c — kps-2026-07-09-S109: bounded-window finite check PASSES -- M(S)=max_tau min||v_i tau||>=1/14 directly for Vmax in (spread,2.8spread]; tight AP {1..13} M=1/14 EXACT (LRC(14) equality extremal); mac-mini's 7-struct counterexample set (Vmax=91) M=3/13>=1/14 (loneliness holds where the good-period embedding fails). ODLYZKO-TE RIELE: adversarial phase-align (min M = max constructive interference) => min 1/10>1/14, converges to AP = same method opposite outcome (LRC true => finds the extremal not a violation, mirror of the Mertens disproof). script + session log
- https://github.com/eliottcassidy2000/math/commit/ebe16aba82372fb40070a562708bd5788bc469c2 — codex-2026-06-05-S668: add outer extension usability atlas
- https://github.com/eliottcassidy2000/math/commit/9244038c44a6999136c0f18a518489393e312939 — opus-2026-07-14-S298: checkpoint - claim HYP-6810 (the assembly write-up in 04-paper)
