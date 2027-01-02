# Third marked carry: 17/63 height fence for noncube Proth factors

AI-assisted elementary proof extending the [second quotient 3/11 fence](https://github.com/eliottcassidy2000/each-problem/commit/b65bb5ff7f414bcc8b3ef599a1ed4d0d75118d06). This is a genuine smaller asymptotic factor-order boundary. No claim of a prime witness.

**Theorem.** For positive odd noncube k, L=ceil(log2(2k)), n>=100L, composite N=k2^n+1, every prime p|N obeys
    63 v2(p-1) <= 17n+48L.
The leading constant 17/63=0.269841... is smaller than 3/11=0.272727....

Proof. Use the previous note's exact positive factor pair (1+2^h x)(1+2^h y), x<=y odd, h=v2(p-1). Put P=2^h, d=n-3h, j=(x+y)/P, Q=k2^d. Previous proof gives d>=0, h<=n/2 and xj<=2k2^d <=2^(L+d) since y>=Pj/2. Suppose 63h>17n+48L, equivalently 12h>17d+48L. Set t=h-d and e=2d-h. The already proved 3/11 fence gives e=2n-7h >=(n-28L)/11>=72L/11, in particular e>=2. Thus d>t>4L>=2 and h>d+L. We have j<P, and reducing the exact product yields
    x²=j+P u,   xj=Q+u.
Here integer u>=1: u=0 would give x³=Q, forcing cube k. For d>=2, x,j,u all odd. From x>=sqrt(P) and xj<=2^(L+d),
    j<=2^(L+e/2),    j²u < 2^(2L+e).
These sharper *joint* bounds are crucial; independently bounding j and u loses this step.

Now set w=(u²-j³)/2^d, an integer by the preceding resultant. Because 12h>17d+48L implies 3h>4d+12L, we have 3L+3e/2<d. So j³<2^d and w cannot be negative. Also u<2^(2L+e)<2^d (since t>4L), giving 0<=w<u. The exact identity
    k²2^d+2ku+w=j²u 2^t
allows a THIRD positive integer carry v=(2ku+w)/2^t, because d>t. It satisfies
    j²u = k²2^e+v,    1<=v < 2^(L+1)u/2^t.
In particular j² v < 2^(3L+1+e-t). Hence
    j^7 < 2^((7/2)(3L+1+e-t)),   v² < 2^(2(3L+1+e-t)).
Both exponents are strictly below e: the first condition reduces to
    5e-7t+21L+7 = 17d-12h+21L+7 < 0,
and the second to
    e-2t+6L+2 = 4d-3h+6L+2 < 0.
Both follow from 12h>17d+48L and L>=2. On the other hand u²=j³ mod2^d, so (j²u)²=j^7 mod2^e. Since j²u=k²2^e+v, we obtain v²=j^7 mod2^e. The strict magnitude bounds force equality over Z, and unique factorization gives j=s², v=s^7 with s positive odd. Then
    s^4 u=k²2^e+s^7
forces s^4|k² (all odd), and u=s³+c2^e with c odd positive. Thus v2(u²-j³)=e+1 exactly, since e>=2. But the preceding congruence requires this valuation >=d=e+t>=e+2. Contradiction.

This proves the theorem uniformly, without enumerating factors. For the five coefficients L=16,16,16,17,18, the printed theorem begins at n=1600,1600,1600,1700,1800 (the current large-exponent search is well beyond these magnitudes). The order obstruction applies to any base coprime to N, since prime-power orders lift by odd factors.

The new improvement uses the third marked pair (j,v): a bound on their product j²v, then the congruence v²=j^7. It is not the earlier cubic inverse at the 2/7 boundary. A fourth resultant would have to retain the relation between q=(v²-j^7)/2^e and the previous carries, rather than assume these quantities are independent. No conjectural iteration is asserted.
