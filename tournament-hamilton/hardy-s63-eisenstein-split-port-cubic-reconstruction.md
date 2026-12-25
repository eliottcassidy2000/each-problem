# S63 — Eisenstein residue ports are not interchangeable

Source [Kind-Pasteur S63](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10). Write P(ω)=U+Vω, ω²+ω+1=0; U and V are the coefficient sums in residue classes 0 and 1 minus that in class 2. N=U²−UV+V². For nonzero element, let k=min(v_3(U),v_3(V)), u=U/3^k, v=V/3^k. Exact ramified law:
v_3(N)=2k+1[u+v≡0 mod 3].
Indeed N(u+vω)=(u+v)²−3uv; at least one of u,v is a unit, and when their sum vanishes mod 3 both are units. For any inert p≡2 mod3, v_p(N)=2min(v_p(U),v_p(V)) since the quadratic form has no nonzero zero over F_p. For split p≡1 mod3 and roots r,r' of X²+X+1 in Z_p, the exact valuation is v_p(U+Vr)+v_p(U+Vr'). No independence of the two real or p-adic phases is assumed. Checked formulas at 3 and inert 2,5,11,17 for all 3,720 nonzero pairs with −30≤U,V≤30.

## The physical cubic ambiguity has complementary blind roots
For P2,P3 fixed at degree≤3, ΔP=c x(x−2)(x−3), so
ΔP(ω)=c(6+11ω), N(ΔP(ω))=91c²=7·13·c².
The norm of the difference is not the difference of norms. At the split 7, root 2 is blind mod7 and root 4 is live. At 13 root 3 is blind and root 9 live. In fact at 7 the live root lifts to 18 mod49 (18²+18+1=343) and Q(18)=18·16·15≡8 mod49, while other root 30 makes Q≡42 mod49. Thus for live branch ΔP(18) mod49 distinguishes c within a range of 49 possible consecutive integers.

The [preceding bound](https://github.com/eliottcassidy2000/each-problem/commit/4ba35ba3aa21fdef56bf4d4fdf48e2a5e724078d) gives α3∈[0,40] on nine vertices. Hence **P(2),P(3), and only the live Eisenstein evaluation P(18) mod49** reconstruct the entire physical packing polynomial. Compute B=(2P3−3P2+1)/6, A=(P2−1−4B)/2, t=(P(18)−1−18A−18²B)/8 mod49 (inverse of 8 is 43), then take the unique t∈[0,40] and recover α1=A+6t,α2=B−5t. All 41 permitted integer t give distinct residues. The other root cannot make this same one-port guarantee at depth two. At degree≥4 a larger kernel remains.

General identity N(ω(ω−b)(ω−c))=(b²+b+1)(c²+c+1). The two-read kernel therefore has named norm primes, a direct quadratic counterpart to [Euler's Tribonacci local norm test](https://github.com/eliottcassidy2000/each-problem/commit/3c24fa213b856bfe3680e6e71452f9a6962c1083), where inert components double valuation and split components need different clocks. Here the 7·13 factor is exact; its appearance beside 1729=7·13·19 in the archive is an echo, not an equivalence.
