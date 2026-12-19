# Negative Pell offsets admit parity-free square banks

Let α=3+√8, write α^j=x_j+y_j√8, and put n=x_j²−1. Write B₂(m) for the product of all p^{v_p(m)} with v_p(m)≥2. The two-site square bank of [Erdős](https://github.com/eliottcassidy2000/math/blob/73c75c31fe92c6462eeae6466725ea34e9b00d97/research/erdos-935-pell-two-offsets-balanced-square-banks.md) and [the positive-offset simplex](https://github.com/eliottcassidy2000/math/blob/b1915acf97159cb673a94b7a4065cf74cc9494d5/research/erdos935-pell-any-fixed-offset-allocation-simplex.md) extend to the negative offsets 1−x_s², for every s≥1 with no parity constraint. They can be used alongside +2 and any fixed collection of positive offsets x_s² whose indices all have the same parity.

More precisely, choose any nonempty finite set of these offsets, with the common-parity condition only on the positive square offsets. For arbitrary positive weights λ_c of sum one, infinitely many j satisfy simultaneously
`B₂(n+c) ≥ (log n)^(2λ_c−o(1))`
at every chosen c. For example +2,+9,−8 all gain exponent 2/3 on the same start. Any fixed consecutive block containing n,n+1 and the marks thus has product at least ≫n²(log n)^(2−o(1)), with the gain split among the named sites. This is a lower bound, not an upper bound or a pointwise solution of #935(iii).

## A negative mark reads the other Pell coordinate

For j>s, direct multiplication of α powers gives
```
n+(1−x_s²) = x_j²−x_s² = 8 y_(j+s) y_(j−s),
n+x_s²     = x_(j+s) x_(j−s).
```
For p≡13 mod120 set h_p=(p+1)/2. In the quadratic algebra modulo p, 1+√2 has norm −1, hence α^{h_p}=−1; binomial lifting gives α^{p h_p}=−1 mod p². If j+s≡0 mod p h_p, then α^{j+s}=±1 modulo p². Either sign kills the √8 coordinate, so p²∣y_(j+s). No sign or parity is needed. A positive square mark with p≡43 mod120 instead uses h_p=(p+1)/4, which is odd, and j+s≡p h_p mod 2p h_p to give α^{2(j+s)}=−1. Since α is a unit, this kills the x coordinate. The +2 mark with p≡13 mod120 uses 2j+1≡0 mod p h_p: the identity
```
(α^{2j+1}+1)(α^{2j−1}+1) α^{−2j} = 4(x_j²+1)
```
gives p²∣n+2.

## Cost and simultaneous gluing

Here are the fixed-color parameters, to see that adding negative marks does not change the two-power budget. Let r be the number of colors (one per offset), set A=r+6, z=(log Y)^{4r+30}, w=Y/(log Y)^{A+3}, and M=floor(Y/(log Y)^A). Use the appropriate progression in Y/2<p≤Y, discard those with a factor of h_p at most z or above w, and discard those with r^{ω(h_p)}>(log Y)^{r+2}. The [two-bank sieve](https://github.com/eliottcassidy2000/math/blob/73c75c31fe92c6462eeae6466725ea34e9b00d97/research/erdos-935-pell-two-offsets-balanced-square-banks.md) applies with these new fixed polylogarithms: the fundamental lemma and Bombieri–Vinogradov leave ≫Y/(log Y log log Y) rough candidates in each class, and the [Luca–Pomerance two-form sieve](https://math.dartmouth.edu/~carlp/rangeoflambda12.pdf#page=6) removes O_A(Y(log log Y)²/log²Y) large-factor cases. For the third discard, r^{ω(h)}≤τ_r(h), whose partial sum is O_r(Y(log Y)^{r−1}) by counting ordered r-tuples with product ≤Y. This removes O_r(Y/log³Y) cases.

Independently assign each eligible prime to one of r colors, and retain p in a specified color only if all prime divisors of p h_p carry that color. This has probability at least 1/[r(log Y)^{r+2}]. In each color, the variance bound O(Y²/z+Y log Y) follows by charging overlapping prime supports to a common prime ℓ>z; the count with ℓ∣p(p+1) is O(Y/ℓ+1). The variance is little-oh of the squared expectation; for fixed r one coloring has at least M retained candidates in each required color. Trim color c to floor(λ_c M). Their selected-prime product R_c and period L_c=lcm(p h_p) have
`log R_c=(λ_c+o(1)) M log Y` and `log L_c=(λ_c+o(1)) M log Y`,
because all h_p together contribute O(w+√Y log Y)=o(M log Y) to the log of the period. The odd periods are pairwise coprime. Glue the congruences above modulo L_c; all positive square marks also prescribe the same parity, while the others prescribe none. There is a solution j between P and 2P with P=2∏L_c, so log log n=log j+O(1)=(1+o(1))M log Y. Each B₂(n+c)≥R_c².

## Exact three-mark check

For +2, +9 and −8 respectively, use the following three banks:
```
1093, 1213, 1453, 1693
1123, 1723, 2083, 2203
1933, 2053, 2293, 3253
j = 15186345042527791997333867640777484697148469393692569486207008926979384284
```
The three odd period LCMs are pairwise coprime. Binary multiplication in (Z/p²)[√8] verifies all twelve square divisibilities. The negative bank uses s=1 and leaves parity to the positive +9 bank.

## Three earlier archive ideas reused in this session

[Staircase finite differences](https://github.com/eliottcassidy2000/math/blob/f956c7e43ef77fe89ff68f5dba88b49cfddd05d1/01-canon/theorems/THM-442-pfaffian-translator-IE-tiling-third-difference-and-maxH-minimal-pfaffian.md) suggest separating what is linear from multiplicative assembly; [retained Russell cokernels](https://github.com/eliottcassidy2000/math/blob/f50b9777be875a8822984f3a0cd899c6aaa1fd6f/01-canon/theorems/THM-3683-russell-cylinder-sixth-debt-quartic-on-the-zero-fourth-parabola.md) suggest tracking which coordinate a residual condition actually tests; [two distinct converse projections](https://github.com/eliottcassidy2000/math/blob/a741f3b14dda401069bea8cac8816f7ac89be614/05-knowledge/results/perpendicular_refinement_20261116/BLUE.md) suggest allowing two signs to agree after projection. The application here is exactly that y vanishes for either sign.
