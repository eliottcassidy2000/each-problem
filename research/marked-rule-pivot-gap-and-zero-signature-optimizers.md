# Exact pivot-loss and all optimizers of the coordinate rule envelope

Let D_i and the forced c be coordinate in the common basis of S, as in [the constant-atom polarization](https://github.com/eliottcassidy2000/each-problem/commit/1e1e9e9da22411d0b822f5f6f86bd2f54554a5af). For β_i≥0 and B=Σβ_i, let F(V)=Σβ_i dim(V∩D_i)−(B−γ)dim V on V⊇c. Put w_j=Σ_{i:j∈D_i}β_i−(B−γ).

For arbitrary V⊇c, choose a coordinate pivot set J, that is, a set for which projection V→K^J is bijective. Thus V is the graph of a matrix L:K^J→K^(J^c). Every forced coordinate is in J and its column of L is zero. Then
```
max F − F(V) =
  Σ_{j∉J,w_j>0} w_j
  + Σ_{j∈J\c,w_j<0} (−w_j)
  + Σ_i β_i rank L[J^c\D_i, J∩D_i].
```
Indeed a vector of V lies in D_i iff its pivot coordinates outside D_i vanish and its remaining pivot tuple lies in the kernel of the displayed block. This identifies every loss as a literal forbidden matrix minor, not an independent bound. Add the two nonnegative P-dependent rebates from [the fixed-K identity](https://github.com/eliottcassidy2000/each-problem/commit/8cbffd1dc10bd2807b37c932bd4424236c8c7d0a) to obtain the exact total gap between the actual marked defect and the unrestricted benchmark, for the actual V=S∩K.

**Equality.** Every maximizer contains c and all positive-weight axes, has no other negative support, and on the zero-weight coordinates splits as an arbitrary direct sum over equal **positive-β incidence signatures** (including the forced zero-weight axes). In particular if no unforced weight is zero the maximizer is unique.

Proof: vanishing of the pivot costs forces J to contain every positive axis, and forbids any unforced negative pivot. A nonzero entry L_{k,j} for an unforced pivot requires j∈D_i ⇒ k∈D_i for every β_i>0. This implies w_k≥w_j. Every off-pivot weight is nonpositive, so a positive pivot cannot have a nonzero off-pivot entry, and a zero pivot can point only to another zero of exactly the same positive-β signature. The forced columns are already zero. Conversely any family of subspaces of the zero-signature blocks has only allowed entries in any pivot graph within those blocks, so has zero loss. All calculations are over the coefficient field with real nonnegative weights allowed.

This characterizes exactly what the literal V would have to look like to saturate the rule envelope, but does not assert that any arbitrary optimizer is realized by the restricted arithmetic expressions. No arithmetic prime or absolute shtuka is produced.
