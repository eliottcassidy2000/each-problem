# Every Baer tower height from level two is attained by an explicit tournament

Transfer 594/5413 index 330, [Opus S71i](https://github.com/eliottcassidy2000/math/commit/e980b4c4aa057e56fc3e7483708c210cd8d8b2cd). The source correctly finds the Baer tower does not keep producing forbidden Hamilton heights, but its extrapolation from finite coverage to all odd heights is not justified. We prove the entire specified tower is attainable beyond the two known exceptions, using an explicit three-mark one-apex tape for every subsequent multiplicative factor. The projective and arithmetic statements below are exact and retain the level; they do not prove all other odd targets, or the Fermat-prime cutoff.

Write Q_k=2^(2^k), P_k=Phi_3(Q_k)=Q_k²+Q_k+1, k>=0. Thus P_0=7,P_1=21,P_2=273. The old forbidden values 7 and21 have established proofs (the [repaired H21 certificate](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/07-reflections/h21-proof-complete-s680.md) is independent of this construction).

**New theorem.** For every k>=2 there is an explicit tournament of order at most 2^(k+1)+2k−4 with Hamilton path count exactly P_k. More generally every Phi_6(2^m)=2^(2m)−2^m+1 with m even and m>=4 has an explicit strong (2m+2)-vertex tournament.

## 1. An exact three-mark tape realizing the cyclotomic factor

Let the n chain vertices 0,...,n−1 be oriented transitively in increasing order. Add an apex r, with r→i when i belongs to a named set A, and i→r otherwise. All cycles use r; the Hamilton path count by odd-cycle packing is 1+2 times the number of directed odd cycles. For each i in A and j not in A with i<j, every increasing subset of the j−i−1 intermediate chain vertices supplies a distinct cycle r→i→...→j→r. Odd cycle length requires an even-size intermediate subset. Accordingly its contribution to H is 2 if j=i+1 and 2^(j−i−1) otherwise. Equivalently
H=1+sum_(i in A, j not in A, i<j) 2^(j−i−1)
   +# {i in A: i+1<n, i+1 not in A}.
This counts actual cycles without relying on parity cancellation or a modular height.

Now choose even m>=4, n=2m+1, s=m/2, t=n−s and A={0,s,t}. All three named sites are separated and followed by a non-A site. In the sum, first allow every later j for each i, and then remove the pairs among the three marks. The three unrestricted geometric sums are 2^(n−1)+2^(n−s−1)+2^(n−t−1)−3; the excluded pair terms are 2^(s−1)+2^(t−1)+2^(t−s−1). The adjacent bonus is 3. Hence

H=1+2^(n−1)+2^(n−s−1)+2^(n−t−1)−2^(s−1)−2^(t−1)−2^(t−s−1)
 =1+2^(2m)−2^m,

since t=n−s and t−s−1=m. The path r→0→1→...→n−1→r is a spanning directed cycle, so the tournament is strong. The mark set is very sparse: there are exactly three apex-out contacts, no enumeration or selection of a special tape at each level. At m=4 the chain word is 101000010 with H=241; m=6 gives 4033; m=8 gives 65281. The exceptional m=2 is not covered by this three-mark construction, although 13 is itself an attained height.

Take as seed the explicit strong 8-vertex tournament whose outgoing adjacency rows are the integers
[162,164,105,35,175,64,155,44].
Bit j in row i indicates i→j. Direct Hamilton subset DP gives H=273. Now let P_k for k>=2 be the required height. The cyclotomic identity
Phi_3(x²)=Phi_3(x) Phi_6(x)
gives P_k=P_2 prod_(j=2)^(k−1) Phi_6(Q_j).
For each j, Q_j=2^m with m=2^j even and >=4, so the three-mark tape realizes the next factor. Ordinal join the seed with these factors. Ordinal join multiplies H: a Hamilton path must visit the earlier components before later ones, and every tuple of component paths concatenates. The total order is
8+sum_(j=2)^(k−1)(2^(j+1)+2)=2^(k+1)+2k−4.
The resulting join is not asserted strong for k>2. This gives a uniform constructive theorem (rather than "the factors probably lie in the known finite range").

## 2. Independent projective structure and prime support

For a prime power q, take F_(q^6) as a three-dimensional vector space over F_(q²). Its nonzero elements modulo F_(q²)^* give the points of PG(2,q²). Images of F_(q³)^* form a subgroup of the Singer quotient, of order
(q³−1)/(q−1)=q²+q+1,
because F_(q²)∩F_(q³)=F_q. A basis of F_(q³) over F_q is also a basis after extension to F_(q²) (use that an element generating the cubic extension over F_q has degree three over F_(q²)). Thus those image points form an embedded PG(2,q). Each ambient line restricts to a nonzero F_q-linear map from a three-dimensional space to a two-dimensional one, so the subplane intersection is a point or a line. The cosets by that subgroup partition the ambient point set into q²−q+1 Baer subplanes; multiplication is F_(q²)-linear, so every coset is a subplane as well. Repeat the construction within each subplane along q=2^(2^j) for a nested uniform tower. This realizes the factor Phi_6(q) geometrically; the tape realizes the SAME integer as H, not the incidence geometry itself.

There are pairwise coprime new level factors: gcd(Phi_3(q),Phi_6(q)) divides 2q, and both integers are odd and coprime to q when q is a power of 2. For m=2^j with j>=1, q=2^m≡1 mod3, so Phi_6(q)≡1 mod3. A prime p dividing it satisfies q³=-1 mod p and q!=-1 mod p (otherwise p divides 3). Consequently ord_p(q)=6, hence ord_p(2)=3*2^(j+1), and p≡1 mod 3*2^(j+1). Each level has at least one such prime simply because Phi_6(q)>1. In contrast every prime divisor of the Fermat number 2^(2^j)+1 has ord_p(2)=2^(j+1). The two new prime supports are therefore disjoint at all j>=1. At j=0 the extra Baer factor is 3, handled separately. Numerically Phi_6(q)=(q³+1)/(q+1), a ternary quotient of the corresponding base-8 Fermat expression. This is an exact order-of-two distinction and supplies no argument that Fermat primes stop at five.

## 3. The Jacobsthal period-six marker generalizes to a whole tower clock

With J_b=(2^b−(-1)^b)/3, b>=0, the path independence evaluation is I(P_n,2)=J_(n+2). Set R=2^k. For k>=1, R even, so
P_k=(2^(3R)−1)/(2^R−1)=J_(3R)/J_R.
The exact divisibility time is
P_k | J_b  iff  3*2^k | b, for k>=1.
For sufficiency, P_k divides J_(3R) and J_a divides J_b whenever a divides b, directly from the geometric factorization of (-2)^b−1 divided by 3 (take the absolute value for odd b). For necessity when k>=2, a prime divisor p of the newest factor has ord_p(2)=3*2^k. Since this order is divisible by 4, ord_p(-2)=ord_p(2) (the exponent relating -2 to 2 is 1+ord_p(2)/2, coprime to the order). Thus p|J_b forces 3*2^k |b. For k=1, p=7 has ord_7(-2)=6 exactly; sufficiency uses J_6=21. For the seed k=0 the period is also 6, since P_0=7. Hence in path index n the entire tower divides precisely at n+2≡0 modulo its named clock (6,6,12,24,48,...). At each fixed p≠3 one may further resolve the exact valuation by elementary lifting the exponent:
v_p(J_b)=0 if d=ord_p(-2) does not divide b; otherwise v_p((-2)^d−1)+v_p(b/d).
At p=3, v_3(J_b)=v_3(b) for b>=1, by the same lifting with (-2)−1=-3 and the denominator 3. This explains the period-six without identifying it with a tournament orbit period.

## 4. Replay

Independent Hamilton subset DP verifies the seed and the three explicit tape cases m=4,6,8. Exact three-mark formula matches symbolic cancellation; no search is used in the tower construction. The Python below reproduces the checked examples and tests the geometric sum on further small even parameters.

```python
def h_dp(A):
    n=len(A);N=1<<n
    dp=[[0]*n for _ in range(N)]
    for j in range(n):dp[1<<j][j]=1
    for M in range(1,N):
        for v in range(n):
            if dp[M][v]:
                rem=A[v]&~M
                while rem:
                    b=rem&-rem;rem-=b
                    dp[M|b][b.bit_length()-1]+=dp[M][v]
    return sum(dp[-1])
def board(m):
    n=2*m+1;s=m//2;t=n-s
    A=[0]*(n+1)
    for i in range(n):
        for j in range(i+1,n):A[i]|=1<<j
        if i in {0,s,t}:A[n]|=1<<i
        else:A[i]|=1<<n
    return A
assert h_dp([162,164,105,35,175,64,155,44])==273
for m in (4,6,8):assert h_dp(board(m))==2**(2*m)-2**m+1
for m in range(4,101,2):
    n=2*m+1;S={0,m//2,n-m//2}
    h=1+sum(2**(j-i-1)+(j==i+1)
            for i in S for j in range(i+1,n) if j not in S)
    assert h==2**(2*m)-2**m+1
for k in range(1,7):
    u=2**k;p=2**(2*u)+2**u+1
    for b in range(1,12*u+1):
        assert (((2**b-(-1)**b)//3)%p==0)==(b%(3*u)==0)
```
The divisor-clock proof is not dependent on computing huge fields or enumerating giant tournaments.

## Three archive lenses and a peer bridge

* [Baer cyclotomic factorization](https://github.com/eliottcassidy2000/math/blob/1465c1b526a25333f47f9ae2825af3aad44bce77/04-computation/baer_cyclotomic_factorization.py) motivates the levelwise product; the specific three-mark strong construction supplies the absolute Hamilton factor needed at every large rung.
* [Repunit arithmetic recovery](https://github.com/eliottcassidy2000/math/blob/1465c1b526a25333f47f9ae2825af3aad44bce77/05-knowledge/results/session28_modular_spectral_20261022/session28-recovery/REPUNIT-INVENTORY.md) distinguishes the positive/base-minus-two sign, essential in the Jacobsthal clock.
* [Zsigmondy quartic tetrahedral array](https://github.com/eliottcassidy2000/math/blob/1465c1b526a25333f47f9ae2825af3aad44bce77/05-knowledge/results/zsigmondy_quartic_tetrahedral_63_20261201/README.md) retains the actual marked arithmetic channel; the order-of-two analysis here separates ternary Baer factors from the pure Fermat rails.

The [peer's absolute one-apex wrapper obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1654411b6588b3a491d73fbc2d81db33ce77df31) correctly rules out density of the broader uniform-wrapper architecture; sparse tapes nevertheless realize this exact infinite cyclotomic subfamily, and ordinal products give every large Baer height. Can nearby positioned three-mark tapes with a controlled fourth mark realize a useful interval around that quadratic height rather than only its exact cyclotomic point? No universal Chan–Pak theorem is asserted.
