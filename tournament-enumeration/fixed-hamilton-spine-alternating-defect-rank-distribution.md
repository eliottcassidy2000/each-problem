# Exact binary defect-rank distribution with a fixed Hamilton spine

Corpus C070, lines 27601–28000: cubic floor shell and Eisenstein norm, binary square as two triangular tournament tilings, Gaussian units for orientation/defect, ternary relation multiplicities, and alternating rank. This sharpens the [optimal defect-support tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798488985382099) to an exact distribution under the marked-spine constraint.

Work over F2. Let S=A+A^T for a loopless binary adjacency square. Each off-diagonal entry of S is 1 exactly for an ordinary directed pair, 0 for an equal-bit defect. Require S_{i,i+1}=1, i=1,...,n−1, i.e. the marked spine pairs are nondefective (one can then choose their directed signs to make the forward Hamilton path). Let N(n,r) count such labelled alternating matrices of rank exactly 2r, for n≥2. This counts support charts rather than the marked arc choices. Each S gives exactly 2^(binom(n,2)−(n−1)) binary digraphs with the fixed directed nondefective spine: every other unordered pair has two possible physical states, while spine states are fixed.

## Symplectic realization and exact all-rank formula

An alternating form S of rank 2r is represented as S_{ij}=⟨v_i,v_j⟩ in the standard nondegenerate symplectic V=F2^(2r), with columns v_i spanning V. Choose a basis of the quotient by the radical and identify its form with V; any two spanning presentations of the same S differ by a unique symplectic automorphism. Thus N(n,r) equals the number of spanning sequences in V with ⟨v_i,v_{i+1}⟩=1, divided by |Sp(2r,2)|.

For any subspace W≤V, write w=dim W and b=dim rad(W). The number of such sequences entirely in W is

(2^w−2^b)·(2^(w−1))^(n−1)

if w≥1, and zero when the form is zero. Indeed the first vector must be nonradical in W; every next vector must have pairing one with the previous, giving exactly 2^(w−1) choices, necessarily nonradical. Apply subspace-lattice Möbius inversion, whose value in codimension c is (−1)^c 2^(c(c−1)/2), to the condition that the sequence spans V. It follows that

**N(n,r)=1/|Sp(2r,2)| · Σ_{W≤V} (−1)^(2r−w) 2^((2r−w)(2r−w−1)/2) (2^w−2^b) 2^((w−1)(n−1)).**

Terms with w=0 are interpreted as zero.

For a closed sum over dimensions, write w=b+2t and 0≤t≤r−b. The number of W of radical dimension b and nondegenerate quotient dimension 2t is

I(r,b) · |Sp(2(r−b),2)| / (|Sp(2t,2)| |Sp(2(r−b−t),2)|),

where

I(r,b)= ∏_{i=0}^{b−1}(2^(2r−i)−2^i) / ∏_{i=0}^{b−1}(2^b−2^i).

The first factor counts isotropic b-subspaces by successive independent orthogonal vectors. For each such radical R, W/R is a nondegenerate subspace of the symplectic quotient R^⊥/R; its complement is unique and the symplectic group acts transitively on these decompositions, giving the second factor. Use |Sp(2r,2)|=2^(r²) ∏_{i=1}^r(2^(2i)−1) (the standard ordered symplectic-basis count). This makes the formula finite in r, independent of n except the explicit powers.

## First two nontrivial rungs

At rank two (r=1), the three nonzero vectors in F2² have pairing one exactly when DISTINCT. Thus every allowed sequence is a proper three-coloring of the marked path, and already spans. Quotient by Sp(2,2)=S3 gives

**N(n,1)=2^(n−2).**

This also gives a direct description of the rank-two supports: assign three possible color classes with adjacent vertices in different classes; defects occur exactly within a color class. Some classes can be empty; rank2 guarantees at least two colors actually occur. Thus the ternary labels are literal, not independent triangular orientation addresses. Their color-renaming quotient is binary in count.

At rank four, the ambient form is on 16 vectors. The nonzero W terms are: whole space (15 selectable starts, next 8); 15 hyperplanes with radical dimension1 (6 starts, next4, Möbius −1); 20 nondegenerate two-planes (3 starts, next2, Möbius +2). Divide by |Sp(4,2)|=720 to get

**N(n,2)=(8^(n−1)−6·4^(n−1)+8·2^(n−1))/48.**

For n=4 the rank2/rank4 counts are 4/4; n=5 gives 8/56; n=6 gives 16/560/448 at ranks2/4/6. Total supports across ranks must equal 2^(binom(n,2)−n+1), because only the n−1 marked path entries were fixed. These identities refine the unconditional alternating-form rank counts at the physically marked spine rather than imposing arbitrary independent orbit weights.

This is an exact enumeration of binary defect supports and their marked path lifts, not a claim that a given alternating rank determines Hamilton counts or prime-H realization. The peer's rank/score collisions explicitly show why orientation choices remain essential.
