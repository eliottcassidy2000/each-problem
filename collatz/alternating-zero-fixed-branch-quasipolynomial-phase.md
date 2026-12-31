# Fixed fertile-branch layers in the alternating-zero Collatz fiber

Use the [two-block alternating-zero model](https://github.com/eliottcassidy2000/each-problem/commit/facf0c9d1ca60baebb919566123f1386e3e5fa6c): a positive even active value y=1 mod 3 can take D(y)=4y, or take B(y)=2(y−1)/3 as another active branch exactly at phase y=7 mod 9. This note counts active paths, not subsequent sterile exits. Let A_(n,b)(y) count length-n words with exactly b fertile B blocks. The initial delay r_0 is the unique member of {0,1,2} such that 4^r_0 y=7 mod 9.

For every fixed b>=2, uniformly in active even y,

    A_(n,b)(y) = 3^(−b) [binom(n,b)+(1−r_0)binom(n,b−1)] + O_b(n^(b−2)).

The leading Haar count is binom(n,b)/3^b. At the marked root after the initial EE, y=4, r_0=1, so the fixed-branch count agrees with that Haar count through the second term. Neither a Haar average nor a finite worst-case certificate sees the sign change on phases r_0=0 and r_0=2. The exact generating function is rational with root-of-unity poles, and the only pole of order >=b is at 1. For b=1 the sawtooth is real: A_(n,1)=max(0,1+floor((n−1−r_0)/3)).

## Waiting coordinates and finite rational function

Before the ith B take a delay r_i+3q_i, q_i>=0, with r_i the ready delay of the current value. Use indices i=0,...,b−1. Set P_i=3^(b−1−i). The entire vector of delays mod 3 is periodic in q_i separately with period P_i. Indeed replacing q_i by q_i+P_i multiplies the pre-branch value by 4^(3P_i)=1 mod 3^(b+1−i), by LTE (or binomial lifting). Each later B divides differences by 3 and each D preserves their divisibility. This leaves agreement mod 9 before the last wait decision. Earlier decisions are untouched. Nonnegative q_i and a final D wait now describe each active word uniquely.

With z marking length and u ranging in the rectangular bank 0<=u_i<P_i, the exact generating function is

    sum_u z^[b+3 sum_i u_i +sum_i r_i(u)] / [(1−z) product_i(1−z^(3P_i))].

## Why the second term is nonoscillatory

Condition on the earlier waits. As q_(i−1) runs over its three residues mod 3, the ready value rotates through 7,16,25 mod 27, because 4^3 has order 3 on this active phase. Its B image takes all three phases mod 9, so subsequent r_i is uniform on {0,1,2} over that coordinate. In particular each r_i with i>=1 averages 1 over the bank; there is no independence assumption on the whole delay vector. At a nontrivial cube root, varying u_(b−2) over its length-three range changes only the last delay residue, and its exponent contribution 3u_(b−2) is invisible. Thus the numerator vanishes. At any other root of unity besides 1 at least the factor (1−z^(3P_(b−1)))=(1−z^3) is nonzero. So all other poles have order at most b−1.

Let t=1−z. The mean numerator exponent is b+3 sum_i(P_i−1)/2 +r_0+b−1. The first denominator correction to the reciprocal is sum_i(3P_i−1)/2; their difference is 1−b−r_0. The polar part through order b is therefore 3^(−b)[t^(−b−1)+(1−b−r_0)t^(−b)]. Extract coefficients and expand the binomials to obtain the stated answer. Uniformity follows because only y mod a fixed power of 3 enters this finite numerator. As a basic direct check, at n=16, y=4, the counts for b=2,3,4 are 13,20,21.

This does not give a fixed-root full exponential upper improvement: the potentially dominant sector has b growing proportionally to n, and the periods here grow with b. There is no conclusion about Collatz convergence.

Archive parallels: [finite Rule 172 clocks with tied maxima](https://github.com/eliottcassidy2000/math/commit/0fa8e7260327e14cb28fac7b73dace7a7bd5bca9) count fixed marks with literal generating functions; [polynomial Chan–Pak phase placement](https://github.com/eliottcassidy2000/math/commit/eb3a22762500953e5c00e7a16ed6662f4ee3ea6f) keeps the physical quotient guard; [reflected slab discriminant clock](https://github.com/eliottcassidy2000/math/commit/fdef9558f068e5369d3b88f09f575a5a9573eae5) separates a marked chart from its lattice quotient. Here the last ternary phase is the mark that cancels the potentially oscillatory second term.
