# L298 funded subunit strip: physical seed-count exponential sieve

Use the [pinned Plasma L298 word grammar](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallb/d1/L298_floor_word/_proof.md) and the exact affine maps A(x)=(3x+2)/4, B(x)=(9x+10)/8, C(x)=(9x+20)/16. For counts a+2c=h+1 and b B's, O=2b+h+1, N=3b+2h+3, alpha=(3/8)(3/4)^h(9/8)^b.

Let W be a legal grammar word with alpha<1 and an actual positive integer start x whose endpoint is >=x. Write endpoint alpha x+beta. The affine swap order A,C,B maximizes beta at fixed counts (compare the two constants under composition; AB, CB, AC all have positive gain in that order). For the sorted prefix of A,C contractions, beta_pre<=20/7 because both maps preserve [0,20/7]. B applied b times gives beta<=((20/7)+10)(9/8)^b-10 <= (90/7)(9/8)^b. Therefore, since alpha<1,
(1-alpha)x <= beta < (240/7)(4/3)^h.

The remaining closest subunit cell is NOT exempt: alpha=3^O/2^N≠1 by unique factorization, and b<=rho h+O(1), rho=ln(4/3)/ln(9/8), so O,N=O(h+1). The fixed-log [Matveev theorem](https://doi.org/10.1070/IM2000v064n06ABEH000314), applied to the distinct powers of 2 and 3, gives 1-alpha >= c(h+1)^(-C) for absolute effectively computable constants c,C. In particular
x <= C' (h+1)^C (4/3)^h
for EVERY realized funded subunit word, including the closest cell. This may be an ineffective-sized practical cutoff but is asymptotically polynomial times the explicit exponential; no distribution model.

For fixed (h,b), distinct legal block words give distinct parity words of N steps: the blocks are recognized by their successive zero/one runs. A positive integer start determines at most one such word. Thus the number of realized funded words is at most floor(C'(h+1)^C(4/3)^h), regardless of the size of the syntactic bank. Summing over all O(h) subunit values of b changes only the polynomial factor.

At the linear frontier b=rho h+O(1), the local word count is at least binom(b+h,h) from using head A, h further A's and b B's, no C. By Stirling its logarithm is >= h[(1+rho)ln(1+rho)-rho ln rho]-O(log h)=2.074396... h-O(log h). Therefore the funded REALIZED fraction in each syntactical subunit frontier cell is at most
exp(-1.786714... h+O(log h)).
This is a much stronger bound on actual parity-class intersection than just an ordering-tail probability for high x. It covers all heights, even small x, and the closest subunit cell. If funded words are instead defined only by real affine endpoints on arbitrary x, this counting bound does not apply; actual integer seeds and parity recognition are essential. It does not establish any divergent integer realization or prove convergence.

Archive links: [adjacent-cell word ratio](https://github.com/eliottcassidy2000/each-problem/commit/b4b7e7b51bffb81c5c07527ba2046fb63846a852) prices the full language; [ordering penalty](https://github.com/eliottcassidy2000/each-problem/commit/90d4aa49b65b79b2dfe10b3b9f9187232d43045a) prices the high-carry bank without residue intersection; [Lucas and Mersenne clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) separates the irrational slope seam from integer offsets; [critical discrepancy drift](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/collatz-critical-discrepancy-moment-and-integrated-drift-fence.md) motivates translating exact carry to a physical height. The new step is to count integer seeds globally once the affine bound and Diophantine separation are combined.
