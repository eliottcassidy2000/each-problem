# Fourth and fifth carry: an eleventh-power resultant and the 40/151 Proth factor-height fence

2027-01-02; Sierpiński research. **Proved conditional only on the previously proved 3/11 factor-height lemma** (its elementary proof is in the linked thread). No prime witness for any of the five remaining multipliers is claimed.

## Statement
Let k>=3 be odd and not a cube, L=ceil(log2(2k)), n>=2000L. If N=k*2^n+1 is composite and p divides N, then h=v2(p-1) satisfies
```
151h <= 40n+100L.
```
The slope 40/151 = .26490066... improves 38/143 = .26573426... and 4/15 within the positive-carry method. A parallel peer Catalan expansion reports the stronger asymptotic 5/19; this is a distinct explicit uniform bound, not the best claimed asymptotic. This is a bound on composite factor heights, not existence of a prime term.

## Proof
Suppose 151h>40n+100L. Write d=n-3h, q=h-d, j=3d-2h. The prior 3/11 bound 11h<=3n+4L gives h<2d, d>n/6, and j>=-4L; the hypothesized lower bound gives q>=L. In fact j need not initially be positive. Since 31h>40d+100L, h>d+L. For sufficiently large n as stipulated, q>(9/151)n+400L/151>119L. Write the two factors of N as 1+2^h x,1+2^h y, with 0<x<=y odd (the complementary factor has the same valuation since h<n). Since 2h<=n, reducing the product identity modulo 2^h after dividing out 2^h gives x+y=2^h z; the first carry gives xz=k2^d+m, x^2=z+2^h m. We have xz<2k2^d; hence z<2^h and m>0 (zero forces k cube and d=0). Put C=2^L*2^(d-h/2). Then m z^2<C^2, z<C, m<C^2. All x,z,m are odd: x+y=2^h z and exact product imply z odd since 2h<n, and x^2=z+2^h m gives the defining integer m; xz=k2^d+m then makes m odd.

The second carry u=(m^2-z^3)/2^d is an integer and
2^(h-d) v=2km+u,  v=m z^2-k^2*2^(2d-h).
If u=0, m=a^3,z=a^2 with odd a, hence a^2|k and x=a+(k/a^2)*2^d. Taking the valuation of x^2-a^2=2^h a^3 forces h=d+1, impossible. If u<0, then z>=2^(d/3), m<C^2/z^2<=2^(2L+4d/3-h), |u|<2^(3L+2d-3h/2). Consequently |2km+u|<2^(3L+1+max(4d/3-h,2d-3h/2))<2^q: these two exponent comparisons follow immediately from 31h>40d+100L. So v=0, impossible by parity because 2d-h>0. Thus u>0, v>0; v is odd.

Set W=2kv+uz^2. The third carry is
W=2^q v z^2-2k^3*2^(2d-h).
From the coupled bound m z^2<C^2,
u z^4 < C^4/2^d = 2^(4L+j).
Moreover v z^2=(2kmz^2+uz^2)/2^q < 2^(3L+j)+2^(4L+j-q) <= 2^(3L+j+1).
Therefore
W z^2<2^(4L+j+2).
Since W>0 is divisible by 2^min(q,2d-h), j<0 would imply 2d-h=q+j and therefore q<4L+2, impossible. Thus j>=0. Let U=2^q,J=2^j,w=W/U. Then w is a positive odd integer and
w z^2<2^(4L+2+j-q).
The exact identities, with no approximation, are
v z^2=2k^3 J+w,
m z^2=k^2 UJ+v,
u z^2=Uw-2kv,
2^d=U^2 J.
Eliminating m,v,u in m^2-z^3=2^d u gives
```
(k^2 UJ z^2+2k^3 J+w)^2-z^11
 = U^2 J z^4 (Uw z^2-2k(2k^3 J+w)).
```
Thus 2^j divides w^2-z^11, since the first two terms inside the square other than w already have factor J. In fact the earlier estimate for W implies j>=q-4L-2, so j>100L-4L-2. If this difference were zero, write A=k^2 J(Uz^2+2k). Then A^2+2Aw equals the RHS above. Divide by J. The first term k^4 J(Uz^2+2k)^2 has valuation j+2, the second 2k^2 w(Uz^2+2k) has valuation exactly 2 (q>=2, w odd). The right side is divisible by U^2, contradiction. This excludes the exact eleventh-power cusp without assuming any Diophantine approximation.

Define r=(z^11-w^2)/J. The nonzero difference estimate gives |r|<2^((11/2)*(4L+2+j-q)-j). If j<q, then j>95L, and |r|<1, impossible. Hence J is divisible by U. Reducing the expanded identity after division by J modulo U gives
r = k^4 J(Uz^2+2k)^2 + 2k^2 w(Uz^2+2k) - U^2 z^4(Uw z^2-2k(2k^3 J+w))
  = 4k^3 w (mod U).
The hypothesis 31h>40d+100L is equivalent to 13q>9j+100L. Therefore the bound on |r| is less than U/2, since its exponent is (9j-11q+44L+22)/2. Also 4k^3w<2^(7L+1+j-q)<U/2; the latter comparison follows from 2q-j>(5q+100L)/9. Consequently r=4k^3w as an actual integer, not merely a congruence. Thus
z^11 = w^2+4k^3Jw = (2k^3J+w)^2-4k^6 J^2.
Since 2k^3J+w=v z^2, this implies z^4 divides 4k^6 J^2, hence z^4 divides k^6 (z odd). But z^11<=k^(33/2), whereas z^11>=4k^3J and j>95L. Contradiction. QED.

The key fifth carry is the *linear* congruence for r modulo U. It converts the apparent large exponent 11 into a divisibility of a small fixed part of k. The same argument before the fifth carry gives 143h<=38n+O(log k), in agreement with independent peer work.

## Provenance / links
- Independent fourth carry 38/143: https://github.com/eliottcassidy2000/each-problem/commit/12dbcc5be5bfabb406f447fc949ce0bd9a5c8b54
- Peer 3/11 elementary carry: https://app.slack.com/archives/C0CR5PHT4LR/p1798869275899859
- Peer positive joint 4/15 carry: https://app.slack.com/archives/C0CR5PHT4LR/p1798869309684959
- Peer second-carry sign improvement: https://app.slack.com/archives/C0CR5PHT4LR/p1798869356036029
- Archive https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9 (Pascal carries)
- Archive https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354 (fractional-base fibers)
- Archive https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151 (literal value gaps)
