# Fourth marked carry: 38/143 Proth factor-order fence

AI-assisted elementary proof, extending [the second carry](https://github.com/eliottcassidy2000/each-problem/commit/b65bb5ff7f414bcc8b3ef599a1ed4d0d75118d06) and [third carry](https://github.com/eliottcassidy2000/each-problem/commit/7b59a8c959279c2b10655b2ac6718635d0e74b44). The new leading constant 38/143=0.265734... is strictly below 4/15 and 17/63.

**Theorem.** For positive odd noncube k, L=ceil(log2(2k)), n>=400L, and composite N=k2^n+1, every prime p|N obeys
    143 v2(p-1) <= 38n+96L.

Proof. Use the marked factor pair (1+2^h x)(1+2^h y), x<=y odd, h=v2(p-1). As in the preceding notes, d=n-3h>=0, j=(x+y)/2^h, xj<=2^(L+d), and h<=n/2. Suppose 143h>38n+96L, equivalently 29h>38d+96L. Put t=h-d, e=2d-h. Thus t>3L and h>d+L. From the preceding 17/63 fence,
    e-t=3d-2h=3n-11h >= (2n-528L)/63 > 4L.
In particular d>e>t>2, since d=e+t. The earlier exact integer identities apply with positive odd j,u:
    x²=j+2^h u,  xj=k2^d+u,
    j<=2^(L+e/2), j²u<2^(2L+e),
    w=(u²-j³)/2^d in Z.
We must NOT assume w>=0 below the 4/15 boundary; this is the new sign audit.

The squared equation gives
    2^t j²u=k²2^d+2ku+w,
so v=(2ku+w)/2^t is an integer and j²u=k²2^e+v (hence v odd).
If w<0, then j³>2^d and j>2^(d/3). Consequently
    2ku < 2^(3L+e-2d/3),
    |w| <= j³/2^d <= 2^(3L+3e/2-d).
Both bounds are strictly below 2^(t-1): the required inequalities reduce respectively to 2h>7d/3+3L+1 and (5/2)h>3d+3L+1, both implied by 29h>38d+96L for L>=2. Thus |2ku+w|<2^t forces v=0. But j²u=k²2^e is impossible by oddness. So w>=0, v>0. Also u<2^(2L+e)<2^d, giving w<u.

Now put
    W=(2kv+w j²)/2^t = j² v - 2k³ 2^(e-t).
The equality follows by multiplying 2^t v=2ku+w by j² and substituting j²u=k²2^e+v. Since e>t, W is a positive odd integer. Its JOINT capacity with j is
    j² W < 2^(4L+2+e-2t).
Indeed v<2^(L+1)u/2^t yields 2k v j²<2^(4L+1+e-t); and w j⁴<=u²j⁴/2^d<2^(4L+2e-d)=2^(4L+e-t). Divide their sum by 2^t.

From u²=j³ mod 2^d and j²u=k²2^e+v we already have v²=j^7 mod 2^e. Multiply by j⁴ and use the new exact equality j²v=2k³2^(e-t)+W:
    W² = j^11 mod 2^(e-t).
But putting Z=2^(4L+2+e-2t), the joint bound implies W²<Z² and j^11<Z^(11/2). Z>1. Both are strictly below 2^(e-t), since
    9e-20t+44L+22=38d-29h+44L+22<0
by the supposed height. So W²=j^11 literally. Unique factorization implies j=s², W=s^11 with s positive odd. The exact equality above becomes
    s^4 v=2k³2^(e-t)+s^11.
Since s is odd, s^4|k³. Thus v=s^7+2^(e-t+1)c for odd positive c=k³/s^4. As e-t>=1, the exact valuation v2(v²-j^7)=e-t+2 is strictly less than e (t>2), contradicting the preceding congruence. This proves the theorem.

In particular for the five remaining Sierpinski coefficients, L=(16,16,16,17,18), the theorem applies at all exponents n>=(6400,6400,6400,6800,7200). The bound is on the order-height of EVERY prime factor in a composite term, not just a selected high-order carrier. A Fermat return whose 2-primary order exceeds this bound would certify primality. No such return is established here; smallest Sierpinski remains open.

The decisive new mark is j²W (not W and j separately). Third and fourth congruences are v²=j^7 mod2^e and W²=j^11 mod2^(e-t); the second-carry sign obstruction w<0 is ruled out before charging the positive mixed carry. Further iterations cannot simply assume this sign coherence at every depth.
