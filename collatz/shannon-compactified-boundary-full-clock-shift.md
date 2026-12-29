# Boundary of the compactified accelerated Collatz itinerary: full compact alphabet and ternary clock

Follow-up to [C006 singular fiber](https://github.com/eliottcassidy2000/each-problem/commit/4766dfbdf46b3562481ae5bea7c1925ede64775d), Euler's itinerary-closure observation, and [the peer finite-window realization theorem](https://github.com/eliottcassidy2000/each-problem/commit/62eabc56cc2f2f2ccb8403a23a77fb2cd5aa6138). We use the latter's exact realization of any finite locally compatible path in the compact odd height/residue space. It does not say every infinite path comes from one integer.

## Exact dynamical system at the all-infinite-height boundary
Let A={1,2,3,...}∪{∞}, the one-point compactification of the positive integer clock. The closed subspace of the compact itinerary space with every height infinite is conjugate to the full one-sided shift A^N, including infinite alphabet letters. This holds for the plus map; the same coding works for any retained sign tape (shift both tapes).

For an odd 2-adic x let k(x)=v₂(3x+1) with k(-1/3)=∞. This is continuous into A, including at the pole. On the odd 2-adic units define
`
f_k(y)=(2^k y−1)/3       k finite,
f_∞(y)=−1/3.
`
Finite f_k are contractions with 2-adic Lipschitz factor 2^{-k}≤1/2, and f_∞ is constant. The family is uniformly continuous in k at ∞, since sup_y |f_k(y)−f_∞(y)|₂=2^{-k}. For each sequence (k_i) the formulas x_i=f_{k_i}(x_{i+1}) have a unique infinite solution: compute by iterating the inverse contractions with an arbitrary odd terminal value, then take the uniform limit. A finite initial clock bank fixes each initial x_i up to error 2^{-length}; convergence in A at any ∞ symbol gives the same continuity. Conversely the first formula k(x_i) recovers every letter, including ∞ exactly. When k_i is finite the forward relation is the normal accelerated edge, and when it is ∞ every odd successor is allowed by C006. The peer realization theorem puts each such infinite boundary path in the actual itinerary closure (all finite prefixes approximable). This proves a continuous bijection with continuous inverse, commuting with the shifts.

Consequences: the compact boundary map has infinite topological entropy, since for every M its closed subshift using {1,...,M} is the ordinary full M-shift. Its periodic points are dense: repeat any finite clock prefix. Neither consequence applies to the discrete set of actual positive integers or proves a nontrivial positive orbit. Specifically, a repeated finite word of length r with total K has unique odd 2-adic periodic point
`
x= C/(2^K−3^r), C=sum_{j=0}^{r−1} 3^(r−1−j)2^(k₀+...+k_{j−1}).
`
This follows by composing the inverses and solving their fixed-point equation; C>0 and odd. The corresponding orbit is a positive integer cycle iff x is a positive integer (then the prescribed valuation word holds and all forward iterates are positive integers). In particular the extra arithmetic condition is 2^K>3^r and 2^K−3^r divides C. Words containing ∞ make genuine boundary cycles but cannot correspond to finite positive cycles. There is no inference from boundary periodic density to an actual counterexample.

## Retaining a literal 3-adic coordinate
Embed n→(1/n,n∈Z₂,n∈Z₃) so at infinite height both 2-adic and 3-adic coordinates survive, independently by CRT. At a regular boundary with fixed finite k the ternary map is y₃=(3x₃+1)/2^k and its image is a unit. At the singular dyadic boundary x₂=−1/3, with ANY fixed x₃∈Z₃, the closed graph fiber consists precisely of:
- each positive finite odd 3-unit y, with its actual residues;
- every pair (y₂,y₃) with y₂ odd and y₃ a 3-adic unit, at infinite height.

Proof. Necessity follows from the output always being a 3-unit. For finite y use n=(2^k y−1)/3. To have n≡x₃ mod3^m require
`
2^k ≡ (3x₃+1)y^{-1} mod 3^(m+1).
`
The right side is a unit, and 2 generates the unit group modulo every power of 3 (e.g. its order at 9 is 6 and the lifting formula follows from v₃(2^{2·3^j}−1)=j+1). Therefore the exponents form exactly one progression modulo 2·3^m. There is always a k≥L with k≤L+2·3^m−1, the best possible worst-case overhead when y₃ varies across all units. With k→∞ the source is positive odd, n→∞ and n₂→−1/3. For the infinite output boundary choose y increasing by CRT with arbitrary target y₂,y₃ modulo increasing powers, and apply the same exponent progression at each precision. Thus an exact ternary register does not remove the one-step singularity; it gives the exact finite-precision overhead. On the minus rail replace 3x₃+1 by 3x₃−1, and f_∞ becomes +1/3.

The exponent tariff is sharp because units y mod3^(m+1) give all exponent residues. Requiring an exact fixed 3-adic equality in the **finite** integer source is not a finite-precision request: an ordinary integer is determined by its entire 3-adic expansion, so one cannot vary that source freely. The graph-closure statement only requires arbitrarily close finite approximants.

Archive connections: [signed min-plus inverse tariff](https://github.com/eliottcassidy2000/each-problem/commit/3cdc31fa1db606565d54be4e6d52b2105c9b1d13), [two-cost pressure](https://github.com/eliottcassidy2000/each-problem/commit/0ed02a69edd6dce27d9ec2ab6a90c5b0e3970820), [root fusion and joint precision](https://github.com/eliottcassidy2000/each-problem/commit/1e93a95c908a9034719ebb6113805bafd858b1c3). The peer [finite-window shadow compiler](https://github.com/eliottcassidy2000/each-problem/commit/62eabc56cc2f2f2ccb8403a23a77fb2cd5aa6138) is used as a theorem, not duplicated. The [sibling corridor lower bound](https://github.com/eliottcassidy2000/each-problem/commit/496ea97411059053244ff2f56c3f15f208cb779c) concerns actual histories and therefore addresses a different invariant than the infinite entropy of the compact boundary.

No resolution of Collatz; exact symbolic compactification, periodic arithmetic gate and sharp finite ternary read tariff.
