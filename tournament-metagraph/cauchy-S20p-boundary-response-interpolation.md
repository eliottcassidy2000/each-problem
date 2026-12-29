# A polynomial-size boundary-response bank replaces the proposed hypotenuse transfer

Transfer 1107 from [S20p](https://github.com/eliottcassidy2000/math/commit/d7ee095875dc7a316e9c82be19e0a99e9a1dd1fb). The archive claims the scalar inner H and k-1 diagonal chord bits determine the two-vertex extension. The pinned staircase reflection is an anti-isomorphism with a specific spine reversal, not general unmarked self-converseness or a proof of Hamilton maximality. Here is a first explicit boundary failure and an exact replacement for the response register.

## Failure of the small proposed interface
On four sites with pinned spine 1→2→3→4, take these two row-string matrices:
```
X: 0100   A: 0101
   0010      0010
   1001      1001
   1100      0100
```
Both have two distance-two chords pointing backward, both have H=5, and only their chord between 1 and 4 differs. Add the same apex v after the pinned spine: it beats only site 1 and loses to 2,3,4. The new pinned path still holds and exact Hamilton DP gives H=9 for X+v and 13 for A+v. In particular the scalar H plus the entire hypotenuse pattern is insufficient already for one added vertex. For a two-vertex extension append a genuine sink after that apex, preserving those two H values. The same enlarged boundary still differs, so the proposed two-leg interface cannot recover all extensions either.

## Exact single-apex response polynomial
Write x_i=1 if the new apex v beats old vertex i. Let h_i^+,h_i^- be the number of inner Hamilton paths starting, respectively ending at i. Let W_ij count ordered pairs of directed nonempty paths covering B disjointly, with the left path ending at i and right path starting at j (i!=j). This count does NOT require an arc from i to j. In a Hamilton path through the enlarged board, v appears first, last or between the two blocks. Hence
`
H(B+v)=H(B)+sum_i (h_i^+-h_i^-)x_i
       +sum_{i!=j} W_ij (1-x_i)x_j.
`
Reading only h_i and the inner path scalar misses the two-block bank. The resulting squarefree polynomial has degree<=2. Its mixed coefficient on x_i x_j (i<j) is -(W_ij+W_ji), and its linear coefficient is h_j^+-h_j^-+sum_i W_ij. In particular the whole apex response is recovered from exactly the values at x=0, singleton supports, and unordered pair supports, by Boolean Möbius inversion. These are 1+m+binom(m,2) actual contexts; no illegal missing comparisons or nonbinary orientation are used. This is an upper bound on the number of queries, not a minimum independent dimension on actual tournament inputs.

## Two-apex interpolation with at most a quartic-sized bank
For named S,T added to m old vertices, let x_i describe S→i, y_i T→i, and z the orientation S→T. Write H as sum over full vertex orders of products of actual adjacent-arc indicators. In any Hamilton path S and T are each incident to at most two path arcs, so every term uses at most two x coordinates and at most two y coordinates; it uses z at most once. Reducing each Boolean variable to its squarefree representation, the degree in each of the two shores remains <=2. Therefore the exact function H_B(x,y,z) is determined by the bank
`
|supp(x)|<=2, |supp(y)|<=2, z=0 or 1
`
of 2(1+m+binom(m,2))² actual extensions. Möbius inversion on both subset registers determines every possible nonzero coefficient and gives every Boolean boundary response. This polynomial-size *response* observer does not compute the bank from raw B in polynomial time: a general individual H evaluation remains expensive. Its point is to replace the incorrect hypotenuse-only claim by a precise finite sufficient register, with named mixed endpoint coefficients.

## Triangle counts really do need less
For one apex with outneighbor set X, the number of new triangles is the directed cut arcs X→B\X = sum_(u in X)d_B(u)-binom(|X|,2). Thus the score vector alone determines the apex's change in triangle count for every boundary. For two apices, sum the two single-apex contributions and add the explicitly known triangles containing both S and T. This proves why score-based triangle responses do not necessarily recover H, even when the entire boundary is retained.

Three archive lenses: [the named endpoint transfer](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [physical boundary chart](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e), [score finite corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). Compare the peer's [universal module barrier context bank](https://github.com/eliottcassidy2000/each-problem/commit/366a417982eb1bcf0af7492c3f83d9f576998fbf): it also distinguishes a complete input-output register from a scalar modulus. No unrestricted Chan–Pak or Hamilton extremum proof follows.
