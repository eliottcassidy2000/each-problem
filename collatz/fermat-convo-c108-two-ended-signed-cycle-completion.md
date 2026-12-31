# Two-ended signed Collatz completion: real interval, two local Cantor addresses

**Status:** proved for the two named accelerated blocks (1,2) and (2,1) only. No ordinary positive Collatz convergence claim.

## Read receipt and scope

C108 of the owner-supplied conversation, UTF-16 [1078800,1090714), length 11914, corpus length 1147554 and FNV-1a d581282c, was read in full. Its subjects include the 32x32 fixed-spine address bank and distinguished transitive subframe, mod-9 cubic projection, commuting square-zero three-generator algebra vs exterior algebra, divided powers and integral seven-term sign loss, barycentric variance and the one-eighth wedge, universal-cover winding, CRT(8,9)=72, the signed (1,2)/(2,1) rail and four signed copies. The calculation here isolates the exact two-ended local/global loss in the two-step rail. In particular the mod-9 cubing and the binary projection do not assert ordinary Chan–Pak or Gilbreath.

## The theorem

Let c=5 or 7. Put F_c(x)=(9x+c)/8 and G_c(y)=(8y-c)/9. F_5 is the consecutive accelerated Collatz valuation pair (1,2); F_7 is (2,1) whenever their indicated valuations hold, with positive or negative odd numerators and odd denominators. Write I=[-7,-5].

For every word w=(c_0,...,c_{n-1}) of length n over {5,7}, there is exactly one rational periodic starting value x_w for these n consecutive prescribed F-blocks, and it is a genuine signed rational Collatz orbit:
 
    D_n=9^n-8^n,
    x_w= -sum_{j=0}^{n-1} c_j 8^j 9^(n-1-j)/D_n.

It lies in I and is a 2-adic and 3-adic unit. The integer periodic points in this family are exactly -5 and -7, with constant words. There are exactly 2^n distinct marked points at n; the number with *minimal macro-period* n is sum_{d|n} mu(d)2^(n/d), and the number of marked-block cycle orbits at that minimal period is this number divided by n. (This is macro-time, not the period under individual accelerated steps.)

For distinct words w,v of equal length n with common initial segment of length a and common terminal segment of length b, the corresponding marked rational points have

    v_2(x_w-x_v)=3a+1,
    v_3(x_w-x_v)=2b.

Thus finite two-ended reads correspond to literally fixing the prefix and suffix of a cyclic word. At prefix depth a and suffix depth b with a+b<=n, every named combination is realized by exactly 2^(n-a-b) words. If a+b>n the overlap must be consistent, and then there is exactly one word.

Define the compact address sets C2 and C3 by the two contracting iterated-function systems G_5,G_7 on Z_2 and F_5,F_7 on Z_3, respectively. Let H:C2→I be the real evaluation of the SAME infinite G-address as that of its argument. Then the closure of the rational periodic points diagonally embedded in R x Q_2 x Q_3 is EXACTLY

    { (H(z),z,t) : z in C2, t in C3 }.

The real projection is I; the local Hausdorff dimensions are 1/3 and log(2)/log(9). The real and 2-adic coordinates are coherently constrained; the two local addresses can, however, be independently specified arbitrarily far. The exact product-address statement is not an assertion that arbitrary reals and local states independently arise.

## Proof

F_{c_{n-1}} ... F_{c_0} is affine with multiplier (9/8)^n. Its unique fixed point equals the formula, either by composition or by solving x=G_{c_0}...G_{c_{n-1}}(x). The numerator is a negative weighted average of 5,7 since the sum of weights is exactly D_n. It is odd and not divisible by 3 (only the last summand survives mod 3). D_n is odd and prime to 3. Each rotated word produces the next point under F, hence all block endpoint numerators are odd. For c=5 we have x=(8y-5)/9 with y odd, so x=3 mod4 and 3x+1 has exact valuation 1; its odd intermediate is followed by valuation 2 because the final y is odd. For c=7, x=(8y-7)/9 is 1 mod8, so the first valuation is exactly 2 and the second exactly 1, by the same identity. This works for rational numbers with odd denominator, using the ordinary 2-adic valuation. Since the open interval (-7,-5) has no odd integers, integer cycles are just the constant endpoints. Different words produce different points because a prescribed first differing valuation pair cannot hold simultaneously; alternatively use the distance formula below. Periodic words repeated from smaller length produce the same rational point; a smaller macro-period forces the smaller word repeated, proving the necklace count by Möbius inversion.

On Z_2, G contracts by 2^-3, and two distinct first-level images have difference of valuation exactly 1: their constants differ by 2/9 and their variable terms are divisible by 8. Therefore initial agreement of a symbols gives valuation 3a+1. On Z_3, F contracts by 3^-2; its constants differ by 2/8, a unit, so a common last b symbols in the forward composition give valuation 2b. The same argument applies to infinite addresses, whose limits exist by contraction and are injective by first-disagreement. The dimension follows from the disjoint cylinders with exact distances at each split, the covers by 2^k cylinders of diameter a constant times 8^-k or 9^-k, and the uniform measure assigning mass 2^-k to each such cylinder (the mass distribution lower bound).

The same G maps are real contractions 8/9 and map I onto two intervals that overlap and whose union is I. The infinite G-address is consequently a continuous surjection to I in real evaluation and a unique address in C2. The graph of H is compact; every rational periodic point lies on it. Every periodic point also lies in C3, with the **reversed** repeated word. Given arbitrary C2 prefix of length a and C3 prefix of length b, choose a word beginning with the first prefix and ending with the reversal of the second prefix. For n>=a+b no further restrictions occur. Its real error is at most 2(8/9)^a; its 2-adic error is at most 2^-3a, and its 3-adic error is at most 3^-2b. Let a,b grow. This proves both inclusions of the closure formula, including compatibility of the real coordinate and the 2-adic mark. It also gives convergence in distribution of uniform length-n words: fix a,b and use the exact count, then approximate continuous functions on the compact product by constant functions on cylinder rectangles. The limiting measure is the product of the uniform G-address measure (pushed to its real/2-adic graph) and the uniform F-address measure in Q_3. No density conjecture about actual positive integers follows.

## Connections / distinct archive mechanisms

- [Split-sum prime phase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/split_sum_prime_phase_20261019/README.md): identical divisor kernels for 42 and 66 do not recover their prime-selection phase. Here one place encodes the prefix, the other the suffix.
- [Parent and target clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session259_arithmetic_graph_growth_20261111/README.md): availability, target birth and synchronous generation differ; the macro-period and accelerated-step period are likewise distinct.
- [Umbral mirror square law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/umbral_poisson_gaussian_mirror_prime_sandwich_20261205/README.md): fair or deterministic paired bits are exactly equality in the AM/GM square law. Independent fair prefix and suffix masses here are exact only for disjoint position banks.
- [Littlewood's local residue ceiling](https://github.com/eliottcassidy2000/proven-conjectures/commit/314a77c13224fc2ffb389ba4308e3e2aaaed47c1) separates global rotation-field count from actual local completion. Different mechanism, analogous refusal to identify global and local state.

## Independent integer replay

For each n=1,...,13, enumerate 2^n words, use D_n as common denominator and integer N from the formula. Check -7D<=N<=-5D, all actual alternating valuation pairs by applying (3N+D)/2^k, exact return N, distinct numerators. For each single-symbol change at position j check v2(N-N')=3j+1 and v3(N-N')=2(n-1-j). Result: 16,382 marked words, 786,440 valuation checks. This verifies the formulas at finite depths; the preceding arguments prove the all-depth results.

The mathematical target remains an actual descent/coverage argument for all positive integer trajectories, not compactness of this restricted negative rational cycle family.
