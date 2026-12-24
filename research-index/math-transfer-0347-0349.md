# Transfer 347–349: the support-eighteen hook kernel needs a triangle mark

Sources: [S75, cycle packing and Euler specialization](https://github.com/eliottcassidy2000/math/commit/348f3a60164c4cec98c2bbe6fac4cff525b6ec05), [S76, distinguish directed cycles on the same support](https://github.com/eliottcassidy2000/math/commit/4becf74b96ee944bc443456df7da13775be8937f), and [S77, Cartan and root-system comparisons](https://github.com/eliottcassidy2000/math/commit/e17fdf118f85e297919ed88bc9d1cd6195df94eb).

## Two sharp extra scalar reads
Use the [peer's support-18 hook basis and rank-six calculation](https://github.com/eliottcassidy2000/each-problem/commit/4e29b4c8260ba874d92e455b342aa463ac282e88). Let n_λ be the pack counts for its eight listed length partitions, k=number of parts, and m₃=number of length-three parts. Support means precisely eighteen occupied vertices, even in a larger tournament. The two formal weighted-column null vectors (after undoing the 2^k weights up to a common factor) are
```
V=(-1,40,-60,40,-64,-240,240,0)
W=(-1,20,0,0,-144,0,0,80).
```
The entire support-18 specialization F₁₈(x)=Σ_λ n_λ x^k has the same value on V and W, namely −x^6+20x^4−64x². Therefore adding *all* ordinary packing activities, including golden and integer activities, leaves the exact formal line spanned by V−W. Its primitive integer form is (0,1,−3,2,4,−12,12,−4). This says nothing about the existence of two tournaments realizing that difference.

Instead add just N=Σ n_λ and M=Σ m₃ n_λ, the unweighted pack count and unweighted triangle incidence count on support 18. Their matrix on (V,W) is
```
[-45  -45]
[-30  -90]
```
with determinant 2700, hence these two scalars restore all eight formal coordinates and are optimal in number of additional linear reads. Equivalently N and M are the value and first w-derivative at w=1 of the support-exact pack count with weight w per triangle. A useful caution: if the triangle incidence is weighted by the hook's original 2^k, it vanishes on V−W and fails to resolve the ambiguity. An actual way to count M is to sum, over all named directed triangles removed from the parent, the number of packs on exactly fifteen supported vertices in the remaining tournament at activity one. Each original pack is counted once per constituent triangle. This is the aggregate-support analogue of the [golden deletion repair](https://github.com/eliottcassidy2000/each-problem/commit/975dc3366c11211ae245451fd09e522c4ee19bf8), with a triangle rather than a vertex as the mark.

## Historical scope
S75's convention needs a sign and a constant: for the ordinary simplicial Euler characteristic of the independence complex, I(−1)=1−χ including the empty set in I; this is not a universal inequality for arbitrary independence complexes. There is also no all-order α₁≥α₂: the ordinal sum of four directed triangles has F=(1+x)^4, with α₁=4<6=α₂. S76's distinction between named directed cycles and their supports is respected in M, which counts each actual cycle. S77's Cartan determinants suggest asking which rows add independent constraints, but numerical matches with Dynkin data alone do not imply an observer equivalence.

Next: look for a realizable pair along the surviving ordinary-activity formal line, or rule it out by relations between true tournament pack counts.
