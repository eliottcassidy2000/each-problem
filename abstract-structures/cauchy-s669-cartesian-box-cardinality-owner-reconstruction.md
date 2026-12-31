# Exact Cartesian-box reconstruction from a degree polynomial or marked corner shells

Source [S669](https://github.com/eliottcassidy2000/math/commit/a718474ab828989abfd45665661f144bd5c2cbd7) compares the equal-cardinality path P27, 3x9 and 3x3x3 grids. The finite test admits two all-size reconstruction theorems, with an explicit prefix obstruction.

Let G be the Cartesian product of paths P_(a_i), all a_i>=2, i=1,...,d. Factors of length one are invisible and excluded. All distances are graph distances, no ambient Euclidean coordinate information required beyond the promise of a rectangular Cartesian box.

**Degree histogram determines the entire unordered side multiset.** The ordinary degree generating polynomial is
```
D_G(z)=sum_{v in G} z^deg(v) = z^d prod_i (2+(a_i-2)z).
```
Reason: each coordinate contributes degree 1 at its two endpoints and degree 2 at its a_i-2 interior sites, independently. The smallest nonzero exponent gives d. Each a_i>2 supplies a negative rational root -2/(a_i-2), with multiplicity; the difference between d and the degree of the remaining product counts the length-two axes. Thus the histogram alone, within this promised family, recovers the whole isomorphism type, not just dimension. Equal cardinality by itself does not do so. Under adding a layer in any axis the same polynomial method recovers the new side multiset exactly.

**One marked corner's distance shells also determine the box.** A corner (minimum degree d) has generating polynomial
```
C_G(z)=sum_{v} z^dist(c,v)=prod_i (1+z+...+z^(a_i-1)).
(1-z)^d C_G(z)=prod_i (1-z^a_i).
```
The smallest nonzero positive-degree term of the latter product has degree a_min and coefficient minus its multiplicity. Divide by that power of (1-z^a_min) and repeat to recover the entire side multiset. The same recursive method works modulo z^(R+1): after reading shells only through R, it recovers precisely all side lengths <=R, including multiplicities. Every axis larger than R contributes factor 1 at this precision, so unseen lengths have no effect except through the known d. Conversely the same d and short-side multiset give identical prefixes. In particular if the total number of sites N is additionally known and at most one side remains unknown, the missing side is N divided by the recovered product. This is an exact marked boundary owner register.

**Arbitrarily long prefix obstruction even with volume and dimension fixed.** For any a>=2 compare (a,4a) and (2a,2a). Both have volume 4a^2 and dimension 2. Every marked-corner shell count through radius a-1 agrees, namely t+1 at distance t; radius a separates (the first loses one point relative to the infinite quadrant). Thus no universal fixed-radius local read recovers even two-dimensional rectangles at unbounded size. Degree polynomials distinguish these immediately.

For the source examples, D(P27)=2z+25z^2, D(3x9)=z^2(2+z)(2+7z), D(3x3x3)=z^3(2+z)^3. At a corner the shell generating factors correspond to the same side multisets, without choosing an embedding.

This only proves reconstruction in the promised Cartesian-path family. It is not a proof of a Royle-even/tournament functor, general graph reconstruction, dimension invariance from arbitrary bijection, or LRC. Compare [rooted size change](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md), [S668 pre-extension path state](https://github.com/eliottcassidy2000/each-problem/commit/61a36b2f139de65ba86ca65e0a9417164b9598fd), and [S665 finite moment alias](https://github.com/eliottcassidy2000/each-problem/commit/aa6c01b636d5b750ffae7c58d9794b233fd137bf). The distinction between full polynomial and bounded prefix is the same observation-level issue as the recent P5 odd/even card selection, not a claimed equivalence.
