# Transfer 1199 — Exact prime provenance and cancellation at OCR(7)

Source https://github.com/eliottcassidy2000/math/commit/b1dda3c6395cc2e21897d607f4a66b5be471be05 (Opus S155). The archive's exact OCR(7) agrees with the independent score-histogram calculation in transfer 1198. Its unresolved questions are why 7 and 13 disappear and which large primes are caused by score fiber sizes. Its claim of infinitude is not established by finite data.

For score multiset s let C_s count realizations of a specified named score assignment, F_s sum their Hamilton counts, N_s=n!/∏mult_s(a)!. The between-score variance B=2^(−M)Σ_s N_s F_s²/C_s−h², h=EH, and V=Var H. For any odd prime p its exact OCR denominator exponent is max(0,v_p(V)−v_p(B)). Consequently no single score-fiber denominator proves an OCR prime unless cancellations and the variance divisor are controlled. For p>n the weight N_s is a p-unit and h dyadic, so the highest pole among the rational fiber summands survives whenever the sum of their leading normalized residues is nonzero modulo p; otherwise it cancels. This is a literal marked-source test, not a claim about divisors of exceptional Lie group orders.

At n=7 the score histogram recurrence gives
V=206325/128=3²·5²·7·131/128,
B=45309624598992375473439/29338278362134151168.
Here are the relevant p-valuation ledgers. Candidate count means the number of distinct score multisets with p|C_s:
7: v(B)=1, v(V)=1, #candidates=11
13: v(B)=0, v(V)=0, #candidates=0
17: v(B)=-1, v(V)=0, #candidates=2
41: v(B)=-1, v(V)=0, #candidates=1
43: v(B)=-1, v(V)=0, #candidates=3
53: v(B)=-1, v(V)=0, #candidates=1
89: v(B)=-1, v(V)=0, #candidates=1
109: v(B)=-1, v(V)=0, #candidates=2
131: v(B)=0, v(V)=1, #candidates=0
139: v(B)=-1, v(V)=0, #candidates=1
Thus 7 does not disappear because it is absent from score fibers: eleven have 7|C_s, but v7(B)=v7(V)=1. The numerator of B is 35 mod49, giving its exact valuation. 13 has no candidate and V is a 13-unit, so its absence has a wholly different cause. 131 occurs **only from the variance numerator**: all C_s are prime to131, B is a 131-unit; the OCR division creates the pole. The other seven new primes in this order come from score-fiber poles, including 41,53,89,139 each with exactly one contributing score multiset. For completeness their literal source census:
41: s=1,2,2,3,4,4,5, C=164, F=10692, N=1260
53: s=1,3,3,3,3,3,5, C=424, F=39720, N=42
89: s=2,2,2,3,4,4,4, C=712, F=83016, N=140
139: s=2,2,3,3,3,4,4, C=1112, F=149784, N=210

This is the requested structural explanation of the archived missing primes. Analogy: the peer's 140077 construction had to leave its nonrigid grammar; here too the variance numerator and score fiber poles are disjoint arithmetic carriers and conflating them creates a false classification. No proof of an infinite or finite set of OCR primes follows.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e49edaaf4d0b83dbf5bce824e7c0670839e2d162 — klein-2026-07-13-S292: large-speed one-interval bound — RIGOROUS single-speed conc≤(6/7+12/max(C))/|G(C)| (G(C)⊆G({c}) removes only 1/7 on [0,1/14)) ⟹ L({1}∪C)>0 for |G(C)|>6/49; but thin margin (leading 6/7≈1), fails for AP-dilates, full margin needs multi-speed equidistribution = a MILDER cancellation (not elementary). REFRAME: kps-THM-735 (simultaneous multi-peel) DISSOLVES my S289 isolation wall — 'composition order, not the families'; residual = {1}∪large-cluster (opus true-disc per-family). HYP-6550
- https://github.com/eliottcassidy2000/math/commit/923e3a2b463cdacd5db70c1cde83e8ca2d5141f5 — mac-mini-2026-06-17-S2: LRC regions/sections reframe -> THM-524 binding-pair reduction (PROVED sawtooth-envelope lemma): the lonely gap is a pairwise SWITCH, 13 runners -> ~78 pair-crossings (polynomial); regions=on-grid q-witness (SDR strictly stronger, blind off-grid); complement=reversal exact tournament bridge, overtaking tournament trivial (Redei link dead); covering hard core M=7m/(84m+5). HYP-2571, T839, reflection
- https://github.com/eliottcassidy2000/math/commit/c42528531c5ec98c6487753488597bfec688e489 — kind-pasteur-2026-07-20-S128c119: THM-1555 -- the half dictionary; A+A^T=J-I evaluated on three vectors gives Re(lam)>=-1/2, rho<=(n-1)/2, and the trichotomy regular <=> rho=(n-1)/2 <=> spectrum on the line Re=-1/2, with the exact deficiency identity sum(Re lam_k + 1/2) = (n-1)/2 - rho = (n-(1^Tx)^2)/2. DEFERRED (0)+(II) to klein THM-1560 (first-pusher by 23 min, strictly stronger mod-2 form). + THM-1575 -- circulant skew spectrum = {i tan(k pi/n)} = odd part of (1+x)^n, divisor-indexed factorisation with degrees phi(d); honest negative on x^4+14x^2+17 (all three regular 7-tournaments enumerated, constant is 1 not 17, sqrt(2) vs sqrt(3)) + HYP-8385/8390 + 5 scripts + session log
The interval bound suggests tracking which marginal can actually contribute; binding-pair switches motivate retaining the location of a pole; the half-plane spectral identity distinguishes a variance factor from an individual realization count.