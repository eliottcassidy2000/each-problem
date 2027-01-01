# XNOR, the blue code, and the exact two-valued reflection-orbit quotient

Source [kind-pasteur June 14 S4, T800](https://github.com/eliottcassidy2000/math/commit/1dbc2a6af6d9f9e760359ff75f9429ec53e83225), suggesting a number system with 0+0=1 and an arithmetic on merged tilings. Distinguish bit complement from the marked coordinate reflection: the former is translation by the all-one word, while the latter permutes tile coordinates. They commute, but they are not the same operation.

Let V=F₂^M be the tile cube, σ its coordinate reflection consisting of d two-cycles and f fixed coordinates (M=2d+f). Put N=I+σ, B=ker N (blue), D=im N. Then N²=0, D⊂B, dim D=d, dim B=d+f, and B^⊥=D under the coordinate dot product.

The source's XNOR law is the affine sum x⊕y=x+y+1, with identity 1 and x⊕x=1; translate by 1 to recover ordinary addition. It is compatible with σ since σ1=1. On individual bits the ring law transported by bit complement has addition XNOR and multiplication OR (ring zero 1 and ring unit 0). Over the integers the analogous translated ring has x⊕y=x+y+1 and x⊙y=xy+x+y, with zero −1 and unit 0. Keeping ordinary multiplication instead is not distributive: x(0⊕0)=x while x·0⊕x·0=1. These are conjugated rings, not a contradiction to usual arithmetic.

## The reflection quotient is not an additive group

Let [x]={x,σx} be the reflection orbit. The rule [x]+[y]=[x+y] cannot be well-defined unless σ is the identity: x and σx lie in the same orbit, but adding x yields [0] versus [Nx], and [0] is a singleton. If Nx≠0 these are different. The same holds for ⊕ after its conjugation.

The exact multivalued rule, however, is elementary. For z_x=Nx,z_y=Ny the possible reflection-orbits of sums of representatives are precisely

  [x+y] and [x+σy]=[x+y+z_y].

These outcomes coincide iff z_y=0 or z_x=0: the orbit [x+y] consists of x+y and x+y+z_x+z_y, so equality holds exactly in those two cases. Thus a blue point translates orbits unambiguously, whereas two nonblue orbits give exactly two distinct outputs. When z_x=z_y≠0 both outputs are distinct blue points separated by z_x. The same formula for XNOR inserts the common constant 1 in both outcomes, with unchanged coincidence condition. The quotient has a literal two-valued operation, not a group law on the set of reflection classes.

## Maximal ordinary linear quotient and exact physical fibers

The largest additive quotient identifying every orbit is V/D: identifying x with σx forces Nx to vanish, and killing D is sufficient. Its dimension is d+f; via the natural dot-product pairing it is canonically B*, the dual of the blue code. In this quotient the all-one translation again conjugates the ordinary and XNOR sums.

This linear quotient merges more physical states than reflection-orbit identification. For each coset x+D, the vector Nx is constant, since N(D)=0. If Nx=0, the coset is inside B and consists of 2^d singleton reflection-orbits. There are 2^f such blue cosets. Otherwise σ acts inside the coset as translation by the fixed nonzero Nx, and the coset consists of 2^(d−1) two-element orbits. There are 2^(d+f)−2^f such cosets; the d=0 case has only singleton fixed fibers. Consequently the total number of marked reflection classes, before any tournament isomorphism quotient, is

  2^f·2^d + (2^(d+f)−2^f)·2^(d−1)
    = (2^M+2^(d+f))/2.

The Boolean tiling space does not automatically identify those reflection classes with unlabeled tournaments; no isomorphism classification is asserted here. The exact fibers concern the coordinate involution with its fixed hypotenuse marks.

Together these facts specify precisely which quotient supports ordinary addition (the coimage of N), which points act singly on physical orbits (B), and where addition itself has two possible outputs. This is the algebraic obstruction to carrying the source's torsor analogy onto the full merged metagraph without losing information.

Related lenses: [blue-slice first digit](https://github.com/eliottcassidy2000/each-problem/commit/5d8cb7a3c22ca713cec21ed4d283ac21ad9bd248), [marked binary matrix halves](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-binary-matrix-halves), [integer coimage](https://github.com/eliottcassidy2000/math/commit/f28d01d5cfee1140ab8e3a75453c9e9018528a21). No Hamilton forbidden-value conclusion follows from a translated ring law.
