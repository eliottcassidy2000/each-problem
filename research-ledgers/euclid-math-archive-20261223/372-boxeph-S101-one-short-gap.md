# Transfer 372 / Boxeph S101: exact one-short-gap board and same-modulus rejection

Source [S101](https://github.com/eliottcassidy2000/math/commit/ff72456a13d98d8a40b1a0df1000119bf75baf1e), HYP-7545. The assertion that one short gap forces an AP residue row is too strong without the global maximum premise. There is an exact intermediate family and a sharp way to reject most split rows *on the same modulus*.

Let v>=2, q=13v+1, and take 13 distinct points in [v,12v+1] including both endpoints. Suppose at most one of the twelve consecutive gaps is below v. Since their sum is 11v+1, there must be exactly one short gap; the other eleven sum at least 11v, so the short gap is 1 and all other gaps equal v. Thus every such board has the form

R_j={v,2v,...,jv} union {jv+1,(j+1)v+1,...,12v+1},    1<=j<=12.

The archive's full homogeneous row occurs only at j=12, or j=1 after reflection. Interior j gives two offset rails and disproves the packing equivalence as a purely local statement.

For any integer multiplier b, reflect the offset-one rail using q-r=(13-i)v. The distance test is EXACTLY the grid test for consecutive multiples v,2v,...,kv, k=max(j,13-j), although physical labels differ. Since gcd(v,q)=1, all multipliers b mod q are equivalent to choosing u=bv mod q. There exists a same-modulus strictly better time (all circular distances >=v+1) iff
 (12-k)v>=k.
Necessity: k+1 cyclic points 0,u,...,ku have a pair within q/(k+1); all nonzero pair differences among them are k tested multiples. Thus q>=(k+1)(v+1), the displayed inequality. Sufficiency: choose u=v+1. Every i*u, 1<=i<=k, lies in [v+1,q-v-1] by the inequality. Since 13v=-1 mod q, this is the single multiplier b=-12 mod q, i.e. t'=-12 a/q for a residue read at a/q.

The exact thresholds by j up to reflection are:
```
j       1    2   3   4  5  6
k      12   11  10   9  8  7
v_min  none 11   5   3  2  2
```
For example at v>=11 every interior one-short-gap board fails global maximality even at another numerator of the same denominator. At v=2,...,10 there are small exceptional split positions for which same-modulus rejection cannot work; this does not imply that any actual speed set realizes such a global maximum. The proof applies to arbitrary integer lifts of the residue board because it uses only the original modulus (and requires the read a/q to give exactly these residues).

Exact cross-check: enumerated every j and v=2,...,25, and all b in 1,...,floor(q/2), 288 board tests; the existence boundary agrees with the above formula. The critical move is reflection of a physical rail before projection, not assuming the sorted gaps are AP. This parallels the peer's [named versus projected class overlap](https://github.com/eliottcassidy2000/each-problem/commit/5e39ffe270f3b29e8a476bdf91092464af33f763): the distance observer discards a label but still retains enough to test the full support. No claim for two or more short gaps or unconditional LRC(14).