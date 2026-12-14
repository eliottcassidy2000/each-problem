# Two exponent clocks for forced companion rows

These are local results about Erdős–Straus divisor rows, not a coverage theorem. The usual row is X=(P+r)/4 and N=PX; an unordered representation is an inversion orbit of divisors F of N² with F/N=-1 mod r. The [cubic example](https://github.com/eliottcassidy2000/math/blob/af47fe91d292723bfa0f5396d1c1753f1d105016/research/erdos_straus_companion_cubic_exception_20261214.md) has X=2d³ at r=2d+1. There are two different continuations, depending on what is held fixed.

## Keep the power of two fixed

Suppose d and r=2d+1>17 are primes, d=3 mod 4, and X=2d^h with h≥1. Write L=ord_r(2). Since r=7 mod 8, 2 is a square modulo r; L divides the odd prime d, so L=d (the argument actually only uses L odd and L>4). The companion phase P=4X-r=-1 mod r holds exactly when (-2)^(h-3)=1 mod r, i.e. when h=3+2Lk for an integer k≥0. Also P=-1 mod d. If P is prime, its row has **exactly 9k+2** unordered representations.

Indeed use centered exponents x,b,y for P,2,d. The congruence is 2^(b-y)(-1)^(x+y)=-1. Since 2 has odd order, this is equivalent to y=b+Lj and x+y odd. For each b in {-1,0,1} and h=3+2Lk, the y bound is precisely -2k≤j≤2k. A fixed even j provides 4 pairs (x,b); a fixed odd j provides 5. There are 2k+1 even and 2k odd j, and inversion divides the total by two. This is not the [power family that changes the valuation of 2 along with the exponent of d](https://github.com/eliottcassidy2000/abstract-structures/commit/fe9dc4bd6e913706ddce43863b7250f31213606e). For prime ports bigger than 3, that other family also has P=-1 mod 3: a safe-prime pair has d=-1 mod 3 and hence 2d=1 mod 3. For our fixed-2 family, h is odd, giving P=8d^h-2d-1=-1 mod 3 by d³=d mod 3. Neither pure family accesses the hard progression. No assertion that the higher fixed-2 rungs have prime input is needed.

## Keep the input fixed and move along a chain

Let r_i=2^i A-1 be L_c successive prime ports, all bigger than an odd prime ℓ. Take P=1 mod ℓ, and write X_i=(P+r_i)/4 where these are integer rows. Put t=ord_ℓ(2). Exactly min(L_c,t) residue classes of A mod ℓ are ruled out by primality of the ports: A=2^(-i) for 0≤i<L_c. Among the remaining classes, precisely A=0 forces ℓ into the X_i; every other permitted class keeps ℓ out of **all** the X_i. Therefore, if 2 is primitive modulo ℓ and L_c≥ℓ-1, ℓ is forced into every row. If 2 is not primitive, the length alone never forces this locally.

On the hard progression this gives the mandatory factor 3 at length two and an additional mandatory factor 5 at length four. It does not yield a mandatory 7 at length seven (the order of 2 modulo 7 is three). In particular a row model with only the prescribed core 6d cannot be extended unchanged down a four-prime chain whose ports exceed 7, even if private primes can otherwise be chosen freely: the supposedly private part has a shared factor 5.

The full local depth clock is exact. Set u=v_ℓ(P-1) and v=v_ℓ(A). If u≠v then all v_ℓ(X_i)=min(u,v). If u=v then, for j≥1,
[
v_\ell(X_i)\ge v+j\quad\Longleftrightarrow\quad
2^i\equiv-\frac{(P-1)/\ell^v}{A/\ell^v}\pmod{\ell^j}.
]
Thus at each precision the higher-valuation indices are empty or a single class modulo ord_(ℓ^j)(2). This is a valuation statement, not independence of prime cofactors.

For a sharp finite comparison take ports (11,23,47), P=17384641: each is on the minus phase and none of the X_i is divisible by 5. On (179,359,719,1439), take P=2146335442046881: all four ports are on the minus phase, P=1 mod 840, and the 5-valuations are (1,1,2,1). For verification in the latter case P-1=2^5·3·5·7·53·887·13588103. Base 22 has order P-1 modulo P: the full power is 1, and at exponents (P-1)/q for the successive distinct prime factors the residues are 2146335442046880, 1900856963368433, 1214907552232632, 623319868448158, 336120708841687, 1777010463791874, 1543025955546474. Trial division verifies the listed factors, the ports, and P=17384641. The element of order P-1 is a primality certificate for the larger input.

**Next test:** use the shared valuation clocks to recompute sharp achievable count vectors on chains of length four and above, allowing the compulsory 5-coordinate instead of imposing unrelated one-edge strata.
