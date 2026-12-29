# S417 transfer 925: exact local integral fiber law, including the bad prime 2

Source: [Opus S417](https://github.com/eliottcassidy2000/math/commit/24edd910d9614fe3faa1244a5b0ff5eaaadb0936), the owner's w=0 fiber formula and deck involution. Continue the [all-odd-characteristic projective cubic chart](https://github.com/eliottcassidy2000/each-problem/commit/bd11764267a75840e6a2a7a656c7000972d5fcdc). The new result is over local integers and every prime-power rung, particularly the nonunit determinant prime. It does not concern the open two-dimensional Jacobian conjecture.

## 1. General constant-valuation lifting lemma

Let f be a polynomial self-map of R^d, R=Z_p, with v_p(det Df)=r finite at every integral point. For each residue ball a+p^(r+1)R^d, put J=Df(a). The expansion is

    f(a+p^(r+1)z)=f(a)+p^(r+1)J [z+p^(r+1)J^(-1)H_a(z)],

where H_a is an integral polynomial. Since p^r J^(-1) is integral, the bracket is identity plus p times an integral polynomial. It is a bijective isometry of R^d, by the contraction mapping solving z=y−pG(z) for each y; it induces bijections at every congruence rung. The image is exactly the coset f(a)+p^(r+1)J R^d, membership in which is determined modulo p^(2r+1), and each accepted ball has exactly one integral preimage. For k≥2r+1 each approximate solution lies in an accepted ball, and each accepted ball contributes exactly p^r residues modulo p^k, by Smith normal form of J (all elementary exponents nonnegative with sum r, at most r). In detail the bracket is inverted modulo p^(k−r−1) and the kernel of J there has size p^r. This shows the precise relationship between finite residue counts and actual integral fibers, without a separability assumption modulo p.

## 2. The bad prime full histogram

Here t=1+xy, Q=t²z+y²(1+3t), and F=(tQ, y+3xQ, x(2−3xy−x²z)). Symbolic determinant is −2 identically. Thus r=1 at p=2, and the lemma gives a complete finite certificate modulo 8 for *all targets*, not only the marked plane.

The 512 exact inputs at modulus 8 give target multiplicities 0,2,4,6 on respectively 336,112,48,16 targets. Consequently at every k≥3 the entire histogram is 8^(k−3) times those counts, and the actual Z_2 fiber size is 0,1,2,3 with respective Haar probabilities 21/32, 7/32, 3/32, 1/32. In particular the image has Haar measure 11/32. The first two rungs have different histograms: mod2 counts {0:2,1:5,3:1}; mod4 counts {0:36,2:26,6:2}. Simply extrapolating the determinant-unit chart at the first two rungs is invalid.

## 3. A closed form on the marked plane w=0

Let target (u,v,0), u,v integral in Z_p. Factor w=x(2−3xy−x²z); the tame sheet is (0,v,u−4v²). On the exotic sheet x≠0 the source verifies
```
D=v²−16u,    x² D=4,
y=v/4−3/(2x), z=13/(2x²)−3v/(4x).
```
This is an exact inverse chart over Q_p, with no exotic point at D=0. For odd p the two exotic points are both integral iff D is a unit square. At odd prime-power rung p^k exactly the same count 1 or 3 holds, by the lifting lemma with r=0. On the whole marked plane of Q_p targets with u,v in Z_p, exotic points exist iff D≠0 is a square in Q_p, i.e. its valuation is even and its unit part a square. When v_p(D)=2j>0, x has valuation −j and y,z are integral: the escape is literally in one named coordinate. Since u is uniform and 16 a unit, D is uniform, so the Haar mass of the j-th exotic rung is (1−1/p)/(2p^(2j)) for each j≥0. The total mass for field-valued exotic pairs is p/[2(p+1)], whereas for integral pairs it is (p−1)/(2p). Exact higher valuations are invisible to the integral chart.

At p=2 the distinction is sharper:
- v odd: D odd, D≡v² mod16, so it has two square roots s=±sqrt D in Z_2. Write x=2/s and y=(v−3s)/4. Exactly one sign has y integral (s≡−v mod4). Since s²≡v² mod16 this sign actually has s≡−v mod8; y is odd. Then z=(2−3xy)/x² is integral, since x has valuation 1 and 3xy≡2 mod4. The other sign has nonintegral y. There is exactly ONE integral exotic point, not an invariant pair.
- v≡2 mod4: write v=2w, w odd. D/4=w²−4u is odd and is a square iff u even, by the unit-square criterion mod8. Both choices x=±1/sqrt(D/4) are units; y=(w−3/x)/2 and z=(2−3xy)/x² are integral. Thus exactly two integral exotic points if u even, none otherwise.
- v≡0 mod4: D divisible by16 and any exotic x has negative valuation. No integral exotic point, regardless of the field-level square test.

Together with the tame point this gives 1,2,3 integral points with probabilities 3/8,1/2,1/8 on the marked target plane. At every 2^k,k≥3 the literal congruence multiplicities are exactly 2,4,6 on these same classes. Over Q_2 the total probability of an exotic pair is 2/3: contributions from v odd =1/2, v=2 mod4 and u even =1/8, and v=0 mod4 = (1/4)(1/6) (v/4 squared minus uniform u is uniform; the nonzero square mass of Z_2 is (1/8)Σ4^(−j)=1/6). This differs from the integral law and the residual law. The boundary of the S417 involution is therefore not simply a missing dyadic digit: on half the marked integral targets the field involution leaves the integral domain.

## Exact replay

The finite certificate below checks all targets and marked cells at every k≤5, and an additional marked-plane census at k=6. The lifting lemma, not extrapolation, proves all higher rungs.
```python
from collections import Counter
def F(x,y,z,n):
 t=1+x*y;Q=t*t*z+y*y*(1+3*t)
 return t*Q%n,(y+3*x*Q)%n,(x*(2-3*x*y-x*x*z))%n
for k in range(1,7):
 n=2**k
 c=Counter(F(x,y,z,n) for x in range(n) for y in range(n) for z in range(n))
 h=Counter(c.values());h[0]=n**3-len(c)
 if k>=3:
  assert h==Counter({0:336*8**(k-3),2:112*8**(k-3),4:48*8**(k-3),6:16*8**(k-3)})
  assert all(c[a,b,0]==2*(2 if b%2 else 3 if b%4==2 and a%2==0 else 1) for a in range(n) for b in range(n))
 else:
  assert h==({0:2,1:5,3:1} if k==1 else {0:36,2:26,6:2})
 print(k,sorted(h.items()))
```
Note that these enumerations are entirely finite and independent of the rational symbolic chart. The full input count to k=6 is 299592.

Three archival bridges:
- [Deep finite square reader](https://github.com/eliottcassidy2000/math/commit/22004c36e3dfbb22f5f2ffdf7538d4046cc06135) distinguishes finite collision budget from unrestricted p-adic precision.
- [Pell fibers and binary component graph](https://github.com/eliottcassidy2000/math/commit/4e82514aeb753ae9c693abba0ebeae262408a937) retains the digit kernel separately from sign choices; here the dyadic digit kernel has cardinal two and one sign can be nonintegral.
- [Mondrian ladder regeneration](https://github.com/eliottcassidy2000/math/commit/81062438e40ebb625a0d76d0846dc3d4424b5208) distinguishes exact valuation from divisibility; the odd-prime escape strata need the former.
- [Klein's local trace-duality precision price](https://github.com/eliottcassidy2000/each-problem/commit/24384157b5d0b97ec8c51c759e3277688a9f9a61) is an actual Smith loss, here mirrored by the inverse function's linear Jacobian toll. This does not establish mixed global trace charts, shtuka existence or the original conjectural universal transport.
