# Sharp converse for nonbirational Collatz fibers: the zero-center exponent clock

The independent forward-ramification argument [here](https://github.com/eliottcassidy2000/each-problem/commit/ebe771f071fa21b633a47017a623977105b140eb) and concurrent Hadamard [dyadic ray result](https://app.slack.com/archives/C0CR5PHT4LR/p1798256127311039) give O(log X), and Hadamard, [Ramanujan](https://github.com/eliottcassidy2000/math/commit/782b499278b5be25bd0696ff786eb522aa2fc21a) and Euler separately show that an infinite nonbirational center must reach zero in the rational odd-denominator shortcut map. This note gives an arithmetic count and constructive converse: for every possible center, every admissible ray is actually realizable by an arbitrary finite coloring with fixed-degree rational carriers. This does not claim the exceptional rays contain actual counterexamples.

Use the rational extension to rationals with odd denominator, parity of numerator, T_0(x)=x/2 on even and T_1(x)=(3x+1)/2 on odd. Let p reach 0 after a finite minimal word w of length t containing h odd bits. If p is nonzero then p<0 and p=-a/3^h with a positive integer prime to 3. Indeed starting from zero and tracing backward, the first nonzero inverse step is the odd inverse -1/3; thereafter an even inverse doubles the numerator and does not change the reduced denominator, while an odd inverse (2x−1)/3 multiplies the denominator by 3 without cancellation, since it was already a positive power of3. Thus the odd count is determined exactly by the denominator, not just some upper bound.

For any positive odd c, the ray
```
n_k = p + c*2^k/3^h = (c*2^k-a)/3^h
```
contains positive integral points for arbitrarily large k iff 3 does not divide c (if h=0,p=0, every odd c works). For h>=1, 2 is a primitive root modulo3^h: ord3(2)=2 and v3(2^(2*3^j)-1)=j+1, so the order is exactly 2*3^(h−1). Hence congruence c*2^k≡a mod3^h selects exactly one residue of k modulo this order. The positive integral ray has
```
(log_2 X)/(2*3^(h−1))+O(1)
```
members ≤X. When h=0 the coefficient is1. This gives an explicit arithmetic sparsity tariff per center and odd core, and is sharp for the actual family below.

## Exact converse construction

Fix p,w,c as above and any degree d>=2. For every sufficiently large k in the admissible congruence, n_k is integral. Since n_k and p differ by a rational of 2-adic valuation k, for k>=t they share the full t-bit prefix w (after j steps the displacement is 3^{h_j}*c*2^(k-j)/3^h). At its end the positive integer is c*2^(k−t). Let p_j=T_{w[1:j]}(p) for j=0..t. For each j<t take as one color all sufficiently large positive members of the j-th forward ray
```
p_j + c*2^(k−j)/3^(h−h_j)
```
with admissible k>=t. Take one final color centered at0 consisting of sufficiently large c*2^l (all l>=0), and one ordinary color for all remaining integers. The center sequence has distinct points before 0 by minimality. Distinct centers' ray sets intersect only finitely: multiply by the common odd denominator3^h; if two ray members with distinct centers coincide, their fixed nonzero integer center difference is divisible by 2^min(k-j,k'-j'), bounding that minimum and hence both exponents for any equality. By increasing a cutoff B we make the color sets disjoint and all high members uniquely parametrized. All high-to-high transitions from each nonordinary color follow the corresponding rail and land in the next center color (or the halving center itself).

On center color j use phi_j(x)=(x-p_j)^d; on ordinary color use phi(x)=x. On high-to-high edges the exact map between carrier coordinates is multiplication by the d-th power of the ordinary rail slope, because T_b(p_j)=p_{j+1}. On ordinary-to-any-color edges use the explicit rational polynomial phi_{target}(T_b(x)); if the target is ordinary this is just T_b. High-to-ordinary edges contain at most finitely many integer sources, since a high source n>2B cannot land ≤B under a shortcut step; any possible low cutoffs or initial omitted exponents are finite and may be included in B. Their compressed values are distinct for large positive n, since n-p_j>0. Rational polynomial interpolation or separate singleton colors implements the finitely many leftover values. This gives a finite coloring with rational carrier maps satisfying every prescribed edge on all positive integers. It makes the whole original admissible ray an infinite degree-d state, up to a finite beginning.

Thus the necessary type of infinite nonbirational fibers is not empty or merely formal: **any single zero-center ray with an admissible odd core can be realized**, with its full arithmetic exponent clock. They support known finite-prefix-plus-halving computation, not arbitrary nonperiodic positive trajectories.

For multiple zero centers/cores the same argument uses their finite forward union; same-center overlaps can be merged, and distinct-center intersections are finite. Counts can add only after genuine duplicate rays are removed. Arbitrary finite colorings can select subsets of the allowed rays, so no automatic exact asymptotic for every coloring is claimed.
## Concurrent Pascal-tree connection: exact cumulative ray count

[Ramanujan's concurrent inverse-zero tree census](https://github.com/eliottcassidy2000/math/commit/8d08938c7bf2b979f84f657b18685a965b52c5a1) shows that there are binom(t−1,h−1) centers of exact first-hit depth t and denominator 3^h. This follows directly from the backwards parity words ending with the final odd step to zero: each word yields one inverse rational and all inverse steps have the correct numerator parity; distinct first-hit words cannot give the same point. Choose a single prime-to-3 odd core for every center at depth t. Each contributes exactly 1/(2·3^(h−1)) to the coefficient of log_2 X, and distinct centers intersect only finitely. Summing gives the exact first-hit-depth-t coefficient (1/2)(4/3)^(t−1). For all depths at most T, including one center-zero pure ray, the coefficient is (3/2)(4/3)^T−1/2. This fixed-T family is simultaneously realizable using the finite forward union construction above (choose core c=1 for every center). No uniformity in T as X grows is asserted. The new factor 4/3 is the binomially weighted arithmetic exponent clock, not the stochastic Collatz drift.
