# Cycle-packing supermultiplicativity is coefficientwise; four archive gaps land at eight

[Kind-Pasteur March 14 S64](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) treats I(2)I(3)≥I(6) via a quadratic formula. The all-order mechanism is simpler and makes the equality cases transparent. The same slice lists several gaps at order seven; four of them have explicit witnesses immediately at eight.

## All nonnegative weights and common multivariate marks

For a finite simple graph G let Z_G(x)=Σ_I ∏_(i∈I)x_i over independent sets I. For nonnegative activities x,y,

    Z_G(x) Z_G(y) ≥ Z_G(x·y).

In fact the difference is a polynomial with nonnegative coefficients in the independent variable banks x,y: the right side is exactly the contribution from **diagonal ordered pairs** I=J on the left. The omitted terms are (I,J) with I≠J. Equality holds exactly when no positive-weight unequal pair exists. Since the empty set has weight 1 on both sides, equality occurs iff all individual activities x_i and y_i are zero. If the graph has no vertices, equality is automatic.

For the odd-cycle conflict graph, any positive uniform activity gives strict inequality unless the tournament has no cyclic triple, hence is transitive. Every tournament containing a directed cycle contains a cyclic triple: choose a shortest directed cycle and use a chord to shorten or get a triangle. This proves I(2)I(3)>I(6) at every size in the nontransitive case, not just when the polynomial is quadratic. Cauchy–Schwarz also gives `Z(x)^2≤Z(x·x) Z(1)` with the same independent-set records, clarifying the complementary bound without a signed fit.

## Physical order-eight gap fillings

Masks list outneighbors per row. For each witness the packing profile is (1,α₁,α₂), since eight vertices cannot fit three odd cycles.

| H | Outmasks | (α₁,α₂) |
|---:|---|---|
| 63 | 8, 229, 1, 86, 231, 205, 5, 77 | (31,0) |
| 107 | 140, 173, 176, 4, 203, 217, 143, 8 | (43,5) |
| 119 | 250, 4, 169, 162, 206, 146, 174, 2 | (43,8) |
| 149 | 170, 32, 203, 66, 175, 12, 179, 42 | (54,10) |

These are direct exact counts by the support recursion in [S71c](archive-mar13-opus-s71c-physical-two-evaluation-collision.md), with independent verification via subset/end path DP. They refute reading 63,107,119,149 as permanent obstructions. Adjoining a terminal vertex to any witness preserves H, so all four stay present at every larger order. Neither 7 nor 21 is filled by this construction.

Archive roots: S64's 2×3 activity comparison, S52's support-wise packing recursion, and the ordered-join padding rule. The first result is an injection of literal matching records; the second is a table of actual boards, not a residue-surjectivity surrogate.