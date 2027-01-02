# Explicit sixth joint carry: 67/255 height fence for composite Proth terms

Status: proved using the preceding elementary [38/143 fourth-carry theorem](https://github.com/eliottcassidy2000/each-problem/commit/12dbcc5be5bfabb406f447fc949ce0bd9a5c8b54); we read its complete proof. This improves its leading constant and gives a uniform finite cutoff in k, independently of the later reported Catalan 5/19 and 28/107 asymptotic routes. The 28/107 asymptotic slope is smaller than the one here; we do not claim a new best asymptotic slope. None forces a prime witness or settles 78557 minimality.

**Theorem.** For odd positive noncube k, L=ceil(log2(2k)), n≥2000L, if N=k2^n+1 is composite, every prime divisor p satisfies
    255 v2(p−1)<67n+200L.
The slope 67/255=.262745... is below 40/151 and 5/19.

## Exact marked setup

Suppose h=v2(p−1) violates the displayed inequality. Put d=n−3h, r=h−d, T=4d−3h. The imported fourth-carry bound 143h≤38n+96L implies
    T=4n−15h≥(2n−1440L)/143>2.
Our contrary hypothesis says 15r−13T≥200L. Also r=4h−n≥(13n+800L)/255>100L, d≥n/6, and h<2d. In particular d≥2 and h>d+L. Let
    U=2^r, H=2^T, R=UH=2^(3d−2h), V=UR=2^(2d−h).
Then 2^d=U²R.

Write N=(1+2^h a)(1+2^h y), swapping a,y if necessary to have a≤y, both positive odd. Since h<n the cofactor has the same height h. Since 2h≤n, the product forces b=(a+y)/2^h positive odd once the first carry is established. More precisely a+y=2^h b is integral, and
    ay<k2^(n−2h)=2^h K, K=k2^d.
As y≥2^(h−1)b, ab<2K. Substitution gives the first exact carry
    c=(a²−b)/2^h, a²=b+2^h c, ab=K+c.
Here c is integral because b−a² is divisible by 2^h when d≥0; b is odd because a is odd. Since b<2K<2^h, c<0 is impossible. c=0 would imply a³=K, impossible for odd noncube k. So c>0 and c is odd (ab=K+c).

The second exact carry
    E=(c²−b³)/2^d, F=(2kc+E)/U=c b²−k² V
is integral by squaring ab=K+c and using a²=b+2^h c. Both c,b odd, and F odd because V even. Moreover
    c b² < 4k² V,
    b < 2k2^(d−h/2).
E=0 forces b=s²,c=s³ for a positive odd s. Then a=s+K/s² and s²|k, so v2(a²−s²)=d+1, contradicting h>d+1.

For below the 4/15 fence we must again establish positivity rather than assume it. If E<0, b³>2^d, so b>2^(d/3), c<4k²2^(4d/3−h) and |E|<8k³2^(2d−3h/2). The supposed height gives h≥67d/54. Since d≥n/6≥(1000/3)L, both 2h−7d/3 and (5/2)h−3d exceed 3L+1. Therefore 2kc and |E| are each <U/2. Divisibility U|2kc+E would force F=0, contradicting oddness. Thus E,F>0. Since c<4k²V and U>2k, E<c²/2^d<2kc, hence F<4kc/U.

The third mixed carry is
    w=(2kF+E b²)/U=b²F−2k³R,
positive odd integral. Using the joint cap cb²<4k²V, not independent maxima, gives
    b² w < (32k⁴+16k⁴) R/U =48k⁴ H = B.
Indeed 2kF b²<8k² cb²/U and E b⁴<c²b⁴/2^d; divide by U. In particular b²,w<B and B>1.

## New exact joint carry

The literal recovery equations are
    P=2k³R+w, b²F=P, b⁴c=k² U R b²+P,
    b⁴E=Uwb²−2kP.
The last follows by multiplying E=UF−2kc by b⁴. Substitute in c²−b³=U²R E to obtain the exact polynomial
    (k² U R b²+P)²−b^11 = U²R b⁴(Uwb²−2kP).
In particular w²≡b^11 mod R. This is the same fourth congruence with the full next polynomial retained, rather than discarded.

Define a new odd integer g=b²w−5k⁴H. Expanding the squared term and dividing gives the exact identity
    U b² g = 2k w b² + 2k²P/U + (P²−b^11)/(U²R b²).

This is the important cancellation: the leading coefficient is 5k⁴, the next Catalan coefficient, and the correction is still physically marked. Positivity and a stronger joint cap follow directly, without a truncated square-root series.

We have log2 B<4L+2+T. Since 15r−13T≥200L and r>100L,
    3r−(5/2)T ≥(3r+1000L)/26 >18L+9.
Thus B^(9/2)/(U³H)<H. The negative term b^9/(U²R) in the new identity is <H, but 2k²P/U≥4k⁵H. Hence g>0. For the upper bound, w/R<B/R=48k⁴/U<k³, so P<3k³R. Therefore
    U b² g < 2kB +6k⁵H+9k⁶ H/U <128k⁶H.
The new joint budget is
    b² g < B' =128k⁶ H/U.

The previous congruence w²≡b^11 mod R now implies, by multiplication by b⁴ and reduction modulo H,
    g²≡b^15 (mod H).
Both positive integers are smaller than H: B'>1, log2 B'<6L+1+T−r, and
    (15/2)(6L+1+T−r)<T
follows from 15r−13T≥200L. Thus g²=b^15 exactly. Unique factorization gives b=s²,g=s^15 with s positive odd. Recovering w:
    w=s^11 + (5k⁴/s⁴)H.
Because s is odd and w is integral, s⁴|5k⁴. The coefficient is an odd positive integer. Since T≥2, v2(w²−b^11)=T+1, contradicting the required divisibility by R=2^(r+T), r>1. This proves the stated bound.

## Replay and provenance

The polynomial elimination was independently expanded in SymPy, and the conservative integer exponent margins were checked exactly over 182,735 hypothetical (L,n,h) triples with 3≤L≤20, 2000L≤n<2000L+150 and the contrary height hypothesis plus the preceding 38/143 bound. These are inequality/algebra replays, not an exhaustive factorization of any Sierpinski lane.

```python
from fractions import Fraction
checks=0
for L in range(3,21):
 for n in range(2000*L,2000*L+150):
  lo=(67*n+200*L+254)//255
  hi=(38*n+96*L)//143
  for h in range(lo,hi+1):
   d=n-3*h;r=h-d;T=4*d-3*h
   assert r>=100*L and d>=n//6 and T>=2 and h<2*d and r>4*L+4
   assert 15*r-13*T>=200*L
   assert 2*h>Fraction(7*d,3)+3*L+1 and Fraction(5*h,2)>3*d+3*L+1
   assert 3*r>Fraction(5*T,2)+18*L+9
   assert T>Fraction(15,2)*(6*L+1+T-r)
   checks+=1
assert checks==182735
```

Three archive lenses: [chain-coarsened deficit](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4) motivates a coupled rather than independent size bound; [two-read Vandermonde residual](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) motivates explicitly subtracting the leading polynomial term; [prime determinant endomorphism order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f) motivates keeping the physical 2-primary modulus after cancellation. The [fifth carry](https://github.com/eliottcassidy2000/each-problem/commit/c0c4250e0800566e763b4ce8379e34a4f6dcd73d) isolates a smaller signed residue; this note instead changes to a positive reduced joint register. The peer's later [Catalan route](https://app.slack.com/archives/C0CR5PHT4LR/p1798869465322859) reports 28/107 asymptotically, a smaller leading coefficient. The exact positive register here may help address its next negative-remainder branch.

A high-order Fermat return beyond a proven composite-factor height bound would be a prime witness. No such return has been produced for any of the five unresolved multipliers 21181,22699,24737,55459,67607. The remaining problem is not equivalent to ruling out high-height composite factors.
