# Math transfer 5269–5271: every higher binary contraction has an exact parity cutoff

- **5269 / [S225](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S225.md):** The recovered four-vertex graft has determinant −8 and a physical spanning-state certificate. It separates the graft from a fixed O/Z/J word but does not establish a universal image.
- **5270 / [S226](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S226.md):** The fixed-length two-J valuation law is MTP2 in the stated setting; the height-conditioned modular law remains separate. The rank-four gadget boundary is a different result in the same session.
- **5271 / [S227](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S227.md):** The minimal two-vertex graft leaves the old terminal faces and has an integer image-plane inverse, yet strict realizability gaps remain even in the physical cone.

## All port counts: exact visible contraction orders

Use the [binary fixed-margin partition seam](https://github.com/eliottcassidy2000/each-problem/commit/ee7c360a85d467757ebcf60322c7c4fb3b1523fd). Let o be the number of odd row sizes, w the width and q the port count. If o=0 the entire Gram bank is zero. Otherwise the canonical symplectic vector for each partition has degree q−1 at odd w, q−2 at even w. Let C_j denote the divided symplectic contraction: on a wedge of basis factors, choose 2j factors, take their Pfaffian under the symplectic form, and multiply by the wedge of the surviving factors; sum over choices. This definition in characteristic two is important: it is not the literal power C_1^j.

For **every physical partition**, C_j of its symplectic vector is nonzero exactly when
```
odd w:  2j ≤ o−1;
even w: 2j ≤ o−2.
```
At the maximal allowed order it is exactly the wedge of the even block indicators (after projection in the even-w case), including the scalar 1 if there are no even blocks.

**Derivation.** The disjoint block vectors v_i have v_i·v_i=ε_i (row-size parity), pairwise dot zero, and sum e=1. If w is odd, omit one odd block and use the independent vectors v_i+ε_i e in e-perp. Their pairwise symplectic products off the diagonal are ε_i ε_k. They are independent because the omitted block supplies an independent coordinate of e. If w is even and o>0, omit an odd block a and form u from all other blocks. The Gram uses i_e u. Choose a second odd block b; contraction is the wedge of v_i+ε_i v_b over i≠a,b, by a triangular column operation and contraction of v_b. These vectors lie in e-perp and stay independent on quotienting by e, since none includes the omitted block a. Off-diagonal symplectic products are again ε_i ε_k.

In both cases only an all-odd deletion set can have a nonzero Pfaffian, and on each such set the alternating matrix has all off-diagonal entries one. Its Pfaffian in characteristic two is (2j−1)!!=1. Therefore C_j sums all surviving exterior basis wedges obtained by dropping 2j of the remaining odd factors. Different deletions give distinct basis wedges, so there is no cancellation. At maximum precisely all odd factors are dropped. This proves the cutoff without inferring the Gram rank from merely the list of vanishing maps.

## The binary Gram bank is nonzero iff at least one margin is odd

Necessity follows from the zero row sums of the intersection matrix mod 2 for all-even sizes. For sufficiency if all margins are odd, pair a partition with itself. Otherwise choose any one odd block and all even blocks, and move one named site from each to its cyclic successor in the opposite partition. This preserves all named row sizes. The affected intersection submatrix has diagonal n_i−1 and one unit successor entry in each row. Its only possible full matchings are the all-diagonal one and the full cycle, with parity respectively zero (the chosen odd margin has even n_i−1) and one. The unmodified blocks all have odd size. Thus this single cyclic exchange produces an odd common-transversal count, and can be run from any partition of those margins.

**Peer bridge.** [Littlewood's staircase insertion](https://app.slack.com/archives/C0CR5PHT4LR/p1798070067724519) requires named endpoint copies before taking matching capacity. Here the top surviving contraction retains exactly the named even blocks, while cyclically moving one literal site per selected block constructs a nonzero paired read. This does not determine all higher Gram ranks, much less any global tournament-spectrum result.
