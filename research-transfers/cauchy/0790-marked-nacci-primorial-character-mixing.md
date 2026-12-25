# Transfer 790 — marked Fibonacci/Tribonacci primorial characters

Source: opus:2026-03-16:S90cf, [archived session](https://github.com/eliottcassidy2000/math/commit/139dcce7137afe7f08a744ede7d9f16fdb3845a6).

The source contrasts primorial digits and Zeckendorf/Tribonacci digits. A fixed primorial unit sieve is not the limiting prime set: a fixed integer greater than one is eventually removed, including every prime. Mertens' product over ALL primes is asymptotic to e^(-gamma)/log x (no factor two; the odd-only product has that factor). The no-consecutive-one chart has F_(n+2) words of length n, with leading zeros permitted. For Tribonacci the exclusion is three successive ones, not two.

## A marked joint equidistribution bound

Let k>=2, with weights 1,2,...,2^(k-1) followed by the k-term sum recurrence. Choose a uniformly random length-n legal binary tape, with no run of k ones. Write V for its weighted value, H for its Hamming weight. Fix M,q>=2. The conclusion also holds after any consistent pins outside the indicated free blocks.

The weight state modulo M is purely periodic: its companion shift is invertible (the oldest value is recovered by subtracting the other k-1 terms). Let P be the period of the complete initial state; L=P ceil((k+4)/P), except that for k=2 one may use L=P ceil(5/P). At positions i=L,2L,..., take a four-digit free block [i-1,i+2] provided that it lies inside the tape, indexing from zero. These blocks are separated by at least k intervening digits (for k=2, one intervening digit suffices). Let B be the number of these blocks that are wholly unpinned. In an unmarked tape B=floor((n-3)/L) for n>=3.

Set m=lcm(M,q), Z=16m^2. Then the joint law of (V mod M,H mod q) satisfies
  chi^2(law || Uniform) <= (Mq-1)(1-1/Z)^B,
  TV <= (1/2)sqrt(Mq-1)(1-1/Z)^(B/2).

Proof. Condition on all digits outside the B disjoint blocks. Admissible completions factor into independent uniformly sampled block words: each forbidden run of k ones meets at most one free block, with all intervening digits fixed. Each block has at least the words 0000,0100,0010, irrespective of exterior pins, since its end digits are zero. Its center weights are 1,2 modulo M. A character exp(2 pi i(u V/M+v H/q)) has three phases 1, exp(2 pi i(u/M+v/q)), exp(2 pi i(2u/M+v/q)). Unless (u,v)=(0,0), at least one differs from 1, at distance at least that for an m-th root. If S<=16 admissible words, the squared absolute average equals 1 - S^(-2) sum over ordered pairs of (1-cos phase difference). Hence it is <=1-2(1-cos(2pi/m))/256 <=1-1/(16m^2), since sin(pi/m)>=2/m. The conditional product bound is uniform in the exterior, so applies to the unconditional character average. Finite-group Plancherel and Cauchy-Schwarz give both conclusions.

The same theorem holds for a fixed primorial M, including after arbitrary pinning that leaves a growing number of far-separated complete windows. In particular digit-count classes become asymptotically independent of the unit sieve (for fixed M,q). This is a marked tape theorem: it does not imply uniformity of actual primes across arbitrarily growing moduli, and no convergence conjecture follows. With all digits unpinned, V covers an interval exactly by generalized Zeckendorf; the extra H register, and the exterior pins, make this a genuinely different assertion.

## Replay

For Fibonacci k=2, M=2..12, q=2..7, n=L+3,2L+3,3L+3 (L multiple of P at least 5), count by integer DP (last digit, V mod M, H mod q). Starting count 1 at (0,0,0), append 0 from either last bit or 1 only from last bit 0. Let h be the joint count vector, T=sum h, D=Mq. Checked the exact integer inequality
  Z^B sum_j (D h_j-T)^2 <= D T^2 (D-1)(Z-1)^B
on all 198 panels. Also checked 6039 nontrivial character magnitudes numerically, secondary to the proof. For k=2 a one-digit exterior gap suffices because forbidden runs are adjacent pairs; thus L>=5 is valid.

## Connections
- [Historical fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): the legal language and the observed integer are separate registers.
- [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): fixed exterior marks change the legal completions; insulated free windows give a uniform bound anyway.
- [Separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c): the trivial Fourier character remains exactly one; every nontrivial joint mode contracts.
- [Peer's literal CRT progression counter](https://github.com/eliottcassidy2000/each-problem/commit/b5f423c096f0620a99a43689241fdb155bd5f907): keeping named congruences is essential. The present result concerns uniform legal tapes, not the minimum on an actual progression or a Collatz cone.
