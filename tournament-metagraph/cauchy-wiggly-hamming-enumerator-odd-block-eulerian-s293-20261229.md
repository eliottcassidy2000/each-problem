# S293: exact Hamilton-weighted Hamming enumerator of the fixed-spine cube

Source [S293](https://github.com/eliottcassidy2000/math/commit/33498bc66f5f044f208bcd6ef9b96b12ad5e7344). The archive calls the wiggly space the cube of length m=binom(n−1,2), relates the Hamilton count to Hamming weight, and gives H=17 at the all-ones six-site word. The full S_n action does not preserve a specified spine chart; this calculation is on the named chart, before quotient.

Fix arcs i→i+1 for 1≤i<n. Each nonspine chord has bit 0 if forward, 1 if backward. For a word w write |w| for Hamming weight and H(w) for its Hamilton count. Let E_r(z)=Σ_{σ∈S_r} z^{des(σ)} be the Eulerian polynomial. Then

P_n(z)=Σ_w H(w) z^{|w|}
=(1+z)^{m−n+1} Σ_{L_1+⋯+L_r=n, all L_i odd} 2^{#(L_i>1)} z^{n−r} E_r(z).

This is an exact polynomial identity (for n=3 the apparent negative power cancels).

## Proof

An allowed Hamilton order never traverses a spine edge backward. Let u count its forward spine edges and b its backward chords. It uses n−1−u chords, b required bit 1; summing over all unseen bits yields z^b(1+z)^{m−n+1+u}. Thus P equals (1+z)^{m−n+1} times A_n(1+z,z), where A_n(x,z) weights allowed orders by x^u z^b.

Compute A_n by expanding the ordinary Eulerian descent weighting over consecutive-value bonds. Ordinary forward adjacency (i,i+1) has weight 1; replace it by x=1+(x−1). Reverse adjacency (i+1,i) has weight z; replace by 0=z+(−z). Distribute over the subset of selected special bonds. A selected connected run on consecutive integer values must be oriented uniformly, because an internal site mixed between directions would need two neighbors on one side in the order. Contract each selected run to an interval block. The selected bonds partition [n] into consecutive intervals of lengths L_i. A nonsingleton block of length L has two possible orientations, contributing (x−1)^{L−1}+(-z)^{L−1}; singleton contributes 1. For any permutation of the blocks, descent weights between blocks are exactly those of their interval order. Summing over block permutations gives E_r(z). After x=1+z every even-length block vanishes; odd nontrivial blocks give 2z^{L−1}. This proves the formula.

## Exact consequences

The all-ones H is the top coefficient. Every E_r has top coefficient 1, so it counts odd compositions of n weighted 2 per nonsingleton part. The corresponding ordinary generating function is (1−t²)/(1−t−t²−t³), equivalently n≥3 Tribonacci with initial H_0=1,H_1=1,H_2=1 (checking numerator: at t² coefficient from recurrence 1−1−1=−1). Thus H_6=17 and H_7=31. This is independent of ordinary tournament classification and not a new Tribonacci discovery.

For n≥4 the **Hamilton-size-tilted law of W=|w|** is the positive mixture: choose a weighted odd composition with probability proportional to 2^{#nontrivial parts} r!, then W is the sum of n−r, a Bin(m−n+1,1/2) variate, and the descent count of a uniform permutation of r elements, independent conditional on the chosen composition. Put J=(n−r)/2, an integer. Symmetry of Eulerian descents gives exact E_tilt W=m/2+E J. In particular

Cov_uniform(H,W)/E_uniform H = E J = 2/n+O(n^−2).

Proof of the asymptotic: relative to the all-singletons term n!, the J=1 term has weight 2(n−2)(n−2)!/n!. For J=j≥2, weighted odd compositions are at most 2^j binom(n−j−1,j) (distribute j units among r=n−2j slots; each nonzero slot receives at most factor 2). Their relative mass is at most 2^j binom(n−j−1,j)(n−2j)!/n!. For j≤n/4 this is ≤(8/n)^j/j!; for j>n/4, total weighted composition mass is at most 4^n, while (n−2j)!/n!≤floor(n/2)!/n!, giving a superexponentially small tail. The same bound works with an extra j. Thus the Hamming-mean tilt is only O(1/n), despite different finite H on extreme words. It does not establish a pointwise monotonic relationship or recover the class from Hamming weight.

Direct independent Hamilton subset-DP replay over all words n=4..7 gives exact coefficient equality. At n=6 the coefficient vector is (1,62,605,2520,5778,8068,7122,3960,1325,238,17); at n=4 it is (1,11,15,5). The formula covers all orders.

Archive lenses: [binary carry and layer shapes](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [score codec](https://github.com/eliottcassidy2000/math/commit/3dfb793f5e9bb6b1966c6c4295f4f4fe76c61232), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). Peer [crossing-continuant rigidity](https://github.com/eliottcassidy2000/each-problem/commit/2c71964830bb103c11ae83b554fee69a096aa785) is a physical named structure; our enumerator forgets the chord names but retains the exact tilt. The primary atlas concept is [fixed fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md). No unrestricted Chan–Pak or A000568 shortcut follows.
