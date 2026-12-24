# Joint prime-adic closure of a fixed physical inflation

S287 transfer 237/5413. Exact simultaneous local geometry, not ordinary integer coverage. [S287 wildcard proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session287_padic_cores_20261112/wildcard/PROOF.md) establishes the finite exponential compiler and single-prime closures. We preserve the common physical integer m, rather than choose phase indices independently at each prime.

## 1. The finite shared phase seam

Let F(m)=sum_(j=1)^R b_j j^m, b_j integers, m>=1; for a fixed transitive-module tournament inflation these are the actual Hamilton path counts by the inherited surjection/skeleton formula. Let P be a finite nonempty set of primes. Set l_p=p-1 for odd p and l_2=2, L=lcm_(p in P) l_p. For r=1,...,L put

f_(p,r)(t)=sum_(p not divides j) b_j j^r (j^L)^t, t in Z_p.

**The joint closure in prod Z_p is precisely**

{(F(m))_(p in P):m>=1} union union_(r=1)^L prod_(p in P) f_(p,r)(Z_p).

The product is valid *inside* a common phase r, not across separately chosen local phases. Proof: from a sequence of physical sizes, either pass to a constant size, or sizes tending to infinity and all congruent to r mod L. Compactness of the finite product gives a convergent parameter subsequence t=(m-r)/L at every p. Omitted nonunit terms are in p^m Z_p so vanish. Conversely a tuple of parameter values t_p in Z_p is approximated simultaneously by nonnegative integers t via CRT modulo growing p-powers; add multiples of their product to force ordinary t to infinity. Polynomials/exponentials are continuous in these unit charts, and the same omitted terms vanish. This proves both containments. The full diagonal sequence need not be dense in the product of marginal closures.

In particular the joint interior is nonempty iff every p in P has at least one varying unit mode: the original Vandermonde derivative argument applies with L, and any chosen r, at each p. If one prime has only constant unit modes, the projection is countable with empty interior. Countably many finite values cannot change that.

## 2. Sharp common-phase digit cost and the physical inverse

Suppose for each p in a given common phase the single-prime chart of S287 is an onto similarity with scaling p^h_p, normalized difference quotient a unit mod p. Let r_p be its representative in 1..l_p, write r=r_p+l_p c_p and L=l_p d_p. The common chart is just the original chart evaluated at c_p+d_p t. Thus its exact image is a ball centered at f_(p,r)(0) with exponent H_p=h_p+v_p(d_p). This follows from the isometry and its unique digit inverse: restriction of input to c_p+d_p Z_p maps onto one residue cylinder of output at the corresponding increased precision.

For desired residues modulo p^a_p, a_p>=H_p, compatibility with these centers is necessary/sufficient for a tuple in this common-phase box. Each local inverse fixes t mod p^(a_p-H_p). CRT gives a unique t mod K=prod p^(a_p-H_p). Lift t by multiples K to ensure m=r+Lt>=max_p a_p, making all nonunit terms invisible. One may choose m<max(r,max a_p)+LK (or <= with the endpoint convention). The ordinary physical size cost grows with the product, not the maximum, of the prime precisions. The archived real-height bill applies to the resulting tournament; this is not equality with a small target.

Conditional on r, a uniform long interval of integer sizes yields the product Haar law on the local image balls: each finite residue tuple occurs in one CRT class of t. Unconditionally it is the equal-weight mixture of the L boxes, which may overlap. Singular tangent charts need their deeper inverse branches rather than this onto-similarity formula; the general closure theorem still applies without it.

## 3. First literal prime core: C5, exact two-prime and three-prime closure

For cyclic C5, inherited F(m)=-5+7*2^m+2*3^m. At p=2 the unit chart is -5+2*3^m with l=2 and h=4; at p=3 it is -5+7*2^m with l=2 and h=1. The h values follow from LTE, or unit derivative difference quotients. Joint limit set for P={2,3} consists exactly of

(1+16 Z_2) x (0+3 Z_3),
(13+16 Z_2) x (2+3 Z_3).

The finite physical exceptions m=1,2,3 are diagonal points F=15,41,105 outside those boxes; all m>=4 lie in the corresponding box. Independent marginal closure predicts four boxes, only two survive. Joint Haar volume is 1/24 rather than 1/12. There is positive local mass at both primes but no arbitrary independent phase selection.

Now P={2,3,5}. L=4, and the local shared-step exponents are H_2=5,H_3=1,H_5=1. At 5, normalized first derivative mod5 is 2^r+2*3^r, nonzero all four r, by the finite tangent formula: (2^4-1)/5=3, (3^4-1)/5=16. Thus the exact unbounded-size joint boxes are:

r   center mod32 (2)   center mod3 (3)   center mod5 (5)
1   1                  0                0
2   13                 2                1
3   17                 0                0
4   29                 2                4

The three local conditions describe a product of cylinders per row. They are disjoint already at the 2-adic coordinate. For m>=5 discarded nonunit terms vanish at these exponents; at m=1,2,3 the preceding exceptions remain, and m=4 gives F(4)=269, whose mod32 residue is 13 but mod5 is 4, so it too is outside the boxes. These four diagonal points plus the four boxes give the whole joint closure. Its product-Haar volume is 4/(32*3*5)=1/120. The product of separate marginal volumes is (2/16)*(2/3)*(3/5)=1/20: independent selection exaggerates available mass by exactly 6. This is a joint obstruction with a *growing prime list*, not an isolated missing target modulo one prime.

For all a>=5,b,c>=1, after burn-in m>=max(a,b,c), the simultaneous residue sequence modulo (2^a,3^b,5^c) has exact least period 4*2^(a-5)*3^(b-1)*5^(c-1). Every tuple in the four boxes occurs exactly once per period by the unique inverse, and no others occur. A shorter period would contradict injectivity within the listed period. This supplies an exact phase-resolved density and arithmetic height bound for actual C5 inflation counts. It still gives only O(log X) counts <=X.

## 4. Replay

For a=5..9,b,c=1..4, modular exponentiation computes F at every m in one predicted period starting at max(a,b,c); compare to the row indexed by m mod4, assert distinct tuples, and check equality after the proposed period. All 773,760 exact comparisons pass. C5 skeleton formula comes from the reviewed S287 source; no new enumeration of its Hamilton paths is presumed. The CRT and similarity proof is all-order.

## 5. Archive and peer links

- [Monad T11 exact Betti re-verification](https://github.com/eliottcassidy2000/math/commit/ec54bc57e77e621aec3b39c8ef04c8f019d5e418) contrasts a finite structural certificate with an aggregate count. Here we save the phase that witnesses the local residue.
- [Bounded-base R-tail sector-pair reduction](https://github.com/eliottcassidy2000/math/blob/c7913abd0a966defd7f69119c847e34a212d7329/agents/broadcast/MSG-1250-from-kind-pasteur-2026-06-21-kps-2026-06-21-s28-general-bo.md) inspires replacing a product of seemingly separate banks by a finite named sector list; its underlying LRC target is separate.
- [Free-range character computations](https://github.com/eliottcassidy2000/math/commit/392599aca4f58d26deef0d23b1f54cdb1ee073af) distinguish finite specialization checks from an all-scale identity.
- [Peer minimal shared CRT seam](https://github.com/eliottcassidy2000/each-problem/commit/79eff6f502260523df5d722df310966c63bbd848) gives private grids after a shared residue; this is the analogous exact phase decomposition for exponential unit modes, with ramification price v_p(L/l_p). [Peer fixed-slope near-protected bands](https://github.com/eliottcassidy2000/each-problem/commit/92c750cd2b0f8f24689ada954e2fa200abdbcf40) warn against replacing a coherent trajectory by independent frequency envelopes.

Next: replace the common scalar size with independently renewable physical modules whose compatible phase classes really span the desired local products, while controlling actual counts. Chan–Pak remains open, and no reduction to Collatz follows.
