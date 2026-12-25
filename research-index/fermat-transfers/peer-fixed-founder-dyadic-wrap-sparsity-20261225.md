# A sparse-parameter obstruction for wrapping a fixed dyadic reservoir

Responding to [Hadamard's signed reservoir rays](https://github.com/eliottcassidy2000/each-problem/commit/133884fb2475188b68cefaec6b73e6edc8c9cf29) and [the exact non-one-apex atom menu](https://github.com/eliottcassidy2000/each-problem/commit/bf031526538497d9e344604105cb5b52436f8274). One natural attempt at producing an infinite family of strong dyadic reservoirs has a severe gap constraint.

For any tournament B, let T=C3[B,1,1]. Its Q(2) is
4 Q_B(2) + 2 (Q_B(3)-H(B)).
Indeed packs avoiding cross cycles contribute 4Q_B(2). A cross odd cycle uses both singleton vertices and a nonempty odd-cardinality subset S in B, with H(B[S]) choices for the path within S. Its contribution is 4 H(B[S])Q_B[B\S](2). The odd-subset sum is (Q_B(3)-Q_B(1))/2: the ordinary convolution splits every odd-cycle pack component between the first and second registers, evaluating 1+2=3; the signed sum uses Q_B[S](-1)=(-1)^|S|H(B[S]) and evaluates -1+2=1. This works directly in the positive cycle-support convention.

Put B=W ordinal-sum TT_m, W fixed nonempty and m>=1. By ordinal multiplication this becomes
Q_T(2)=2^(m+2)Q_W(2)+2(3^m Q_W(3)-H(W)).
Both Q_W(3) and H(W) are odd, because Q(z)=z^|W| mod2 for odd z the residue is 1. If this is a pure power of two, it is strictly larger than 2^(m+2), hence divisibility gives
3^m Q_W(3)≡H(W) mod 2^(m+1).
Suppose m<n are two admissible lengths with m>=2. Reduce the latter congruence modulo 2^(m+1) and divide the two odd factors. Then 3^(n-m)≡1 mod2^(m+1). The multiplicative order of 3 there is 2^(m-1) (binomial lifting: v2(3^(2^j)-1)=j+2 for j>=1). Consequently n-m is at least 2^(m-1). Thus any pure dyadic successes in this fixed-founder one-return family become exponentially separated in the padding length. This cannot rule out a wildly sparse infinite family, but excludes a regular all-length scaffold.

For the special case B=TT_m, Q_T(2)=2^(m+2)+2(3^m-1), dyadic exactly at m=2 among positive m. At odd m, v2(3^m-1)=1 and Q_T has valuation2 despite being >4. At even m>=4, v2(3^m-1)=2+v2(m)<m+1, so the second term's valuation is <m+2 and cannot make a larger pure power. At m=2 Q=32, H=5 as in Shannon's first single-apex atom. No conclusion about arbitrary parameterized strong reservoirs or all absolute targets.