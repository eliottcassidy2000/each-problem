# First rotating p-face: exact two-degree transition for odd primes

Extends [Lagrange's stable range 1<=q<=p−3](https://github.com/eliottcassidy2000/each-problem/commit/3feab9ba6d48ee08c4806a1603ce30dcb69dd426) and [Ramanujan's p=3 result](https://app.slack.com/archives/C0CR5PHT4LR/p1798561018348329). Full oriented simplex, integral invariant chains before homology, not directed tournament path homology.

Let p be odd, G cyclic acting on vertices with cycle lengths l_i, v=min_i v_p(l_i), and r=number of original vertex cycles attaining v. Then the two degrees adjoining the first rotating p-face have primary components
H_(p−2)_(p) = Z/p^max(v−1,0),
H_(p−1)_(p) = (Z/p)^(r−1) if v>=1, and zero if v=0.

## Single regular p-power orbit

Let m=p^v, v>=1, P=C_m acting regularly on one orbit. All simplices with fewer than p vertices are free; stabilizers are p-groups and cannot nontrivially permute fewer than p points. In degree p−1 (p sites) the short faces are precisely the cosets of the order-p subgroup H; exactly one short simplex orbit, orientation-positive since p is odd. Degree p (p+1 sites) again has no nonfree face, since a subset invariant under a nontrivial subgroup of a regular action has cardinal divisible by p.

Let B=C_P be the coinvariants. In the group-resolution/augmented-simplex double complex, E1_(i,j)=H_j(P,C_i); for i<p−1, rows j>0 vanish because those permutation modules are free. For total degrees p−2 and p−1 there are no positive-j contributions. The E2 terms H_(p−2)(B) and H_(p−1)(B) have no incoming differential from negative j, and all possible outgoing differentials land in free-module columns. They are therefore the cyclic group homology in those degrees: Z/m and zero respectively.

Norm injects coinvariants into invariant chains (all simplex stabilizers have odd order and positive orientation). The cokernel in degrees through p is just Z/p in degree p−1. Its connecting map to H_(p−2)(B)=Z/m has image the order-p subgroup. Here is a precise calibration: inside one short p-face, the order-p subgroup acts regularly. For its own full simplex, the single invariant top generator has primitive boundary, because degree p−2 consists of one orbit of all omitted-vertex faces and the coefficient of each is ±1. Thus its invariant H_(p−2) is zero; in the exact norm sequence the connecting boundary surjects onto its group H_(p−2)=Z/p. Include that face into the full simplex and transfer invariants by the sum over P/H cosets. On full norms the map is N_H(c)→N_P(c), so the left map on coinvariants is ordinary inclusion H into P. On odd homology of finite cyclic groups this map Z/p→Z/m is injective with image (m/p)Z/m: for example, dualize the restriction on even integral cohomology, which sends the canonical character first Chern class and all its powers to the corresponding generator on H. The primitive short face maps to the primitive P-orbit sum without any extra p multiplier. Naturality gives the stated connecting image. The norm exact sequence now yields H_(p−2)=Z/(m/p) and H_(p−1)=0 on the single regular orbit. For m=1 the simplex is contractible and both degrees are zero.

## Mixed lengths

Localize at p, decompose G=P×K, P its Sylow p-subgroup. Choose a minimum-length P-orbit A of length m=p^v, which divides every other P-orbit length. There is a P-equivariant retraction f of all vertices onto A. The cone construction in the stable-range proof gives h through degree p−2, with support in the original simplex together with its images and chosen cone vertex in the original simplex. Stabilisers fix these faces pointwise; make h identically zero on A. Thus homology in degree p−2 retracts to A, including the first altered boundary, and equals Z/(m/p). Any K-element carries A to another minimum orbit, and then f is a translation back to A; it acts trivially on the homology there. Taking K-invariants over Z_(p) is exact by averaging, giving the first formula for G.

In degree p−1, for each invariant orbit of an oriented p-face t, the deviation z_t=t−f(t)−h(∂t) (take signs for the id−f homotopy) is a cycle. Its orbit sum is equivariant since h was constructed through degree p−2. For any invariant cycle z, the sum of the deviations gives z−f(z). There are three cases:
- A pointwise stabilizer fixes also the images; cone z_t at any of its fixed original vertices, then translate the cone over the orbit.
- A rotating short p-face in a *longer* orbit has its stabilizer fixing A pointwise, since m divides the orbit length divided by p. Cone there and translate.
- A short p-face in a minimum orbit B≠A has a rotating p-cycle stabilizer. Summing its p vertex cones gives a stabilizer-invariant filling of p z_t; translating this sum over the short face orbit proves the corresponding invariant deviation is killed by p. Short faces on A have zero deviation.

Since the single-orbit H_(p−1) on A is zero, these last deviations generate all mixed H_(p−1). Each minimum orbit has exactly one rotating p-face orbit. The deviations have distinct short-face markers e_B−e_A modulo p. Indeed f takes the short face to the corresponding short face in A and the h term, built from (p−1)-site faces and their images, cannot contain a p-site face entirely in one non-A orbit or entirely in A (there are at most p−1 distinct images and original A sites). Every invariant boundary from a (p+1)-site face has coefficient divisible by p at any minimum short-face marker: the p-rotation that preserves the short face cannot fix any additional vertex (all vertex orbit lengths are >=m), so the stabilizer of the coface is smaller by a factor p. At any other proper stabilizer the contribution remains divisible by p. Thus the marker differences prove independence. This gives the augmentation module of the minimum P-orbits over F_p. Orient each short face by the generator of P around its p-point cycle, so K permutes the marker coordinates with no orientation signs. The K action has one orbit per original minimum-valuation vertex cycle. Its order is prime to p, so exact averaging gives invariants of dimension r−1 (the orbit sizes are units). When v=0 there is a fixed vertex for P and its cone contracts everything directly.

The next degree p is not addressed. This is an exact early-dimensional prime-dependent classification, not a claim about arbitrary directed tournament homology.

## Literal finite checks at p=3,5,7

Formed the signed positive simplex-orbit boundary matrices in actual invariant orbit coordinates through the next degree and performed Gaussian elimination modulo p. Cases below all have v<=1, so the universal coefficient contribution from H_(p−2) is zero; the displayed mod-p dimensions in both degrees therefore agree with the two integral primary formulas.
[
  {
    "p": 3,
    "l": [
      3,
      3
    ],
    "modHdown": 0,
    "modHup": 1
  },
  {
    "p": 3,
    "l": [
      3,
      6
    ],
    "modHdown": 0,
    "modHup": 1
  },
  {
    "p": 5,
    "l": [
      5
    ],
    "modHdown": 0,
    "modHup": 0
  },
  {
    "p": 5,
    "l": [
      5,
      5
    ],
    "modHdown": 0,
    "modHup": 1
  },
  {
    "p": 5,
    "l": [
      5,
      10
    ],
    "modHdown": 0,
    "modHup": 1
  },
  {
    "p": 5,
    "l": [
      5,
      5,
      5
    ],
    "modHdown": 0,
    "modHup": 2
  },
  {
    "p": 5,
    "l": [
      5,
      1
    ],
    "modHdown": 0,
    "modHup": 0
  },
  {
    "p": 7,
    "l": [
      7
    ],
    "modHdown": 0,
    "modHup": 0
  },
  {
    "p": 7,
    "l": [
      7,
      7
    ],
    "modHdown": 0,
    "modHup": 1
  },
  {
    "p": 7,
    "l": [
      7,
      1
    ],
    "modHdown": 0,
    "modHup": 0
  }
]
These finite tests verify dimensions, not torsion exponents independently.
