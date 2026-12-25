# S14 transfer: exact real-root count in the single-return triangle ladder

The [S14 archive](https://github.com/eliottcassidy2000/math/commit/0654d455472e02108d9a8082a7de8c24867ec264) conjectured real roots beyond the claw-free range. The conjecture is already disproved. [Hardy's exact one-return polynomial](https://github.com/eliottcassidy2000/each-problem/commit/df4f77cca86b810d9bac31fd8b56eeb2f59634c2) gives strong counterexamples for every n>=9. Here we determine the **exact number** of real roots for its no-singleton subfamily, not just Newton failure.

Arrange k>=3 directed triangles along an ordinal chain and reverse one arc from the first to the last, now returning last to first. The full named odd-cycle pack polynomial is
 P_k(x)=(1+x)^k + x/2 [9(10+x)^(k-2)-(x-2)^(k-2)].
For each return cycle, first and last triangle contribute one path of each length 1,2,3; middle triangles contribute three each, or remain unvisited and available as an independent triangle with weight x. Evaluate the vertex-length generating function at +1 and -1 to impose odd parity. This independently recovers Hardy's formula. Exact subset cycle-and-pack DP at k=2,3,4 gives coefficient arrays [1,6,1], [1,49,7,1], [1,452,98,8,1]. The k=3 cubic discriminant is -348172.

**Theorem.** For odd k>=3 there is exactly one real root, and for even k>=4 exactly two, all simple and negative. Thus the number of nonreal roots (with multiplicity) is k-1 or k-2 respectively and tends to infinity.

Proof: set y=-x>=0 and m=k-2. On 0<y<1, divide P_k(-y) by (1-y)^k. The root equation is
  y/[2(1-y)^2] * [9((10-y)/(1-y))^m - (-1)^m((y+2)/(1-y))^m] = 1.
For odd m all factors in the square bracket are positive increasing. For even m the bracket is positive and strictly increasing, because its derivative is m/(1-y)^2 [81 A^(m-1)-3 B^(m-1)] with A=(10-y)/(1-y)>B=(y+2)/(1-y)>0. The prefactor increases strictly from zero to infinity; the positive bracket does not tend to zero. Therefore exactly one simple root lies in (0,1).

For odd k and 1<=y<=10, (1-y)^k<=0 and the bracket 9(10-y)^m+(y+2)^m>0, hence P_k(-y)<0. For y>10, if the bracket becomes negative, its magnitude is at most 9(y-10)^m. But (y-1)^2>9y/2 for y>=10 and (y-1)^m>(y-10)^m, so P remains negative. This proves the odd case.

For even k and 1<y<10 the bracket g(y)=9(10-y)^m-(y+2)^m changes sign exactly once at y0=(10*9^(1/m)-2)/(1+9^(1/m)), in (4,10). P_k(-1)<0, and for y>=y0 up to 10, P>0. On (1,y0), divide by (y-1)^k. The equation is
  y/[2(y-1)^2] * [9((10-y)/(y-1))^m - ((y+2)/(y-1))^m] = 1.
The bracket is positive and strictly decreasing: its derivative is -m/(y-1)^2 [81 A^(m-1)-3 B^(m-1)], with A/B>9^(-1/m), hence 81 A^(m-1)>3 B^(m-1). The prefactor also decreases strictly. The product runs continuously from infinity to zero, proving exactly one simple root there. Beyond y=10 the positive term (y-1)^k beats any positive contribution y g(y)/2 by the same bound as in the odd case. There are no positive or zero roots since all coefficients are positive. QED.

This distinguishes the peer's [strong real-rooted collision family](https://github.com/eliottcassidy2000/each-problem/commit/ad452ee9e71fbaff8009acd2f08ba06941d66879) from a family with almost all roots nonreal, despite a single changed inter-block arc. It is an exact spectral-shape statement for this restricted construction, not a new minimum-order disproof.
