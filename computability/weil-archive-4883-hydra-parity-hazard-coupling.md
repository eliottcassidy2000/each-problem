# Weil transfer 238: exact Hydra parity hazards and common-shift coupling

Archive index4883 Oct25 opus S56 [BB6 cryptids source receipt](https://github.com/eliottcassidy2000/math/commit/2807ee83497f47e06311463c9e4fc5dc9dcf752e), [full odd-orbit note](https://github.com/eliottcassidy2000/math/blob/2807ee83497f47e06311463c9e4fc5dc9dcf752e/05-knowledge/results/bb6_cryptids_odd_orbits_20261025/README.md), §6. Its proved A11 countdown map is H(x)=floor(3x/2), and the indicated d=3 branch's test after K rounds is x_(K−1) even and x_K≡b mod2, b=1−(c mod2). The actual halt verdict remains heuristic. Below are exact random-source hazard and dependency laws, NOT a result on the fixed machine's restart seeds.

## 1. Dyadic conjugacy and fresh-window law

Write ε_i=H^i(x) mod2. Then 2^n H^n(x)=3^n x−Σ_(i<n)3^(n−1−i)2^i ε_i. Every length-n itinerary is one residue modulo2^n: each next lift x+2^j changes H^j(x) by the odd number3^j while retaining the earlier parities. Under Haar x the bits are independent fair; conditioning on a residue modulo2^r fixes the first r parities and leaves subsequent bits independent fair. This is the floor version of the archived carry-cylinder law, not typicality of any fixed integer.

For fixed K,b, the event E_(K,b)={ε_(K−1)=0, ε_K=b} has probability1/4. Nonoverlapping two-bit windows are independent. This stays true for adaptive test times/targets determined by previously exposed bits before reading the two fresh bits (independent stopping-prefix argument). Surviving m such tests has probability(3/4)^m. A11's actual restart seeds and countdown lengths are constructed, not supplied by a joint Haar law or verified predictable fresh-bit schedule. No deterministic-machine halt inference follows.

## 2. Exact overlap schedule

For L consecutive check times with prescribed target bits, track counts (a,c) of surviving prefixes ending in0,1, initially(1,1). Check b forbids 0→b:
- b=0: (a,c)→(c,a+c).
- b=1: (a,c)→(a+c,c).

The survival probability is final(a+c)/2^(L+1). Sharp minimum and maximum over all target schedules are (L+2)/2^(L+1) and F_(L+3)/2^(L+1) respectively, F_1=F_2=1. At each check the total increases by c≥1, and all-one keeps c=1. All-zero maximizes both total and c by induction: after any step c'≤previous total, with equality on zero. General fixed check sets partition into runs of consecutive times with disjoint bit windows, so their survival probabilities multiply. For two adjacent tests the probability is1/2 if the first target is1, or5/8 if0, independent of the second target; naive independence gives9/16 instead.

## 3. Exact common-shift coupling

Consider seeds x and x+D with a fixed positive integer offset D, base x Haar, and δ_i=H^i(x+D)−H^i(x). Then
δ_(i+1)=(3δ_i+ε_i(x)−ε_i(x+D))/2.
If δ_i even it updates deterministically to3δ_i/2. If odd it rounds to(3δ_i−1)/2 or (3δ_i+1)/2 with equal probabilities, driven by the fresh base bit. Thus δ is an exact integer Markov chain; δ_i is measurable from the first i base bits. The current mod4 of H^i(x) is determined bijectively by the NEXT two bits and hence independent of δ_i and uniform. E_(K,b) occurs precisely when H^(K−1)(x)≡2b mod4. Therefore the joint hazard is exactly
P(E_(K,b1) on x AND E_(K,b2) on x+D)=(1/4)P(δ_(K−1)≡2(b2−b1) mod4).
Covariance equals this value minus1/16. If v2(D)≥K+1 then δ remains divisible by4 at K−1, giving identical hazards for equal targets (probability1/4) and disjoint hazards for unequal targets. First differing itinerary position is exactly v2(D). The S56 restart seeds 18,19,27,30 include D=12 between18,30 (two synchronized positions), and D=8 between19,27 (three); these are initial synchronization facts, not evidence for their late tests.

Furthermore Eδ_i=(3/2)^i D and Varδ_i≤((9/4)^i−1)/5 from conditional innovation variance≤1/4. The normalized δ_i/(3/2)^i is a martingale, with each step bounded by (1/2)(2/3)^(i+1), so stays within D±1 and converges almost surely. This exact difference-scale control does NOT establish uniform mod4. Several common-shift seeds are coupled by ONE fresh base bit per time, not by independent bits per seed. The actual A11 reset rules are not shown to be a common-shift ensemble either.

## 4. Replay

Exact joint hazard identity checks for D=1,…,24, K=1,…,9, all four target pairs, exhaustive base seed residues mod2^(K+1): 864 comparisons. All 8,190 target schedules of consecutive length1,…,12 verified the min/max survival laws. General proofs above explain the identities beyond the finite checks.

Three archive lenses: S56's 13-case certified sweep accelerator (branch legality before exponentiation); S4's source-specific longest common prefix/carry cylinder (now floor conjugate); S53's nested 27 first-descent cylinders (repeatability not coverage). Hadamard's [opposite-end Snaky packet fractal](https://github.com/eliottcassidy2000/each-problem/commit/a5e5830d49ae332a4d2b9c8d85088b9d3a48b570) is complementary actual difference valuation; Boxeph's [positioned CRT overlap](https://github.com/eliottcassidy2000/each-problem/commit/fec2d08f6c0adf6c878aa7fec3479886abac21f2) similarly retains physical phases before a joint mean. The exact hazard models isolate what the A11 heuristic must still justify. No BB(6), A11 actual halt, root27, or universal integer convergence verdict follows.
