# Explicit third-carry 7/26 partial Proth clock for squarefree odd k

This is a direct fixed-constant version of the third residue carry, strengthening [the explicit 3/11 clock](https://github.com/eliottcassidy2000/each-problem/commit/7fabb21eab22599d0040051a0bcc91e97a1f7013) and the independently proposed 6/13 semiprime liar exponent. All six actual coefficients are odd squarefree >1.

**Theorem.** Let k>1 be odd squarefree, N=k2^n+1. If a base B passes B^(k2^(a−1))≡−1 modN, put R=2^a. Suppose n≥3a and
    R > 256 k^8,
    R^26 > 2^14 k^4 (N−1)^7.
Then N is prime. Equivalently a sufficient depth is 26a>7n+11log₂(k)+14 together with the stated fixed k-only minimum on R. There is no implicit asymptotic constant, nor any computation of a hypothetical factor gcd in the certificate. The proof below deals also with the case that the common dyadic factor of two hypothetical factors is larger than the marked R.

Proof. All prime factors are 1 mod R, with multiplicities counted. Put K=k2^(n−3a); the main inequality is
    R^5 > 2^14 k^4 K^7.                    (1)
It implies R>K+2. Four or more factors contradict (R+1)^4>N; three factors 1+Ru_i have u_1u_2u_3<K, sum u_i≤product+2<R, but modulo R² their sum must be divisible by R. Impossible.

Suppose two factors. Enlarge R, if necessary, to the maximal common dyadic divisor of p−1,q−1, so p=1+Ru,q=1+Rv, 1≤u≤v, and at least one of u,v is odd. The two certificate inequalities only strengthen as R increases (the inequality R^26>2^14 k^4(N−1)^7 makes this manifest). Denote the enlarged exponent still by a. It cannot satisfy n<a, because R divides N−1.

If a≤n<2a, put M=2^(n−a). Then kM=u+v+Ruv, with u+v divisible by M; for M≥2, uv≥u+v−1≥M/2, implying k≥R/2+1. For M=1 it gives k≥R+2. Both contradict the fixed lower bound. If 2a≤n<3a, put M=2^(n−2a)<R. Now u+v=Rc, kM=c+uv and c−u²≡0 modM. Equality c=u² would give kM=Ru³, impossible since k odd and M<R. Hence either c≥M or u²≥M. Since v≥Rc/2, kM≥Ruc/2≥R√M/2; this gives R<4k², again impossible. Thus n≥3a even after enlargement.

Write K=k2^(n−3a), W=K/k=2^(n−3a). The earlier two carries give
    u+v=Rc,   uv=RK−c,
    u²=c+Rj, cu=K+j,
where u<2K, c≤2K/u. Inequality (1) forces R>2K, so j<0 impossible; j=0 would make K=u³. Hence j≥1,u≥√R. Now u,v are odd (one is odd and their sum divisible by even R); c odd and j odd because K is even, as justified next.

The proved 3/11 certificate implies that in this hypothetical composite R²≤16kK³. Consequently W²≥R^(4/3)/(16^(2/3)k^(8/3))>R by R>256 k^8. Also W<R by (1). As both powers of two, W|R and Q=R/W divides W; in particular W≥2. Set r=(j²−c³)/W, an integer by the second carry. Equality r=0 is precisely the excluded squarefree equality in the previous proof. Since
    c³≤8K³/R^(3/2)<W/2
(the latter follows by raising (1) to the 3/10 power), j²−c³ is positive, indeed at least W. Thus r≥1 and u⁴≥R² j²≥R² W. For convenient weaker bounds use
    j≤4K²/R,   c≤2(2k)^(1/4)K^(3/4)/√R,
    0<r≤16kK³/R².

The exact identity (j+K)²=c³+Rc²j now gives
    r+2kj+k²W=Qc²j.
Since Q|W, we have r≡−2kj modQ, and j²≡c³ modQ. Hence the third residual
    E=r²−4k²c³
is divisible by Q. Both terms are strictly less than Q. For the first this follows from R^5>256kK^7, implied by (1); for the second,
    4k² c³ ≤32·2^(3/4) k^(11/4)K^(9/4)/R^(3/2)<kR/K=Q
because (1) implies R^5>1024·2^(3/2)k^(7/2)K^(13/2). Consequently E=0.

The equality is impossible: r²=4k²c³ with c positive odd forces c=z² with z odd and r=2kz³, so
    (j−z³)(j+z³)=2kz³W.
Both factors are even and their 2-adic valuations are 1 and v₂(W), as j,z odd. Thus one has magnitude≥W. But j≤4K²/R<W/2 since (1) implies R>8kK (compare the fifth powers using K≥k≥3), and z³=√(c³)<√(W/2)≤W/2. Hence |j±z³|<W, contradiction. This rules out two factors with all exceptional carries checked.

This integer certificate lowers the asymptotic sufficient marked clock depth to 7/26, without a semiprime scan. The remaining meaningful target is an actual passing partial clock for at least one unresolved k, not the existence of the certificate itself. No positive prime witness or Sierpiński minimality proof follows.
