# Transfer 558 — global peak and integral lattice of the grand-formula error

[S111c](https://github.com/eliottcassidy2000/math/commit/c5493c84fa5f2ebe4f753a511e573ee8f07944e0) notes errors 1/5040 and 1/3780 at n=8,9 (ratio 4/3). The preceding [occupancy theorem](https://github.com/eliottcassidy2000/each-problem/commit/52cfe01681bbae47116eae0802223e1a5fd5d320) supplies the correct nonnegative shell differences. We can now locate the global maximum of the normalized aggregate error exactly, without extrapolating that ratio.

For n>=3 let
```
G_n = sum_(1<=2k<n) (n−2k)! [2(n−2k)^k−B(n−2k,k)],
e_n = G_n/n!,
B(g,k) = [z^k]((1+z)/(1−z))^g.
```
Here G_n is guess-minus-true D_n(2), e_n the error in the relative second moment. Then:

* The unique maximum of e_n is at n=10, equal to 992/10!=31/113400.
* G_n is divisible by 8 for every n; the common gcd of all positive G_n is 8.
* The degree-six shell alone is maximized at both n=9 and n=10. The extra degree-eight discrepancy at n=10 breaks this tie.

## A finite peak proof

The exact degree-six contribution, g=n−6>=1, is
```
e_n^(6) = (2/3)g(g−1)/[(g+2)(g+3)(g+4)(g+5)(g+6)].
```
For g>=2 the next/previous ratio is (g+1)(g+2)/[(g−1)(g+7)], which is >1 for g<3, =1 at g=3, and <1 for g>3. Thus the first factor 4/3 is explained by a rational ratio of the physical falling factorials, not an independently established cyclotomic mechanism.

For n>=21, bound the degree-six numerator by (2/3)g³ and the other shells by their old guess. Because g^k/(n)_(2k)<=1/(n)_k<=(2/n)^k, the complete error satisfies
```
e_n <= 2/[3n(n−1)(n−2)] + 32/[n^4(1−2/n)].
```
Both terms decrease on n>=21. At 21 their sum is less than 31/113400 by exact rational comparison. Only n<=20 remain. The following integer table gives G_n in order n=3,...,20:
```
0,0,0,0,0,8,96,992,10176,108568,1227264,14797840,
190625472,2621446152,38410112736,598204533504,
9877259445504,172460545747832
```
Comparing G_n*10! with 992*n! proves the unique maximizer. The table replay multiplies the g coefficient factors by the recurrence q_j=p_j+2 sum_(i<j)p_i; no enumeration of tournaments is needed.

## Divisibility, not a numerical pattern

Every individual summand is divisible by 8. For g>=4 this follows immediately from g!, and for g=1 the difference vanishes. For g=2, B(2,k)=4k, hence its difference is a multiple of four, and 2! supplies the third power of two. For g=3, B(3,k)=4k²+2; 2*3^k−4k²−2 is 0 modulo four, since 3^k is odd. Then 3!=6 supplies another factor two. Finally G_8=8 proves the sharp common gcd. For comparison, the archived formula gives the true n=3..7 values and fails every n>=8 by the strict occupancy theorem.

Exact additional replay for n=3..100 checked the peak and divisibility. The analytic bound, not that larger replay, eliminates every still larger n.

Three archive lenses: [Rule 90 early-window cutoff](https://github.com/eliottcassidy2000/math/commit/bf36bff4cd5a353479f63f81c0b168b5d89bf04d) similarly converts an infinite search into a finite check by a structural bound; [Gilbreath noisy peak certification](https://github.com/eliottcassidy2000/math/commit/391633b09a19ed97a7437668af63a3d9cebb64df) distinguishes the observed maximum from the sufficient upper bound (only a finite prime window there); [factorial port divisibility](https://github.com/eliottcassidy2000/math/commit/6644dd557c3a129269b3782b1304efebbc154472) retains factorial weights rather than dividing them away. The [peer's two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8) provides a distinct instance where an integral register survives a real normalization. Here the exact multiple of eight concerns the scalar error lattice, not a Smith-group splitting or a conjecture about prime gaps.
