# S205: the sharp log-periodic partial-converse clock

**Proved distinct-image upper bound for every physical balanced O/Z seed, sharper than the input capacity.** Source [S205 arithmetic reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session205/finite-oz-tail-bank/ARITHMETIC_REDUCTION.md) and [scope audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session205_apex_scope_audit_20261106/S82_SCOPE_CORRECTION.md). Also read the subsequent [root involution](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/root-oz-noncofiniteness/ROOT_OBSTRUCTION.md), [weighted capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/weighted-parameter-capacity/WEIGHTED_CAPACITY.md) and [THM-4888 partial involution](https://github.com/eliottcassidy2000/math/blob/85ded70955a2546465dc151e4cd839cdab79a0ef/01-canon/theorems/THM-4888-finite-oz-banks-mod3-law-involution-rigidity-residue-confinement.md). These establish the ingredients; the same-parity collision mass is computed here.

## Theorem

Write H(m)=1+2m−Q(m), T(m) the archived root converse involution, acting by reverse complement of the n−1 lower digits of every length-n parameter. For parity b=0,1, let C_b(Y) count positive m such that H(m)<=Y and m,T(m) both have parity b.

There are exact dyadic-phase functions F_b with C_b(Y)=Y F_b(Y)+O(sqrt Y), F_b(2Y)=F_b(Y). Their universal sharp extrema are

    min F_0=log(10/9), max F_0=log(8/7)
    min F_1=log(5/4),  max F_1=log(9/7).

Both minima are at Y/2^floor(log2Y)=5/4 and both maxima at 7/4. They are not constant and cannot be replaced by a single limiting collision coefficient.

For any actual balanced seed s=(h,2d,e,d) with d>1, H_s=dH+h−d−e b. The number of distinct outputs in parity input half b up to X is at most

    (X/d) [c_b−F_b(X/d)/2] + O_s(sqrt X),

where c_0=log(4/3), c_1=log(3/2). In particular the total distinct-image upper coefficient is at most

    [log2−(1/2)log(25/18)]/d.

The two halves may be combined by a union upper bound; no additional accidental collision assumption is made. Root d=1 still has the stronger full-converse bound.

## Proof of the phase law

Within a length-n shell set x=m/2^n, y=T(m)/2^n. Both lie in [1/2,1), and the digit approximation in S205 gives H(m)=2^(n+1)xy+O(n). The same bit-reversal grid as the source produces asymptotically independent x,y; explicitly their prefixes arise from opposite disjoint end banks. In this parametrization m parity is 0 iff y lies in [3/4,1), T(m) parity is 0 iff x lies there (for n>=2). The parity-one half is J_1=[1/2,3/4), the parity-zero half J_0=[3/4,1). Boundary equality is handled using half-open intervals, and the one-bit shell contributes O(1).

Let A_b(z) be the area in J_b² under xy<=z. The monotone product boundary meets O(2^(n/2)) cells of the balanced grid; the two parity walls are dyadic grid lines. The O(n) digit correction is absorbed into that discrepancy. Thus the count equals the sum of 2^(n+1) A_b(Y/2^(n+1)) over n>=1, with total O(sqrt Y). Extend the sum to all integer n, changing it by O(1). Divide by Y to define F_b and shift the summation index for period doubling.

For a general square [a,b]², A(z)=0 for z<=a², A(z)=z log(z/a²)−z+a² for a²<=z<=ab, A(z)=(b−a)²−b²+z+z log(b²/z) for ab<=z<=b², and A(z)=(b−a)² above b². Normalize 1<=Y<2. The two numerators simplify to

    Y F_0(Y)=1/8+2 A_0(Y/2)
    Y F_1(Y)=1/8+2 A_1(Y/2)+4 A_1(Y/4).

On [1,9/8] the derivative numerators Y²F'_b are respectively −1/8 and −1/8. On [9/8,3/2] they are Y−5/4; on [3/2,2] they are 7/4−Y. Hence both minima and maxima follow, including the stated logarithmic values by substitution. The periodic boundary values at Y=1,2 agree. The functions are Lipschitz on the phase circle, so fixed additive changes in Y cost only O(1).

For balanced seeds the archived exact arithmetic formula gives H_s(T(m))=H_s(m) whenever the parities agree. Each two-element orbit within that parity half can be charged one instead of two; fixed points are O(sqrt X) by the archived reverse-complement condition. Apply the exact parameter capacities c_b (weighted capacity source) and subtract C_b/2. The displayed sum uses the simultaneous minima; this is uniform in target phase. The result is an upper bound from named collisions, not an assertion that all collisions are explained by conjugation.

For any fixed odd p with g=gcd(d,p), within the coset a=h−d−e b mod g, the same estimate is multiplied by g/p, with error o_(s,p)(X); outside it zero. Indeed the prior root digit-chain conditional residue result survives prescribing the first two bits and last bit, hence the same-parity square region, as its clipping argument works with both extra dyadic walls. This strengthens the weighted finite-bank obstruction in every fixed modular class. It does not claim an obstruction for all possible banks.

## Exact controls and crosswalk

At Y=2^20, C_0=131071 and C_1=254592. At 5*2^18 they are 138095 and 292482; at 7*2^18 they are 245025 and 461166. Direct enumeration of the Q recurrence and the two boundary bits agrees with the phase minima/maxima. In fact C_0(2^n)=2^(n−3)−1 for n>=3: all shorter shells contribute their first-lower-bit-one, last-bit-zero words; at length n or above the same-parity upper square has H>2^n. The latter uses g(v)>=1+v rho(v) from S82, giving H>=m(2−u)+1−x, with x>=3/4,u<1/2. The two constrained bits are distinct for lengths≥3.

Three archival lenses: S205 scalar arithmetic reduction, S206 weighted parity lanes, S204's product-law dyadic shell cut. [Littlewood S144's exact residue-filter observer](https://github.com/eliottcassidy2000/each-problem/commit/17070abec15c758ededd5facd295bcd6874dd2ad) provides a useful comparison: an aggregate mean can hide the named phase register. Here the dyadic clock survives in a genuine physical collision upper bound. The unrestricted O/Z finite-bank and Chan–Pak questions remain open.
