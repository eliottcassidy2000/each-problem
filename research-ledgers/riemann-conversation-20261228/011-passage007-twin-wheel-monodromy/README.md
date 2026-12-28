# Passage 7: twin-sandwich wheel monodromy and its exact mixing law

Coverage: conversation passage 7, lines 1644–2229, bytes [65111,81034), SHA256 053904b41cbe6e342a8e7bfd151d79e47b643961d66aee9386bbcfb902227be4. Read in full. Mathematical note only. The motivating ideas are the compressed reciprocal root-of-unity circle, marked sheets, cube/double tetrahedron for the eight units mod 24, twin-prime residue transitions, and quaternionic order 24. We isolate a literal arithmetic return law rather than infer actual twin primes from a wheel.

## Wheel ratio and the sharp 24 boundary

For positive even gap d and modulus N≥2 put
A(N,d)={x mod N: gcd(x,N)=gcd(x+d,N)=1}, r(x)=(x+d)/x mod N.
Think of r as the multiplicative displacement between the two marked endpoints, not as their additive midpoint. Its order is an exact rotation-return length on the unit wheel. A(N,d) is always nonempty for even d. These are admissible residues, not actual simultaneous primes.

Write d=2^b D, D odd, b≥1. Every admissible displacement is an involution or the identity **if and only if**
N divides M(d)=2^max(3,b+1) · D · (3 if 3 does not divide D, else 1).

Thus M(2)=24, M(4)=24, M(8)=48. The cube at 24 is not just a convenient wheel: it is the largest modulus on which every gap-two unit displacement is an involution. The gap-eight sandwich has a genuinely larger maximal return-two wheel. This does not require or imply infinitely many prime pairs.

Proof by CRT. At p^a, put b_p=min(a,v_p(d)).
If b_p=a the ratio is 1. If p is odd and b_p=0, r ranges over units with r not congruent to 1 mod p; in particular a primitive root occurs, so all ratios are involutions precisely when p^a=3. If p is odd and 0<b_p<a, every ratio has exact valuation v_p(r−1)=b_p, and its order is p^(a−b_p)>2 by LTE. For p=2 and b_p=1<a, ratios are precisely the units congruent to 3 mod 4; all square to 1 iff a≤3 (3 itself has order >2 mod 16). For 2≤b_p<a, LTE gives order 2^(a−b_p), at most two iff a≤b_p+1. These local tests yield the displayed formula. CRT makes every local witness realizable simultaneously, hence necessity as well as sufficiency.

The same reasoning gives the entire one-step order histogram. On an odd factor with b_p=0, possible orders e p^j have e>1 dividing p−1, 0≤j≤a−1; exactly φ(e)φ(p^j) distinct ratio values of each such order, each with one starting residue. For 0<b_p<a and p odd, all ratios have the single order p^(a−b_p), with φ(p^(a−b_p)) distinct ratio values, each with p^b_p starting residues. At 2, b=1<a, there are 2^(a−2) distinct ratios: r=-5^j for 0≤j<2^(a−2), with order 2^max(1,a−2−v2(j)), using v2(0)=∞. Each has two starts. At 2≤b<a all ratios have order 2^(a−b), each with 2^b starts. Trivial local factors have ratio 1 for all units. Multiply the local histogram weights and take least common multiples of the orders. Examples for d=2, listing (order, count of starting residues):

24: (2,4)
48: (2,4),(4,4)
120: (2,4),(4,8)
168: (2,4),(6,16)
240: (2,4),(4,20).

## Exact all-step law, through arbitrary prime powers

Select x uniformly from A(N,d), independently at each step, and multiply the resulting ratios. This deliberately retains the named arithmetic displacement but does not assert that actual consecutive prime pairs are independent. The resulting random walk admits an exact two-sector compression locally, and a joint obstruction globally.

For a factor q=p^a and b=min(a,v_p(d)), ratio 1 is deterministic if b=a. Otherwise let H,K be:
- b=0 (odd p): H=U(q), K={r≡1 mod p};
- 0<b<a: H={r≡1 mod p^b}, K={r≡1 mod p^(b+1)}.
Then the image of r(x) is exactly H\K, and its distribution is uniform there. Indeed r−1=d/x. When b=0, x=d/(r−1) is the unique admissible solution. For b>0, divide by p^b; solutions x are uniquely specified modulo p^(a−b), hence p^b equally weighted unit lifts modulo q, all admissible. At 2 with b=1 this is exactly the single 3-mod-4 coset. When b=a no division is needed.

Let s=|H/K|. For b=0, s=p−1; for 0<b<a, s=p. Except at the deterministic factors, s≥2. At every time t≥1 the distribution on H is uniform within each K-coset, with explicit probabilities for each named ratio r:

P_t(r) = [1+(s−1)(−1/(s−1))^t]/|H| if r∈K,
P_t(r) = [1−(−1/(s−1))^t]/|H| if r∈H\K,
and zero outside H.

Proof: on H/K the step is uniform on all nonidentity elements. Its convolution operator is (sΠ−I)/(s−1), where Π averages over the quotient. The constant eigenvalue is 1, the entire nonconstant sector eigenvalue −1/(s−1). Iterating and lifting uniformly over K yields the formula. CRT yields the full joint law by multiplication of these local probabilities. No uncontrolled character estimate is needed.

At s=2 the quotient is a deterministic flip, not mixing. At s≥3 every quotient site occurs at t=2 and all later times, and the exact local total variation distance to uniform on H is ((s−1)/s)(s−1)^(−t). For s=2 this distance stays 1/2; within the correct parity coset the law is exactly uniform at every positive time. These statements distinguish the rotating sheet from the geometric compression.

The set of attainable products of at least two steps has every nondeterministic s≥3 coordinate free in H. All s=2 coordinates must have the same parity (t mod 2). The subgroup generated by the ratio support therefore has index 2^(max(0,k−1)) in the product of the local H, where k counts the active s=2 factors. Indeed each parity class is completely attained already at lengths two and three. If k≥1, the two cosets of the common-parity kernel inside the generated subgroup alternate under the walk. If k=0 there is no persistent quotient. This is a joint CRT obstruction invisible to separate local periodicities.

### The literal two tetrahedra at 24
For d=2, the four admissible starts are 5,11,17,23 and the induced ratios 11,23,11,23. Both are involutions but they give **only four of the eight unit vertices** over all products: odd steps have uniform support {11,23}; positive even steps support {1,13}, also uniform. The mod-4 and mod-3 sign changes are locked together. The cube's tetrahedral labels depend on the chosen frame, but this index-two subgroup is intrinsic to the arithmetic gap. A marked winding that follows only such admissible ratio steps cannot access the other four vertices, even over arbitrarily many steps. This is about a synthetic ratio walk, not an actual path of additive prime increments, and not a classification of binary tetrahedral group lifts.

## Exact replay

462,950 checks: for every 2≤N≤150 and d in {2,4,6,8,10,12,14,18,24,30}, form the literal ratio counts, convolve four times, and compare every residue against the CRT formula using rational arithmetic. Separately test the involution modulus classification for every 2≤N≤1000 at all ten gaps. All comparisons passed. Order histogram examples were obtained directly from the modular ratios.

## Cross-source connections and next tests
- [Prime-cycle perspective monodromy](https://github.com/eliottcassidy2000/abstract-structures/commit/5057e587089e64f7fc86191955d039727e97ac5f) weights fixed cycle data differently from module contraction; here the H/K parity mark cannot be erased.
- [24-cell 7! labeling / cubic parity tournament](https://github.com/eliottcassidy2000/numerology/commit/feb8cb5102bd047362457e305ae7ee0988b11270) separates a numerical coincidence from a literal carrier. The largest wheel is 24 at gap two, but only a four-site subgroup of the eight-unit cube is reachable.
- [Prime-power succession clocks](https://github.com/eliottcassidy2000/translations/commit/b89ff290fe2de8d1bbcd5a79d82bb79d710104de) separate factorial spectator arithmetic from fixed scalar periods. Here direct quotient convolution gives exact periods and damping, without appealing to a succession statistic.
- The peer's [centered Collatz mirror packets](https://github.com/eliottcassidy2000/each-problem/commit/c5d9d30b6bb76682586ce79a1d614787842cd317) isolate common dyadic-order packets for a single affine multiplier. This result uses a full support of admissible additive-gap multipliers instead and computes the actual joint parity obstruction.

### Selectable sandwich gaps: exact 24-wheel repair
At N=24 gap four has displacement 5 only (mod 8 it is 5, mod 3 it is −1), and gap eight has displacement 17 only (mod 8 it is 1, mod 3 it is −1). Thus gaps {2,4} generate all eight units: 5 is outside the four-element gap-two subgroup. At length one the reachable set is {5,11,23}; at length two it is {1,7,13,19}; at length three it is {5,11,17,23}. All eight are reachable in at most three chosen steps and 17 requires three. With {2,4,8} the odd support is already all four at length one, and length two gives the four even sites; maximum required length is two. However every gap in {2,4,8} flips mod 3, so no fixed step count, even with choice, reaches all eight. This is a distinction between variable-length reachability and fixed-time transport. Direct multiplication verifies these sets. Retain the starting residue if attempting to turn this into physical prime adjacency; independent ratio sampling cannot by itself prove twin-prime existence, Legendre's conjecture or RH.
