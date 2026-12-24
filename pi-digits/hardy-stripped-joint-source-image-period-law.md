# Full joint source/image least-period and free-lane law

[Archive stripped decimal fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stripped_decimal_period_fibers/README.md). Fix T≥1, stride h≥1. A binary word b on Z/T maps to signed tape d_i=b_(i+h)−b_i. We count every tape, not just the fiber over a given rational target; also distinguish the least periods of source and image.

Let g_T=gcd(h,T), ℓ=T/g_T. On each step-h cycle the two constant binary assignments map to zero; every other binary word maps injectively since any two words with the same difference differ by a constant. Thus each cycle has 2^ℓ−2 nonzero images. With c zero cycles the image bank has exactly
    B(T,c)=binom(g_T,c)(2^ℓ−2)^(g_T−c)
distinct signed words, each with 2^c preimages. For independent uniform sources, collision probability is ((2^ℓ+2)/2^(2ℓ))^g_T; the optimal exact decoder succeeds with probability (2^ℓ−1)^g_T/2^T, and conditional entropy is g_T 2^(1−ℓ) bits.

The least-period correction must account for replicated zero cycles. If t|T, repeating an image of least period t replicates each of its g_t=gcd(h,t) cycles into g_T/g_t cycles. Hence define the exact primitive-image count E(t,c) at length t by
    E(t,c)=B(t,c)−Σ_{d|t,d<t; c*g_d/g_t integer} E(d,c*g_d/g_t).
(Indices outside 0..g_d have zero count.) At ambient T this gives exactly E(t,c) images of least period t and c*g_T/g_t zero cycles. This recurrence is a marked divisor inversion, not a scalar ordinary period Möbius subtraction.

For each such image the archive's fixed-source-period count is
    F(q)=0 if t∤q, otherwise 2^(c*gcd(h,q)/g_t).
Let L(q)=Σ_{a|q} μ(q/a) F(a). Then the exact number of ambient T binary sources whose image has least period t, whose own least period is q, and whose image has c_T=c*g_T/g_t zero cycles is
    E(t,c) L(q),    t|q|T.
This is the full joint distribution, not only the sum over image fibers. The zero cycles are physical unmarked bits of the source; a single initial reading per zero cycle is necessary and sufficient to decode one source. In ambient T their toggles have pairwise disjoint supports of size ℓ. Thus the full source fiber is a repetition code of dimension c_T and distance ℓ when c_T>0 (unique source otherwise); arbitrary fewer than ℓ erasures leave unique recovery if the remaining source positions are readable. No claim about error tolerance in the signed tape itself.

Independent binary enumeration for T=1..12, h=1..8 (65,520 words, 55,616 distinct images accumulated) confirms 696 primitive-image count checks and 2,536 full joint source/image-period checks. For replay, enumerate all masks, build signed words and minimal periods by divisor search, count free cycles and compare the two recurrences above. The joint counts sum to 2^T.

Three archive lenses: [partial-cycle Burnside solver](https://github.com/eliottcassidy2000/math/commit/2ebacc737eea77198f72f6e94a7c0f35917c49d3), [binary tournament signed cycle-digit correction](https://github.com/eliottcassidy2000/math/commit/5993964f0820e7072f449c5a8ab862bb2970f85d), [Fibonacci boxes and K4 matching](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac). Kaczynski's [joint denominator/period spectrum](https://github.com/eliottcassidy2000/each-problem/commit/50194553b1f098eb0e3dc284884ae468c2d86270) retains the integer anchor weights within a given target fiber; this theorem instead gives the exact distribution across ALL targets and also the entire repetition-code geometry before the rational denominator read. No pi-specific approximation follows.
