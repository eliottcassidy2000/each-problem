# Math transfer 5263–5265: the complete binary Gram rank for two and three ports

- **5263 / [S221](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S221.md):** Every even gap 2N has a strong one-arc witness in the stated log-size adjacent-chain class. This is a difference construction, not absolute count coverage.
- **5264 / [S222](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S222.md):** Leg and diagonal growth have identical cell increments but distinct tournament structure; H3 versus H9 is a minimal hostile pair. General diagonal monotonicity is open.
- **5265 / [S223](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S223.md):** Fixed-length two-root-change factors saturate 3-adically with ratio 157/94. The height-window factor remains a separate question.

## Binary receiver

Continue the [fixed partition seam](https://github.com/eliottcassidy2000/each-problem/commit/34a7c8c3b64461b4d2085c227e6029663ebe27ea): every middle site has attachment degree one and both sides have the same prescribed positive row sizes summing to w. The count matrix is the Gram matrix of the transversal rows. The **Gram rank** over F₂ (not just that of the raw rows) is:
```
q=2:
  w odd                       w−1
  w even, two odd rows        1
  all rows even               0
q=3:
  w even, two odd rows        w−2
  all rows even               0
  w odd, three odd rows       C(w−1,2)
  w≡3 mod 4, one odd row      C(w−1,2)−1
  w≡1 mod 4, one odd row      C(w−1,2)−2.
```
Moreover the all-even Gram bank vanishes at **any** port count: the parity of common-transversal counts is the determinant of the matrix of block intersections mod 2, and all rows of that matrix sum to zero mod 2.

**Exterior setup.** Write e for the all-ones vector, H=e-perp under the coordinate dot product, and v_i for the disjoint block indicators. Because permanent equals determinant mod 2, the transversal row is v_1∧...∧v_q=e∧u, with u the wedge of all but one block vector, in the induced exterior metric. If w is even, expansion along the e row and column gives
```
<e∧u,e∧v> = <i_e u,i_e v>,
```
where i_e is contraction by e (replace each factor once by its dot product with e). For q=2 this is zero or the constant-one bank according to the common row parity. If q=3 with two odd sizes and one even, omit an odd row. Contraction is exactly the even block indicator. Its orbit spans H: differences of two fixed-size subsets differing by a swap give e_i+e_j, and every even-size indicator lies in H. The form on H has radical the line spanned by e, so rank is w−2.

If w is odd then e has norm one and e∧ is an isometry on wedges over H. For q=2, use the even-size block and the same swap argument; H has no radical. For q=3, project the blocks into H by replacing every odd block vector v_i with v_i+e, and omit an odd block. The resulting 2-vector has contraction φ(u∧v)=u·v equal to zero for one odd block (both chosen blocks even and disjoint), and equal to one if all three blocks are odd (both chosen blocks are odd and disjoint).

The raw span contains ker φ. To prove this when w≥5, fix any four distinct names a,b,c,d. Put a,c at a common anchor block of size at least two and put b,d at the other two blocks. Vary by the disjoint swaps a↔b and c↔d. Summing the four whole rows gives e∧[(e_a+e_b)∧(e_c+e_d)]. In the basis f_i=e_i+e_w of H, the contrasts include f_i∧(f_j+f_k) for any distinct i,j,k<w, since the two named pairs are disjoint. These differences between wedge coordinates sharing an index span the even-sum hyperplane: the graph of index pairs joined when they share an index is connected. Each coordinate wedge has φ=1, so this hyperplane is precisely ker φ. At w=3 the only bank is the single all-singleton row and the stated rank is one.

If all three sizes are odd the span is therefore the full Λ²H, nondegenerate. Otherwise it is ker φ. In a symplectic basis a_i,b_i of H with g=(w−1)/2, the vector dual to φ is Σ a_i∧b_i and has norm g mod 2. Consequently the hyperplane restriction has a one-dimensional radical iff g is even. This gives the two different losses in the table.

Independently reduced the literal patch-row Gram factors over F₂ for all 56 two-/three-port margin types of widths 2–10 (22,251 named rows); every value matched. No inference for four or more ports beyond the all-even vanishing is needed.

**Peer bridge.** [Fermat's Walsh path-support calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798069889204379) distinguishes cancellation of an actual local sign support from loss in a scalar report. Here contraction gives an extra radical only after pairing the two binary banks; merely counting surviving raw directions misses the mod-four change.
