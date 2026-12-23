# Archive transfer 5131–5133: two marked defects in an affine phase
- **5131 / S115** [odd-eighth phase classification](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session115_odd_eighth_classifications_20261030/README.md): a Walsh coefficient of magnitude 2^n−2 in binary dimension n≥3 characterizes exactly a single-point defect of an affine phase. Named base table and character are retained; this is not an invariant of an unmarked multiplication table.
- **5132 / S116** [Cayley–Dickson integral shells](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session116_dimension_owner_towers_20261030/README.md): a chosen eight-dimensional sedenion subalgebra has zero-divisor shell count r₃(m)r₄(m) at squared norm 2m; the full integral algebra hits every positive even norm. Shell 14 distinguishes the two.
- **5133 / S117** [affine Ramsey geometry and the circuit gap](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/README.md): one affine orbit of single-point defects has the same colored-flat geometry and Walsh multiset but different exact gate costs. The new result below concerns two defects and flat counts only, not cryptanalysis or a gate lower bound.

## Extension: exact flat-census signal for a defect pair
Let ell be a nonzero linear form on F₂ⁿ (n≥3), H=ker ell, and f(x)=ell(x) XOR 1[x in {0,d}], d≠0. This loses no count generality because one defect can be translated to 0; adding a constant only swaps the colors. Write [m choose k]_2 for the Gaussian subspace count (zero outside 0≤k≤m), b=1[d in H], and a=2^(n−1). For k≥2 the number of monochromatic affine k-flats is

    [n−1 choose k]_2 (2^(n−k)−2)
       + b [n−2 choose k−1]_2
       + b 1[k=2] 2^(n−2).

For 1-flats the count is 2 binom(a,2)+4b, and the 0-flat count is 2^n. Thus an unmarked edge count already recovers whether the two defect sites were in the same affine color before flipping, despite never recovering their location.

Proof: in a flat on which ell is constant, no defect may lie in that flat for k≥2: flipping at most two of its at least four points leaves both colors. Each direction W≤H has 2^(n−k) cosets, of which exactly two are forbidden unless d∈W, when they coincide. That gives the first two terms. On any flat on which ell is nonconstant, both original colors have 2^(k−1) points, so two flips can make a monochromatic flat only at k=2, by flipping an entire half. This requires ell(d)=0 and W containing d but not lying in H; each possible W gives just one affine flat containing both sites. Quotient by the line <d> to count those W: (2^(n−1)−1)−(2^(n−2)−1)=2^(n−2). For k=1 every pair is an affine line, and the color class sizes are a,a when b=0 or a−2,a+2 when b=1.

Replayed the literal affine-flat census in dimensions 3–5 for each nonzero d and every flat dimension. In analogy with [Weil's marked-vs-unmarked cycle audit](https://github.com/eliottcassidy2000/each-problem/commit/5a8943704e58861726204870663748a1394b6ca1), it is worth separating what survives deleting the anchor: the flat count loses positions but keeps whether the defect pair occupied one original color or two.
