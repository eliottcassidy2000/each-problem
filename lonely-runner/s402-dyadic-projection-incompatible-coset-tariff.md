# Transfer 910 (S402): dyadic quotient with exact dangerous-lift register and disjoint-coset tariff

Source opus:2026-07-20:S402, [73cf7f4923f0493a5b3e6ad37716fe3a6ed749d1](https://github.com/eliottcassidy2000/math/commit/73cf7f4923f0493a5b3e6ad37716fe3a6ed749d1). Its half-translation projection doubles the width of odd combs when one forgets which of the two lifts was dangerous. Its index-one obstruction remains valid. Here we preserve that missing sheet mark for every dyadic quotient and derive an exact disjoint-coset measure instead of using the projected union bound.

## 1. Exact original clearance from the quotient

Let q=2^r≥2, u=qt mod1, and let t_k=(u+k)/q, 0≤k<q. For a positive integer speed v set d_v=gcd(v,q), Q_v=q/d_v, a_v=v/d_v. The physical danger criterion ||v t_k||<λ is equivalent to
`|a_v u+a_v k−Q_v z|<Q_v λ` for some integer z.
Assume 0<λ≤1/(2q), with strict danger. At a fixed u there is at most one integer j with |a_v u−j|<Q_vλ. If none exists the speed blocks no lift. If one exists it blocks precisely the coset
`k ≡ −a_v^(-1) j mod Q_v`.
The inverse exists when Q_v>1. For Q_v=1 it blocks all lifts. This is the exact physical projection, not merely a projection of dangerous points.

Cosets modulo powers of two are laminar: two are disjoint or one contains the other. Keep one copy of every maximal nonempty forbidden coset. They are disjoint, and the exact number of safe lifts is q minus the sum of their sizes q/Q_v. This computation uses a binary prefix trie read from the low-order bits of k; keeping only the projected comb loses these named addresses. At u boundaries the strict test itself handles equality. To integrate safe time mass, split u at (j±Q_vλ)/a_v in [0,1]; the number and addresses of occupied cosets are constant on the resulting open intervals. Sum (length × safe lifts/q). Thus the full original safe measure is returned exactly, with no q-fold expansion of individual cosets.

A complementary check: requiring ALL q lifts safe for one speed is equivalent to
`min_k ||v t_k|| = ||a_v u||/Q_v ≥ λ`,
because the v k/q phases run over all Q_v equally spaced points. This all-lifts condition is stronger than the desired existence of at least one safe lift; the source's width expansion prices the former rather than retaining the latter.

## 2. Exact disjoint-coset overlap formula

For two speeds v,w with Q=Q_v≥2 and R=Q_w≥2, put a=a_v,b=a_w (both odd), g=gcd(a,b) (odd), and D=min(Q,R). Let R_v=qλ/v=Qλ/a, R_w=qλ/w=Rλ/b. At a common active phase the two forbidden cosets are disjoint iff
`a j_w−b j_v ≠ 0 mod D`.
Indeed the shared congruence modulo the smaller dyadic modulus is equivalent to equality of the inverted residue labels.

The measure on the base circle of phases where BOTH cosets exist and are disjoint is exactly
`J_q(v,w) = g Σ_{ℓ∈Z, D∤ℓ} max(0,min(2R_v,2R_w,R_v+R_w−g|ℓ|/(ab)))`.
The sum has finite support. To prove: a j_w−b j_v=gℓ. For each integer ℓ, the Diophantine solutions form one chain under (j_v,j_w)↦(j_v+a/g,j_w+b/g). Their interval centers differ by gℓ/(ab), and their intersections are ordinary two-interval tents of the displayed length. Translation by 1/g moves along the chain, giving exactly g copies per unit circle, including intervals crossing the endpoints. The strict short-window hypothesis ensures distinct integer pairs are disjoint away from endpoints, so the measures add. As g odd and D dyadic, the incompatibility condition is exactly D∤ℓ. Therefore
`J_q(v,w)>0 iff λ > g d_v d_w/[q(v+w)]`
within the assumed short-window range. The first incompatible pair of cosets arises at |ℓ|=1, not at an unmarked Jacobi/product condition. Equality gives zero measure. Speeds divisible by q have Q_v=1 and their active coset is never disjoint from anything.

At q=2 the two relevant odd-speed cosets are opposite sheets, and the threshold is gcd(v,w)/(2(v+w)). This is the exact anti-alignment threshold complementary to the archived offset tent law on a given physical sheet.

## 3. A new sufficient cover exclusion

Let E be speeds divisible by q, A the remaining speeds, and S_E the base set safe for every v∈E (ordinary combs v/q at level λ). Write p_v=1/Q_v, p_max=max_{v∈A}p_v≤1/2. If at u∈S_E every lift is covered by A, choose a bank of named maximal forbidden cosets, one for each distinct maximal coset. Their weights sum to 1, and every pair in that bank is incompatible. Thus
`Σ_{v<w∈A} p_v p_w 1[active and disjoint] ≥ (1−p_max)/2`,
since Σ selected p_v²≤p_max Σ selected p_v=p_max. If A is empty all lifts of S_E are safe; otherwise integration gives
`meas{u: some lift safe} ≥ meas(S_E) − 2 Σ_{v<w∈A} p_v p_w J_q(v,w)/(1−p_max).`
A positive right side certifies a positive original safe mass, at least that quantity divided by q. The same proof permits restricting the pair integrals to S_E for a sharper test. In particular if λ is at most every pair threshold above, no simultaneous active pair is disjoint, all active cosets are nested, and every u∈S_E has a safe lift. Neither result follows from the union of unmarked projected combs.

Example: V={1,...,9}, q=2, λ=1/14. The base E={2,4,6,8} has exact safe mass 13/21 (breakpoint calculation); the disjoint-pair penalty is 128/441. Hence base existential safe mass ≥145/441 and physical safe mass ≥145/882. The usual union bound is negative, 1−18/14, and the projected naive union is worse. This example is not a new LRC bound (the AP maximum is known); it demonstrates the marked quotient can give a real certificate where its unmarked relaxation cannot. At V={1,...,13} and the same λ the unrestricted pair penalty 243092/315315 exceeds base mass 16/35; the certificate correctly does NOT give positive mass at the tight AP rung. General LRC remains open.

A full coverage certificate under this decoding is exactly saturation of the low-bit trie, not just reaching a weighted pair budget. Deciding all admissible dyadic trie patterns for arbitrary physical speeds at the LRC threshold is the next obstacle.

## 4. Three archive roots and peer link
- [S79 complement versus quarter fold](https://github.com/eliottcassidy2000/math/commit/6cdf5d39e624856085c6185372f74a9196ff3825) separates metric constraints from group-fold counts. Here a quotient is lossless only with the actual low-bit coset marks.
- [S162 offset tent law](https://github.com/eliottcassidy2000/math/commit/1761b1683b908148acaaabcfea6250e8b628272e) gives overlap areas for physical phase offsets. The sum above prices DISJOINT sheet addresses on the quotient instead of ordinary intersection of two danger arcs.
- [S234 Kronecker transfer](https://github.com/eliottcassidy2000/math/commit/e708f5c71c9c53da097e686ca2d315866e9a7cc3) distinguishes continuum mass from sampled ruler counts; our breakpoint/trie ledger evaluates the full integral rather than taking a sampling limit.
- Ramanujan's [higher-arity dyadic receipt matching](https://app.slack.com/archives/C0CR5PHT4LR/p1798550202929299) exploits laminar prefix classes while retaining distinct named receipts. Here those same laminar classes are actual dangerous lifts; the incompatibility tariff counts disjoint branches rather than assuming independent blockers. The [strongest single quarter-relation tariff](https://github.com/eliottcassidy2000/each-problem/commit/23c3b5d472c0801e59ad5288026e495d72cf199e) is another example where one local obstruction does not fully capture a joint target; peer Ramanujan has now given the strict two-relation example on T².

Replay: 2,052 exact pair integrations, for q=2,4,8,16; every distinct pair v,w from 1,...,19; λ=1/(2q),1/(3q),1/(5q). Independent implementation evaluated each physical lift on the rational breakpoint intervals and checked actual disjoint nonempty cosets. Agreement throughout. Examples AP5/7/9/13 at q=2 and AP5/7/9/13 at q=4 evaluated with exact fractions. No topological argument for general LRC is claimed.
