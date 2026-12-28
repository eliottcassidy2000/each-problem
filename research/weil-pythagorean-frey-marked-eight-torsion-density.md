# Exact marked eight-torsion lift density on Pythagorean Frey curves

For a primitive positive Pythagorean triple a²+b²=c² with a odd, write a=m²−n², b=2mn, c=m²+n² (m,n coprime, opposite parity). The archived Frey curve E:y²=x(x−a²)(x+b²) has the order-four point Q=(a(a+c), ac(a+c)), with 2Q=(a²,0).

At a good odd prime l, the classical full-two-torsion halving criterion says Q lies in 2E(F_l) iff x(Q),x(Q)−a²,x(Q)+b² are all squares. These are a(a+c),ac,c(a+c); their product is certainly square. Because a+c=2m², the two independent tests are χ_l(2a)=χ_l(ac)=+1. The two rational squareclasses are independent: 2a has odd 2-adic valuation and ac is odd, while ac=m⁴−n⁴ is not a square by Fermat's theorem that 1 is not a congruent number (if ac=w² then X=(m/n)²,Y=mw/n³ is a nontrivial rational point on Y²=X³−X, producing a right triangle of area1). Both classes are positive.

It follows from quadratic reciprocity and the prime number theorem in progressions, or Chebotarev in the biquadratic field Q(√(2a),√(ac)), that exactly one quarter of good primes admit an order-eight half of this *marked Q*. Whenever it exists there are exactly four halves. Conditional on l=1 mod4 the same fraction is 1/4: the squareclass -1 is independent of both positive classes, so the joint density with l=1 mod4 is 1/8.

For comparison the full rational 4-torsion over F_l exists exactly at l=1 mod4. Each nonzero 2-torsion point is divisible by2 iff its two differences from other roots are squares. At a² both always are, while at the other roots one is negative a square, so these two lift precisely when -1 is square. Consequently |E(F_l)[4]|=16 or8 respectively. The marked-Q 8-lift test is genuinely extra information; it is not the claim that all order-eight points or the whole E[8] occur at that density.

Primary halving formulas: https://archive.mpim-bonn.mpg.de/id/eprint/3001/1/preprint_2016_32.pdf (division by 2 for curves with full rational two-torsion). Fermat's noncongruent-number theorem and conversion: https://kconrad.math.uconn.edu/ross2007/congnumber.pdf.
Archive: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/attractors_modular_triangle_world_abc_genealogy_20261028.md §3(d). This is a concrete lift from its X(4) chart toward higher torsion, not BSD rank or abc.
