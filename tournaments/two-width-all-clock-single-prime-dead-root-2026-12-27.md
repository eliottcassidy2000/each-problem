# A single-prime all-step obstruction for entire congruence classes of neutral roots

The S298 two-width chart in [TWO_WIDTH.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session298_exact_target_geometry_20261113/TWO_WIDTH.md) has cyclic quotient on transitive shores of sizes m,b and an apex. At an internal marked root with l predecessors, r=m-l-1 successors, U=2^b,V=3^b,s=2^r,
h=(2^m−1)(U−1)+2,
q=(2^(m−1)−1)(U−1)+2,
F=2(s 3^l−2^l)(V−U)+3·2^l U−2·2^l
(provided r>0), δ=F+s−h−q, d=F−q. The primitive return test uses t=d·2^k+q−δ and requires gcd(t,2δ)=1 on the relevant entry parity.

The currently reported finite CRT rectangles block increasingly many prescribed roots and return clocks. A different exact obstruction can block **every clock k** for one entire arithmetic progression of root positions, by forcing d=q=δ=0 modulo one odd prime.

## Criterion

Let p>3 be prime and suppose 2 has even multiplicative order o modulo p. Put J=lcm(ord_p(2),ord_p(3)).
Choose
l≡0 mod J, b≡1 mod J, m−l−1≡o/2 mod o,
with m>l+1 (so the r=0 correction is absent).
Then mod p, 2^l=3^l=1, U=2,V=3,s=−1, 2^m=−2. Consequently
h=−1, q=0, F=2(−1−1)(3−2)+6−2=0,
and d=0, δ=0 as well. Therefore t_k=0 mod p for **all k>=0**, irrespective of parity or the size of k. No outgoing return this root prepares can be primitive. This does not block other neutral root choices for the same exact H, nor prove that target unattainable.

For even m choose p with o/2 odd, which is possible for p≡3 mod8. The first useful example is p=11, o=10, ord_11(3)=5. Thus for
m≡6 mod10, b≡1 mod10, l≡0 mod10, m>l+1,
all positive named root positions in the l progression are dead at every k. Example m=16,b=1,l=10 has r=5, h≡s≡10, q≡F≡0 mod11. This includes unbounded widths b and an unbounded number of such root positions as m grows. It is compatible with the fact that the same target can often be rescued by a different l.

## General all-clock congruence equation

For any nonzero s mod p and U≠1, the simultaneous conditions q=0 and h=s force
2^l(U−1)=1 and s=U−3.
Indeed h=2q+U−3, and q=(2^l s−1)(U−1)+2, hence q=0 with s=U−3 gives s[2^l(U−1)−1]=0. Inserting these into F=0 yields
2[((U−3)(U−1)3^l−1)](V−U)+3U−2=0 mod p.
Every solution compatible with the power orbits U=2^b,V=3^b,s=2^(m−l−1) gives an all-clock single-prime obstruction. This provides a different search target than choosing one bad prime per k. The l≡0,b≡1 family above is an explicit solution with all arithmetic constraints.

Archive lenses: [excluded-prime resultant](https://github.com/eliottcassidy2000/math/commit/85441534cf47c31815f9a0d524a190f511486785), [root preparation must be shared](https://github.com/eliottcassidy2000/math/commit/02eb367f69f6219922cf8fc2bacd38615a291b93), and [primitive physical return periods](https://github.com/eliottcassidy2000/math/commit/a4ec7b6bdd3f1b124e2681f3e7ef91071b32a72). This is an exact dead-root mechanism rather than a finite failure rectangle, but remains strictly root-specific.
