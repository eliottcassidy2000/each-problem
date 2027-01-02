# Physical rational critical resolvents beyond the z=2 boundary

Gauss's [z=2 positive-integer exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798865663900439), the [high-weight classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798865646695299), and the literal [finite-cycle obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798865588976569) together yield a rational-endpoint result below z=2. All operations are the actual inverse branches E(y)=2y and O(y)=(2y-1)/3 when y=2 mod3, not an independent residue approximation.

Let R=r(L_z)>=max(1+z/3,z), and define
```
B(d)=(1+d)^(1+d)/d^d        (d>0)
b0=min_{d>0} max(B(d), 2*(2/3)^d)
```
The first function increases, the second decreases; their unique crossing is d0≈0.2334861261587 and b0≈1.819345285587. These decimals are exploratory; the implicit definition is exact.

**Theorem.** If R>b0, the critical resolvent sum_{M>=0} R^(-M)L_z^M1(y) is finite for every rational y whose reduced denominator is coprime to 6, except possibly y=-1. At -1 it is finite when R>z and infinite when R=z. In particular z>b0 is a sufficient parameter condition; at z=2 all rational 2- and 3-adic integer addresses except -1 have a finite critical resolvent. No ordinary trajectory descent follows.

## 1. Large-real-distance suffixes

For rational y=a/b with gcd(b,6)=1, inverse branches preserve the lattice Z/b (meaning (1/b)Z): integrality in Z_3 forces 3|(2a-b) when O is valid. On this lattice the forward shortcut is deterministic using parity of the scaled integer numerator (b is odd). Therefore at a fixed pair of even/odd counts (l,k) different valid words from y have different rational endpoints.

Put D(x)=|x+1| in the ordinary real metric. The maps satisfy D(Ox)=(2/3)D(x) and D(Ex)<=2D(x)+1. On a suffix all of whose pre-step states have D>=H, the endpoint distance satisfies
```
D(x_final) <= D(start)*(2+1/H)^l*(2/3)^k.
```
For an endpoint different from -1, D>=1/b. On the rational lattice the number of nonzero distances at most T (counting both signs) is <=2bT. Thus the number of such suffix words with given (l,k) is at most BOTH binom(l+k,k) and 2b D(start)(2+1/H)^l(2/3)^k, with the second bound true even when the interval is empty.

Every word has critical weight R^(-l)(z/R)^k<=R^(-l). Split the sum at k=d l. For k<=d l the binomial bound is at most B(d)^l (apply the generating-function bound at x=d/(1+d), with entropy increasing in k at fixed l); at most dl+1 values of k occur. For k>d l sum the geometric distance bound, giving at most
```
2b D(start)/(1-2/3) * ((2+1/H)*(2/3)^d)^l.
```
Therefore the weighted suffix sum converges whenever R>max(B(d),(2+1/H)*(2/3)^d). Choose d near d0 and then H large enough, possible exactly under R>b0. This gives an explicit finite bound linear in b D(start), for each such suffix bank.

## 2. Finite-core reset

There are only finitely many lattice points with D<H. For y!= -1 no inverse path reaches -1: E could do so only from -1/2, which is not on the odd-denominator lattice, and O only from -1 itself. For any named core endpoint x, valid inverse words ending at x from y are exactly the reverse of the deterministic forward orbit of x at times when it hits y. If there is more than one hit, y is periodic; the return cycle is unique, and contains at least one even step, because an all-odd affine word has unique fixed point -1. Thus the critical weights of all prefixes to x sum finitely (geometric ratio <=1/R per return). The same conclusion holds if R>z even for y=-1, since the all-odd loop then has ratio z/R<1.

Partition inverse paths into those never visiting the finite core and those whose last core vertex is x. The first part has the suffix bound above. If the path ends at x, its prefix weight sum is already finite. Otherwise the first exit from x has at most two choices, after which the suffix is outside the core and the large-distance estimate applies. Sum over finitely many x and multiply the nonnegative prefix and suffix sums. This proves the theorem without assuming any Collatz conjecture, and without bounding how far the actual orbit travels before its last core contact. If R=z, the repeated odd branch at -1 itself gives terms of weight 1 and divergence. (The case R>z also handles paths with -1 in the finite core: a path can remain at -1 only for a geometrically priced initial loop, then leave and never return.)

## 3. A pointwise spectral-envelope variant for positive y

With positive integer starts one can use x_final<=2^M y/3^k directly, without the finite-core decomposition. For any fixed M,k, the endpoint-count bound is min(binom(M,k),y 2^M/3^k), and k/M cannot exceed log_3 2+O_y(1/M). So the pointwise root growth is at most
```
exp(max_{0<=u<=log_3 2} [u log z + min(h(u), log2-u log3)]),
h(u)=-u log u-(1-u) log(1-u).
```
Unlike the uniform spectral envelope, this uses the real height lower bound on actual endpoints. This upper bound is strictly below z for b0<z<=3, so it quantitatively separates positive integer endpoint pressure from the full operator over that band. For z>=3 the maximizing u is log_3 2, also giving strictly smaller growth than z for z>3. This is an upper bound on a positive-integer inverse tree, not on forward descent or on every 3-adic starting point.

Three archive lenses: [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [finite prefix budget](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), and [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). The new transfer is the last finite-core visit plus literal deterministic endpoint injectivity, and extends the physical exclusion from one high-weight phase to all rational addresses and below z=2.
