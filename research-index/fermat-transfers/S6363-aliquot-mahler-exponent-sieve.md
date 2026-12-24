# S6363 — The Mahler finite word sieve has an exact asymptotic constant

Source: [archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_mahler_exponent_sieve_20261130). Exact result in stated carrier.

For β=3/2 let a_L count all length-L admissible words of its greedy map on [0,1). Write d_i for digits of the expansion of 1, D(z)=Σ_{i≥1}d_i z^i. The archive derives an upper recurrence; here equality holds and gives an exact leading constant:
a_L=1+Σ_{i=1}^L d_i a_{L−i}, A(z)=Σ_{L≥0}a_L z^L=1/[(1−z)(1−D(z))].
Indeed the prefix d_1...d_L is attained by points sufficiently near 1 from below, since every orbit remainder of 1 after the first step has an odd numerator and denominator 2^i, so is never a digit boundary. Every other legal word first drops below it at a digit d_i=1; conversely any legal suffix after lowering that digit is allowed. Given its initial y<1, the backward state there is y/β<1/β, whereas the state of the boundary expansion before its digit1 is ≥1/β. Earlier inverse affine steps preserve the inequality and the prescribed digits: inverse (b+x)/β is <1 when x is below the original boundary successor, and nonnegative. This gives the disjoint count exactly.

D(1/β)=1, D'(1/β)>0. On |z|=1/β, D(z)=1 forces all nonzero terms to have the same positive phase, and d_1=1 forces z=1/β. There are no zeros of 1−D strictly inside that circle by absolute values. Analyticity in |z|<1 and isolated zeros allow a slightly larger circle with no other poles. Consequently
a_L = c β^L + O(θ^L), c=1/[(1−β^(−1))β^(−1)D'(β^(−1))], some θ<β.
By truncating the exponentially convergent derivative series one can enclose c to arbitrary precision with certified error. This sharpens the finite Mahler necessary-word count, but does not control the actual prime-core exponent subsequence or prove that no infinite admissible orbit exists.
