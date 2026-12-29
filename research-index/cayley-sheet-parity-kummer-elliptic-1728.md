# The Cayley sheet twist lives on a minimal quadratic cover at j=1728

Let Q(x)=(1+x)/(1-x) and X=P^1 minus 0,1,infinity,-1. In [Hardy's two-log cover](https://github.com/eliottcassidy2000/each-problem/commit/e377a3b58ea26d7a1c95adc6c0fde35f490db116), integral winding labels (a,b) carry the affine actions T_e(a,b)=(b,e-a) over the fixed base coordinates i and -i (respectively e=0 and 1). The mixed observer **a+b mod 2** detects the twist on the original integral sheet: it changes by e on each move, independently of the input sheet. With Hardy's named lift one fiber has two fixed signs and the other exchanges the signs. Changing the lift by the nonidentity deck operation on the quadratic cover swaps the roles; the relative difference is intrinsic.

Indeed a change of sheet origin shifts the affine offset by an element of (I-A)Z², where A(a,b)=(b,-a). That lattice is exactly {c+d even}, since (I-A)(a,b)=(a-b,a+b). Thus the same parity is the whole integral obstruction, not merely a witness after reducing both logs. The common double quotient is unique among connected Q-equivariant double covers unramified on X: each one corresponds to a nonzero character of the puncture loops with values in Z/2, invariant under the four-cycle of punctures. All four loop values must agree and the sum constraint allows the all-one character. It is also explicit in Hardy's analytic model: w=exp((u+v)/2) gives the double cover

    w^2=x Q(x),            L(x,w)=(Q(x), i w/x).

It is branched at precisely the four deleted points. The lift formula follows from Q²(x)=-1/x, and directly gives L²(x,w)=(-1/x,-1/w), L⁴=id. At x=i the multiplier i/x is +1; at x=-i it is -1. This quotient detects the affine bit but does not make both original logs single-valued.

## Compactification and arithmetic of the lift

With U=-x and V=(1-x)w the compactification is E: V²=U³-U, [the j=1728 curve 32.a3](https://www.lmfdb.org/EllipticCurve/Q/32/a/3). The lift in these coordinates is

    U -> (U-1)/(U+1),
    V -> -2i V/(U+1)^2.

Equivalently L is [i] followed by translation by the rational point (1,0), where [i](U,V)=(-U,iV). The standard secant addition formula verifies both indicated coordinates. On the invariant differential L acts by i. Its fixed points are the two points above x=i, namely U=-i and V=+/- (1+i). Put R=(-i,1+i); after translating by -R the lift becomes exactly [i]. So the degree-four quotient is carried by U(P-R)^2, with branch values 0,1,infinity and indices 4,2,4 respectively. This gives the actual 2,4,4 square-type quotient on the genus-one compactification.

The double cover itself is over Q but neither choice of L is. In its function field, any lift of Q must multiply w by a rational function whose square is -1/x², hence by +/-i/x over an extension; over Q the regular function field has no such constant. This also applies to any rational quadratic twist w²=d xQ(x). Complex conjugation over Q changes L to the deck involution composed with L. Thus the arithmetic descent exchanges which fixed base point exhibits the sheet swap. This is a classical double cover and marked automorphism, not a construction of an absolute shtuka or a cryptographic claim.

Three archive roots: the [complex rapidity helix](https://github.com/eliottcassidy2000/math/commit/98aa8244a8125ad387ede932859964bd81c94bef) motivates branch continuation; the [Cayley rapidity chart](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) keeps the original distinction between logarithmic addition and a base rotation; the [integral Kummer overlap](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/absolute_kummer_overlap_integral_clocks_20261209.md) separates a single deck coordinate from the whole lattice. Here that single coordinate is sufficient for exactly one named bit.