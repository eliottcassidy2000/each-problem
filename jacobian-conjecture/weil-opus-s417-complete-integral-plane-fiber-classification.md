# S417 — complete integer fibers on the zero-third-coordinate plane
Historical [S417](https://github.com/eliottcassidy2000/math/commit/24edd910d9614fe3faa1244a5b0ff5eaaadb0936) proves the complex 3-to-1 plane slice and its deck involution. Here we classify EVERY integral fiber on this plane for the original integral map. In particular, there really ARE integer fibers of size two, even though no complex fiber has exactly two points. Then we sharpen S415's determinant tariff: full plane witness has minimum2 in the integral rational-diagonal frame, versus512 for its special axis.

Archive roots S127 projective simple-root completion, S135 marked arithmetic trace, S415 diagonal collision tariff. Peer S290 preserves the actual product mark across a dyadic change and S204's closed-singleton repair suggests retaining the physical integer points rather than equating complex and integral fibers. Primary context [Gao arXiv:2608.00222](https://arxiv.org/abs/2608.00222).

Let F be the original integral map from S416:
 F1=(1+xy)^3 z+y²(1+xy)(4+3xy), F2=y+3x(1+xy)^2z+3xy²(4+3xy), F3=2x−3x²y−x³z.
For target (a,b,0) with integers a,b, always one integral tame point (0,b,a−4b²). For a nonzero-x integral point F3=0 gives
   x² z=2−3xy.
Reducing modulo x immediately forces x|2. This single named arithmetic equation is the needed extra constraint. S417 plane formula for exotic points gives b=4y+6/x, a=b²/16−1/(4x²), and deck involution (x,y)→(−x,y+3/x). Solving x=±1,±2 completely:

1. x=1, y any integer. z=2−3y, b=4y+6, a=(y+1)(y+2). Deck sibling x=−1,y'=y+3,z'=11+3y also integral. Conversely x=−1 gives no new targets. Thus **exactly three integer preimages** iff b≡2 mod4 and a=(b²−4)/16. Explicit example y=−1 gives (0,2,−16),(1,−1,5),(−1,2,8) all mapping to (0,2,0); base det−2, no rescaling needed. All such targets form an infinite quadratic family.

2. x=2, y odd iff z=(1−3y)/2 integral. Then b=4y+3≡7 mod8 and a=(b²−1)/16. Deck sibling has y'=y+3/2, not integral. On x=−2, similarly y odd, b=4y−3≡1 mod8, same a; deck sibling nonintegral. Thus **exactly two integer preimages** iff b≡±1 mod8 and a=(b²−1)/16. Example x=2,y=−1,z=2 gives b=−1,a=0, the tame point (0,−1,−4); third complex sheet has half-integral y. This is an exact complex-versus-integral distinction, not a contradiction to the 0/1/3 complex census.

3. All remaining integer targets on c=0 have exactly one integer preimage, the tame point. In particular the discriminant conic b²=16a has no exotic point even over C. No zeros occur on the plane because tame map is an integral polynomial automorphism.

Proof is complete over the stated plane, including negative coordinates; x|2 and the parity condition on z leave no omitted branches. The three explicit y=−1 points in item1 and two integer points of item2 can be replayed by substitution.

## Full plane marked triple, diagonal frame: optimum determinant 2, not 512
Use S415's frame parameters c=alpha beta,q=beta²/gamma,u,v,w; det=−uvw. For an exotic pair x=±t where t is a nonzero integer, their y-coordinate difference is D=3/(ct) by the deck law scaled to the frame. If u,v,w odd integers, integral coefficient uc³ forces v2(c)>=0, and coefficient −3wc/2 forces v2(c)>=1. Therefore D cannot be an integer. Any integral diagonal-frame map with both exotic plane points integral necessarily has even determinant. Attainment already base F as above, and a different explicit frame c=3,q=9,u=v=1,w=2 gives
 ((1+3xy)^3 z+9y²(1+3xy)(4+9xy), y+x(1+3xy)^2 z+9xy²(4+9xy), 2x−9x²y−x³z)
 with det−2, integral distinct source points (0,2,−142),(1,0,2),(−1,1,11) all to (2,2,0), directly checked. Hence sharp minimum |det|=2 in this class for a plane triple. The special axis tariff512 from S415 is not a universal arithmetic barrier: its target constraint b=0 was precisely what forced even-coordinate denominators throughout. This is an exact 256-fold drop when the plane parameter becomes available.

We make no claim about off-plane integral fibers or existence of unit-determinant noninjective integer points in unrestricted polynomial maps. In characteristic zero the planar Jacobian conjecture itself remains open. This work concerns the named slice of a known three-dimensional counterexample.
