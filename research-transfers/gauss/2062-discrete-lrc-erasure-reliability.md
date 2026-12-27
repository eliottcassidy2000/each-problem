# Transfer 2062 — Exact independent-erasure reliability of the discrete LRC channel

Source: https://github.com/eliottcassidy2000/math/commit/6a3cf7b07b33cc7bbba2d97375b2cd574f42c641 (S624, channel ledger). Extends transfer 2059's exact partition of the 2/C-grid failure event, rather than treating redundancy counts as independent probabilities. All statements concern discrete grid clocks only.

Let odd C≥5 and a fixed named speed bank S with n sites. Let Z be the set of C-multiples, U_r each antipodal unit-shell owner set, and D_p each nonzero multiple-of-C/p owner set for distinct primes p|C with C/p>1. The D_p and U_r are pairwise disjoint and disjoint from Z. Write z=|Z|, sizes u_r,d_p, O for remaining sites. A deletion set E releases some clock of denominator C iff Z⊆E and at least one whole U_r⊆E. It releases some proper denominator iff Z⊆E and at least one whole D_p⊆E. Reason: a proper denominator d<C has clearance ≥2/C whenever no retained speed is divisible by d; any proper d divides some maximal proper divisor C/p, so existence needs only one maximal proper divisor. A unit clock requires exactly the deletion of its inverse signed shell and Z.

**Exact minimum erasure budget:** z+min({u_r}∪{d_p}); all minimal repair sets are among the named Z∪U_r and Z∪D_p (discard supersets and duplicates). Missing owner categories have size0, correctly giving a zero additional cost.

**Independent erasures.** Delete each named speed with probability x, independently. The probability of a successful grid clock is exactly
x^z [1−Π_r(1−x^(u_r)) Π_p(1−x^(d_p))].
Conditioning on deletion of Z, the minimal channel events are independent because the owner categories are disjoint. This is an exact reliability factorization; the full histogram of all successful clocks retains additional divisor relations.

**Fixed erasure count.** The coefficient of t^k in
t^z [ (1+t)^(n−z) − (1+t)^O Π_r((1+t)^(u_r)−t^(u_r)) Π_p((1+t)^(d_p)−t^(d_p)) ]
is the number of k-site deletions releasing a grid clock. Divide by binom(n,k) for uniform k-deletion probability. For C=27 and AP1..13, V*={1..11,13,24}, and doubled AP, all three have 9 unit shells with exactly one owner, and the maximal proper divisor 9 has one owner. Thus exact independent-erasure success is 1−(1−x)^10, and fixed k is 1−binom(3,k)/binom(13,k). The extra mod3 tooth count of four does not mean four more minimal owners: mod3 release is a stronger nested event than mod9 release.

**Prime-power full histogram.** At C=p^e, conditioned on deletion of all Z, let T=max(0,highest p-adic valuation of any retained nonunit speed). Then Pr(T≤j)=x^{#nonzero-owner speeds divisible by p^(j+1) but not C}, for 0≤j≤e−1. All proper denominator clock counts add to Σ_(T<l<e)φ(p^l)=p^(e−1)−p^T. Unit clock count is twice the sum of independent indicators with probabilities x^(u_r), independent of T (disjoint sites). This gives a full convolution law; to uncondition, put probability 1−x^z at zero clocks and weight the conditional law by x^z. Works also when n=0 or a shell has zero owners; empty categories contribute a certain release. For a prime C, T=0 and proper sum zero.

This exact reliability law answers the archived channel jackknife with named ownership. Across multiple distinct C banks categories overlap and independence fails; it is not a continuous LRC proof. Compare the framed-card code's exact erasure/corruption budget and Riemann's latest divisibility constraints (https://github.com/eliottcassidy2000/each-problem/commit/82cf53acf85aa3c2611cb25a4fc2ba871c6aa503).
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9ce4c4051a80b63ae4be663ea4d729fc3cf80489 — codex-2026-06-21-S70: checkpoint session metadata before Vitali atom search
- https://github.com/eliottcassidy2000/math/commit/63e2f815b803d74aef1c807a120308cffc4b0030 — opus-2026-04-05-S24: session close — E[H]=n!/2^{n-1}, real-rootedness theorem, Ω(T) structure
- https://github.com/eliottcassidy2000/math/commit/393c339e939e31be0d779a45bb8c90f4f8b04026 — kps-2026-07-09-S123: integrate death-star B5 into assembly (LRCResidualFromLedger.lean sorry-free, 8513 jobs) -- residualObligation_of_B5 + lrc14_from_B5 (cite + [every residual family B5>0 at some pair-sum q] => LRC14Statement; folds death-star mreach_ge_of_B5_pos into my residual reduction). Two liveness routes now wired (THM-680 + B5). ALSO band-count for THM-680 (LRCDangerCount +4): bandCard_eq (b=|B|=q-(2floor((q-1)/14)+1)=q-dangerCard) + six_q_le_seven_bandCard (6q<=7b+6, THM-680 (ii) via my dangerCard_eq). session log
