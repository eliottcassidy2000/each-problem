# GLn Splitting: exact balanced integer shares and incidence-count static routing

**Source pass:** complete pinned [Normalization.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/Normalization.lean), [Programs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/Programs.lean), and [Rounds.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/Rounds.lean) read in bytewise order. The following are independent mathematical refinements of their finite combinatorics. No Lean kernel replay, no assertion about the global abc theorem.

## Exact share energy
Normalization's private sq_share estimates r(floor(u/r)+1)^2 by (1+δ)u²/r+t r. This pays one surplus unit at every copy, even when u is divisible by r. The actual IsRoutedProgram.split hypothesis in Programs requires only original capacity ≤ Σ n'_p, not equal capacity at every copy.

For nonnegative integer u and r≥1, write u=rq+s, 0≤s<r. The unique multiset minimizing Σ a_i² over nonnegative integers with Σ a_i≥u is r−s copies q and s copies q+1. Exchange a unit between two values differing by at least two to strictly lower the energy, and remove surplus units if the total exceeds u. Exact minimum and peak are
```
Σ a_i² = u²/r + s(r−s)/r,
max a_i = ceil(u/r).
```
Thus the sharp uniform additive price is floor(r²/4)/r, attained when u mod r is a middle residue. No multiplicative energy loss is necessary. At u=0 both demand and energy are exactly zero.

In norm's actual proof, u(q,o,ω)=Σ_b (ν q b o ω).w. Replace the padded p-indexed capacity by floor(u/r_q)+1[p<u mod r_q] for p<r_q, zero otherwise. Its sum is exactly u, so the same split lemma applies; it is a deterministic map of the same short-observable packet and p. In the pointwise energy inequality, this changes the bound (1+δ)Ψ+c'|Ow| to
```
Ψ + |Ow| Σ_q floor(r_q²/4)/r_q .
```
There is no rounding correction at r_q=1. This preserves the demand and does not raise the maximum share, and would allow a smaller normalization constant once the short-observable and index-map Lean bounds are replayed. This is the exact numerical and combinatorial replacement, not a claim that the source Lean theorem was edited or rebuilt. In particular tensor's use of norm with r=1 needs no rounding-loss charge whatsoever.

## Static gadget accounting
Programs' IsRoutedProgram.out converts a dynamic program with hidden variables Θ and local constraints C into a static placement with link capacity n_p, using an injective address e:Θ→P×Fin z ⊕ Fin Z. It defines live addresses at v by Q(v,s)=∃t, e(t)=s ∧ inc(en,k(t),v). Every t tagged by a local vertex is incident to one vertex, every t tagged by a loop is likewise incident to one, and every t tagged by a nonloop edge is incident to exactly two. As e is injective, summing the live-address count over vertices therefore gives exactly |Θ|+|Θ_cross|, where Θ_cross consists of edge tags with distinct endpoints. The locally placed operations use the injected constraint index f'; at most |C| can be different from the neutral constant one, since the default and all other vertex slots are one. In fact a renamed operation remains nonconstant if and only if its source is nonconstant (injectivity extends arbitrary assignments on the image).

The source proof estimates total live slots plus active operation slots by |V|N via separate per-vertex bounds. The *same* construction therefore satisfies the strictly sharper uniform bound
```
|Θ| + |Θ_cross| + #{c : A_c not identically 1}
≤ N + min(N, Σ_(nonloop p) n_p) ≤ 2N.
```
This uses only its already constructed address embedding and network condition, so it does not require a new routing gadget or any change to the signed contraction. The bound is attained by its incidence layout when all counted hidden variables traverse nonloop edges and there are no charged operations; this is a sharp worst-case incidence tally, not a universal lower bound on optimal circuits. For empty or singleton vertex sets use the exact count, or the minimum with |V|N.

## Round filling
In Rounds.exists_ports, for d=card D>0 and 2d≤2^k, the chosen r=floor(2^k/(2d)) is the largest uniform replication fitting the binary port bank. Its occupied-port fraction is 2dr/2^k>1/2, with the strict bound because r≤ratio<r+1≤2r. The source only needs ≥1/2. More generally the r-dependent vacant slots are the remainder of 2^k modulo 2d, rather than an independent loss per original vertex. This is a separate finite packing register in the star/routing move iteration, not an independent estimate of the crossing hypothesis.

Three pinned archive lenses: [weighted Ferrers balancing](https://github.com/eliottcassidy2000/math/commit/deaa365cd09fbfa61497a5ceb949acce4b6f229d) retains actual integer capacities before optimizing; [alternating interval-gauge tariff](https://github.com/eliottcassidy2000/math/commit/50abc7c1fec58d024e27a4873537771ecdcb3172) distinguishes a full packet from boundary fragments; [two-sided modular path capacity](https://github.com/eliottcassidy2000/math/commit/5353ab67024ebc700f152983b8cc9e2deb5f06da) makes the number of endpoints explicit rather than charging every ambient station. These are valid finite-register analogies only.