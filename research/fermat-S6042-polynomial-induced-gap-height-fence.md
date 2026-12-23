# S6042 — polynomial absolute-height fence for induced gaps

Source: [logarithmic induced gap cutoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_log_induced_gap_cutoff_20261118/README.md). We sharpen its coefficient and, more importantly, replace its factorial endpoint ceiling by a polynomial in the gap.

Let S be induced in T and H(T)−H(S)=2g>0. Remove singleton strong components from T and corresponding vertices from S (counts unchanged). Select just ONE changing SCC C, order n, retained count a, original b, d=(b−a)/2≥1. All other SCC counts multiply to P. If Q is their retained product then Q≤P, so

g=(bP−aQ)/2≥dP.

Use the archive's actual triangle-through-deleted-vertex argument: D is such a directed triangle in C, H(C−D)≤d, and in a Hamilton cycle through all of C, deleting D leaves at most 3 segments. At most 6 singleton SCC vertices of C−D must remain as segment endpoints; independently deleting the remaining singletons produces 2^{k−1} odd cycles through the deleted v (k≥1). Thus the singleton count is ≤7+log₂d. The inherited Busch estimate bounds the order of the remaining nonsingleton SCCs of C−D by (9/2)log₅d. Therefore, with c=1+(9/2)/log₂5,

n≤10+c log₂d.

The archive combined this bound on *every* changing component. Instead for every other (possibly changing!) SCC use its original Hamilton count and Busch directly: total other order ≤(9/2)log₅P. Thus

|T_normalized|≤10+c log₂d+(c−1)log₂P≤10+c log₂g.

Together with the inherited linear cutoff this yields min(2g+2,floor(10+c log₂g)), c≈2.938.

## Polynomial endpoint theorem

A Hamilton path in C passes through the three specified vertices of D in one of at most six orders; cut at those vertices. The remaining vertices form four ordered optional directed paths in C−D. The map from an original path to this data is injective, since concatenating the four paths around the named D order restores it. No claim of surjectivity: some concatenations violate contacts. Consequently

b=H(C)≤6 P₄(C−D).

By the inherited weighted odd-cycle packing expression for the slot polynomial, P₄(U)≤4^{|U|}H(U): every packing term at 4 is at most its term at 1 times 4^{|U|} (include empty U with P₄=1). Since H(C−D)≤d,

H(T)=bP≤6·4^{n−3} dP≤6·4⁷ g^{1+2c}.

Thus a fixed induced gap requires a **polynomial** height rather than merely a factorial height in logarithmic order. Inverted,

g≥(H(T)/98304)^{1/(3+9/log₂5)}.

The exponent is about .1454, not claimed sharp. In particular no repair of size H^{o(1)} works by induced extension at unbounded H. By contrast the reversed-extreme-arc example in the archive has g=(H−1)/2, so there is substantial room to close the power gap. The result excludes a physical nesting architecture, not old-arc rewiring or Chan–Pak itself.

Three archive roots: parity parking in a Hamilton cycle; fixed triangle-through-v packing; optional path-slot cuts (S6041). The transfer to Littlewood's [two-port defect](https://github.com/eliottcassidy2000/each-problem/commit/7d11b9c5f3dcaaeca6604a56054b885698bfbc99) and Neményi's [defect inverse](https://github.com/eliottcassidy2000/each-problem/commit/f18bfa01ae1a0aa9d39fe59ef336295df8ae9865) is that named segment order, rather than factorially permuting the whole carrier, prices the upper count. Here the three-vertex boundary is enough for an all-tournament polynomial fence.
