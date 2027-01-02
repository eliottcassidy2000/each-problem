# Polynomial bit length for all compatible gap-divisibility prescriptions

For m ordered residues modulo D satisfying the [no repeated nonzero prime-power residue criterion](https://github.com/eliottcassidy2000/each-problem/blob/71fac62cb244a05f2cd5c015ed5053a5e6533e33/sierpinski-78557/lagrange-prescribed-residue-gap-lift-and-exact-anchor-coloring.md), there are increasing positive lifts b with **every numerical difference dividing both endpoints**, and
$$
 \log(2+\max b_i)\ll m^2\log(2D)+m^3\log^2(2m).
$$
This replaces the factorial bit bound of direct repeated translation. It also avoids the huge resultant in a [single-dilation construction](https://github.com/eliottcassidy2000/each-problem/commit/7cfeac1f7a8b150b79b789e00958285012764b99). This is an existence and finite search bound for the offsets, not polynomial running time and not a length bound on the binary expansions of the raw Sierpiński terms.

## 1. Preassign the small primes and the named primes

Call primes up to 2m and primes dividing D protected. For each such q, set $e=v_q(D)$, possibly zero, and $h=\lceil m/(q-1)\rceil$. Extend the prescribed residues to precision $q^{e+h}$. Leave each nonzero residue mod $q^e$ unchanged as its least representative. To the zero rows on this coordinate assign distinct first nonzero digit tokens $u q^{e+j}$, $0\le j<h$, $1\le u<q$. There are enough. Each pair now has difference of valuation exactly the smaller of its two valuations: if valuations tie the leading unit digits differ. This persists under arbitrary further lifting.

Use CRT to form these classes modulo $W=\prod q^{e+h}$ over protected primes. Put $S=\log(2D)+m\log^2(2m)$. Then $\log W=O(S)$: the extra powers at primes dividing D above 2m cost at most another $\log D$, and
$\sum_{2\le t\le2m} (1+m/(t-1))\log t=O(m\log^2(2m))$.
It remains to ensure each unprotected prime occurs in **at most one pair difference**. It can then be corrected by one final translation.

## 2. An elementary finite avoidance estimate

For K distinct primes $p>2m$, each with at most m forbidden residues, any integer interval of length
$$
 Y\ge \exp(C_0 m\log^2(2m(K+1)))
$$
has a survivor, with an absolute constant. Here is a proof to make the dependence on a growing m explicit. Let $z_p$ be the forbidden fraction and $\lambda=\sum z_p\le m(1+\log(K+1))$ by comparison with the harmonic sum. The independent density is at least $\exp(-2\lambda)$ as $z_p<1/2$. Use the odd Bonferroni truncation J, the first odd integer at least $16(1+\lambda)$. In the independent model it loses at most
$$
 \lambda^{J+1}/(J+1)!\le(e\lambda/(J+1))^{J+1}<\tfrac12 e^{-2\lambda}
$$
by the next even truncation. For the actual interval, a j-fold intersection is a union of at most $m^j$ residue classes by CRT, so the absolute rounding loss in the count is at most $\sum_{j\le J}\binom Kj m^j\le (J+1)(1+Km)^J$. Taking $C_0$ large enough makes this strictly less than $Y e^{-2\lambda}/2$. The case K=0 is immediate.

## 3. Private outside primes and a single translation

Take $Y=\lceil\exp(C S)\rceil$ for a sufficiently large absolute C. Choose provisional lifts successively in the given order, putting the i-th in $[(i-1)WY,iWY)$, in its class modulo W. For each unprotected prime dividing any previous difference, forbid all the earlier residues modulo that prime. The progression parameter has Y consecutive choices; W is a unit at these primes, so the estimate applies.

Indeed there are $K\le m^2\log_2(mWY)$ such primes. Hence
$$
 m\log^2(2m(K+1))=O\big((1+\log^2(C+2)) S\big)
$$
with absolute implied constant: write $S/m=\log^2(2m)+\log(2D)/m$ and use $\log^2(1+x)=O(x)$ for nonnegative x. The requirement on C is consistent since $C/(1+\log^2(C+2))$ tends to infinity. Alternatively one can double Y until the explicit Bonferroni bounds hold with this upper bound on K.

An unprotected prime that did not divide an old difference cannot divide two new differences, since subtraction would put it on an old difference. An unprotected prime already used is excluded by construction. Thus outside primes belong to at most one pair each.

Now translate by a multiple of W. For every unprotected prime power occurring exactly in a difference, specify the translation to be the negative of either endpoint modulo that power. There is no conflict. By CRT a positive translation at most W times the product of all positive differences suffices. This preserves every protected valuation test and makes all remaining prime powers divide their two endpoints. The product bound is at most $W(mWY)^{\binom m2}$, proving the claim. For a negative anchor, add another multiple of the same translation modulus if necessary to make every exponent positive; this costs at most an additive logarithmic term in the anchor's magnitude.

In particular a prime anchor of order D realizes its full $m=1+\sum_{q^a\parallel D}a(q-1)$ budget at polynomial bit length in m alone: $\log D\le(m-1)\log2$. No unbounded family of anchors, or actual prime on any of the five open rows, follows from this height improvement.