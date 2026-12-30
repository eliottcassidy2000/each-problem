# The critical exponent survives both real record tests

Take the shortcut Collatz map (odd maps to (3x+1)/2, even halves). Write a=log₂3, σ=H₂(1/a), where H₂ is binary entropy in bits. In the shell 3^(n−1)<y≤3^n let R_n be the set of **different terminal integers** y of actual positive segments with n odd steps, starting and ending with an odd step, whose starting integer x is the strict minimum and y the strict maximum among **all** iterates of the segment. Require also 2^N≤3^n for its total shortcut length N.

For all sufficiently large n,

    3^(σn) exp(−O(n^(1/3))) ≤ |R_n| ≤ O(3^(σn)/√n).

In particular the entropy exponent of the [record bank](https://github.com/eliottcassidy2000/each-problem/commit/1b2d83274c2eb13d6ea0300137ca30caa125dcfa) with [constant slack](https://github.com/eliottcassidy2000/each-problem/commit/ffc0c429928d6df3ebb16ca7555efe0f49b3c3ea) cannot be improved just by checking integrality, positivity and both record conditions on this local segment. No assertion about the subset selected by a specific global first-passage compiler. In fact our segments have log₂(y/x)=Θ(n^(1/3)), not comparable to n. There is no convergence claim.

## Two protected ends

A gap g≥1 denotes one odd step then g−1 even steps. Let K_i be the sum of the first i gaps, K_0=0, D_i=ai−K_i. At the i-th gap endpoint the value is

    z_i = 2^D_i (x+U_i),    U_i = (1/3) Σ_{j=0}^{i−1} 2^(−D_j).

The endpoint condition for a word K_n=N is one residue
2^N y ≡ Σ_{j<n}3^(n−1−j) 2^K_j mod 3^n.
Counting all words up to floor(an) gives the upper bound by the hockey-stick identity and Stirling. The same upper bound holds with a fixed multiplicative slack in 2^N.

Given an integer in the residue class, reversing each gap takes z to (2^g z−1)/3. Integrality at the last inverse forces it at every stage (a nontrivial ternary denominator cannot disappear), and every integral output is odd. Consequently this is the actual parity word if x>0.

Suppose D_i>0 for i≥1, D_n=O(n^(1/3)), and D_n−D_i>a−1 for 0≤i≤n−2, with last gap 1. Then U_n≤n/3 and the chosen shell gives x=2^(−D_n)y−U_n>0 for large n. Every z_i after the start exceeds x. The peak in gap i+1 is the value immediately after its odd step, 2^(D_i+a−1)(x+U_(i+1)), strictly below y except for the final gap. These tests therefore include even intermediate sites. A repeat would force y to have occurred earlier, which is impossible.

## The mod-nine choice puts the integer in the shell

Use either initial pair of gaps (1,1) or (1,2), and the same suffix of n−2 gaps of total length K divisible by 3. At the end of the pair the two values are (9x+5)/4 and (9x+5)/8, hence 8 and 4 mod 9. Their two terminal residues differ by 4·3^(n−2)·2^(−K) mod 3^n. Since 2^K=±1 mod 9, circular separation is exactly 4·3^(n−2). Both representatives cannot lie in the bottom third. Choose one in the stipulated shell, breaking ties deterministically.

Distinct suffixes cannot concentrate on one y at exponential multiplicity. At each fixed N the formula for x places it in an interval of length n/3, and x determines its word. Even allowing all N≤an costs only O(n²). This is the deterministic counterpart of the [normalized carry multiplicity argument](https://github.com/eliottcassidy2000/each-problem/commit/e75fd195544a92c26ff92b9ef5e066608c6fb2e1).

## Building the central strip

Let W=ceil(n^(1/3)). After the initial pair use 20W gaps of 1, then a middle section, one adjustable gap in {1,2,3}, and 20W final gaps of 1. Choose the adjustable gap to make K divisible by 3. Demand that all partial sums of a−g in the middle lie in [−3W,3W]. Then both initial pairs obey all the protected-end tests: the first pair ends with D_2≥2a−3>0, each buffer gains 20W(a−1)>11W, the adjustment costs less than 2, and on the last buffer the gap to the top two steps before the end is 2(a−1). In particular D_n=Θ(W).

Here are details of the strip count to specify the subexponential loss. Independently sample each middle gap with probability p(1−p)^(g−1), p=1/a. The centered increments a−g have variance a(a−1)<1. Use full blocks of floor(W²/100) gaps. From any starting displacement in [−W,W], require the block sum to lie in [−W/2,0] if starting nonnegative, or [0,W/2] otherwise. Each event has probability >1/3 for all large W by the ordinary central limit theorem (limiting half-window at least five standard deviations). The probability of any partial block displacement exceeding 2W in absolute value is at most 1/400 by Kolmogorov's maximal inequality. Thus a uniform cost at most a factor 4 per full block keeps the running sums in the strip and returns them to [−W,W]. For the last shorter block only use the maximal inequality. Total probability is at least exp(−O(n/W²+1)).

Each admitted middle word of length l=n−O(W) has probability
p^l(1−p)^((a−1)l+O(W)) = 3^(−σn) exp(O(W)).
Dividing and then paying the polynomial multiplicity proves the lower bound.

This uses actual positive histories, not independent random assumptions about the orbit. The probability law is only a counting device for constructing the words. The [dyadic survivor dimension](https://github.com/eliottcassidy2000/math/commit/381096e60b5b80a1a1f5cd78e31ed29d7a30a3f0) supplies the entropy comparison, not the positive ternary lift.
