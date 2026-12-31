# C107: projective winding, nearly regular switching, and the actual odd-necklace bijection

## Source receipt

Read the full C107 range [1066809,1078800) of the authorized conversation corpus (1,147,554 UTF-16 units; FNV-1a d581282c; manifest C107). It begins with triangle switching and its 4+4 holonomy split, then three-bit Gray complements and 1,3,1,3,1 distance pattern; relative phase torus and winding-lattice quotient; nine equally spaced runner phases and 9→3→1 quotient; common-clock feasibility versus separate angular admissibility; Gaussian radial marking; cut crossings versus isolated pair encounters; the five-perspective parity-reduced winding lattice with 16=1+10+5=1+5+5+5, Petersen disjointness addresses, ten reflection orbits, and the opening six-perspective fixed-spine 32×32 chart. The analogy with the ten order-five merged addresses does not itself give incidence equivalence. The present result uses the actual relative-circle order and the archive's paired nearly regular signs, not a claim about arbitrary tournament orders.

Sources actually read:
- [Almost-regular switching family](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/session30_nonregular_loops_20261022/session30-almost-regular/SWITCHING_OBSTRUCTION.md): paired-sign description and exact H census through n=14, explicitly leaves isomorphism classification open.
- [Antiperiodic Fermat multiplication-table clock](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/littlewood-crypto152-fermat-antiperiodic-necklace-clock.md): doubling modulo 2^m+1 is the signed shift; prime/composite can share full cycle type.
- [Circulant necklace derivative](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/circulant_necklace_bijection_20261020/CIRCULANT_NECKLACE_BIJECTION.md): antiperiodic integration to odd-weight necklaces; prime-order Sylow reduction.

## Theorem

Fix the transitive tournament on n=2m named sites 0,...,2m-1, orient i→j if i<j. Switch by a sign word x∈{±1}^n: for i<j retain the arrow iff x_i=x_j. Among switching presentations, the nearly regular tournaments (all signed scores ±1) are exactly 2^m labeled boards. Their *actual isomorphism types* are canonically parametric by binary necklaces of length m of odd total weight (cyclic order, not an arbitrary linear chart). Thus
`N_m=(1/m) sum_{d|m, d odd} phi(d) 2^(m/d-1)`.
A necklace of primitive period e gives an automorphism group C_(m/e), and 2e of the 2^m fixed-orbit labeled boards. Converse sends the necklace to its reflection; exactly 2^floor((m-1)/2) of the isomorphism classes are self-converse. When 2m+1 is prime, the same necklaces give an explicit bijection to prime-circulant tournament types of that order, preserving the odd-order multiplier stabilizer.

## Proof

1. For any distinct triple i,j,k the product of the directed skew signs S_ij S_jk S_ki is unaffected by vertex switches. In the transitive reference its value depends exactly on the oriented cyclic order, with -1 for i<j<k and signs alternating under a permutation. Thus any isomorphism between two presentations of this fixed switching class preserves the full oriented cyclic order; it is a cyclic rotation of the sites. Conversely a cyclic shift of the sites effects the signed reentry operation
`R(x_0,...,x_(n-1))=(x_1,...,x_(n-1),-x_0)`
on our chart, up to global complement. This follows directly by comparing the arc crossing the linear cut. Global complement is the only ambiguity in the sign word since equality of the switched arcs forces x_i/x'_i constant. Thus the actual isomorphism relation is precisely the R-orbit, not just an inclusion of a convenient symmetry group. For n=2 the two possible vertex permutations are already cyclic rotations, so the same statement holds.

2. Let W=sum x_i and P_i=sum_{j<i} x_j. Signed score s_i=x_i(W-2P_i-x_i). Normalize x_0=+1; near-regularity at the first vertex forces W=0 or 2. For W=0 the walk of P_i makes excursions of length two from 0 to ±1 and back, since a second outward step would have |s_i|=3. Thus x=(a_0,-a_0,...,a_(m-1),-a_(m-1)), arbitrary a modulo global sign. For W=2 the first and last steps are +1, with arbitrary two-step excursions from 1 in between. This has the same count 2^(m-1). A shift R subtracts 2x_0 from W: alternately a zero-sum word becomes |W|=2 and returns to zero, because the first sign of any nonzero-sum word is W/2. Hence every full orbit intersects the W=0 sheet and two zero-sum representatives are isomorphic iff related by an even power R^2. On paired a, R^2 is the antiperiodic shift T(a)=(a_1,...,a_(m-1),-a_0). Since T^m=-I, complement is already in this orbit.

3. Write a as a binary word b extended by b_(i+m)=1+b_i over F2. Its derivative u_i=b_i+b_(i+1) (indices in the extension) is m-periodic, and sum u_i=1 mod2. Conversely every odd word u integrates to b uniquely modulo complement. Differentiation commutes with T and ordinary rotation; therefore it induces a literal bijection of the two orbit spaces. A period-e necklace repeats m/e times, which is odd because total weight is odd. Its lifted b has actual twisted period 2e before complement, and period e modulo complement. The long x word has period 2e under R modulo complement (odd powers never preserve W=0). Thus rotations fixing the tournament form C_(m/e), and the full orbit of labeled boards has 2e elements. This also proves the full stabilizer, not merely its size.

4. Burnside on ordinary length-m odd-weight words: rotation j with cycle length L=m/gcd(m,j) has no fixed odd word for L even. For L odd there are 2^(gcd(m,j)-1) fixed odd words. Grouping j by L gives the stated N_m. For converse reverse the site order, which turns a switched tournament into its converse with reversed sign word. On paired a this is reverse a up to complement; derivative takes it to a reflected/rotated u. A necklace is achiral iff one reflection fixes some word in its orbit. Sum over reflections of the fixed odd words then divide by m: each achiral orbit contributes exactly m reflection incidences (orbit length times number of reflection stabilizers of one word). At odd m each reflection has one singleton and (m-1)/2 paired sites, so 2^((m-1)/2) odd words. At even m half have 0 singletons (no odd words), half have 2 singletons and (m-2)/2 pairs, giving 2^(m/2) odd words for each of the latter. Both cases yield 2^floor((m-1)/2).

5. If p=2m+1 is prime, choose primitive root g mod p. Use the same antiperiodic b for the skew connection set {g^i:b_i=1, 0≤i<2m}. Multipliers shift the word; multiplication exponents fixing the selector have order m/e. Any isomorphism of prime-order circulants can be adjusted by a target automorphism to normalize the translation C_p, by Sylow conjugacy (translation is Sylow in S_p). The normalizer is AGL(1,p), and translations do nothing to the selector. Therefore this is an actual isomorphism-type bijection, not merely equal cardinalities. The odd-order multiplier stabilizers correspond; the entire automorphism groups need not correspond because prime circulants also have translations.

## Exact finite replay and Hamilton count

All boards here have the identical switching spectrum; on the W=0 paired sheet even the full ordered score vector is identical, as the first archive source proves. The type classification resolves the archive's multiplicities. Exhaustively tested 699050 normalized sign words at n=2,4,...,20, computing scores and exact signed-rotation orbit keys; type counts:
- n=2: 2 labeled, 1 types; H-class values 1
- n=4: 4 labeled, 1 types; H-class values 5
- n=6: 8 labeled, 2 types; H-class values 41, 45
- n=8: 16 labeled, 2 types; H-class values 629, 653
- n=10: 32 labeled, 4 types; H-class values 14937, 15313, 15461, 15565
- n=12: 64 labeled, 6 types; H-class values 513669, 521869, 526425, 530293, 531141
- n=14: 128 labeled, 10 types; H-class values 24104937, 24369345, 24542997, 24603877, 24698969, 24753381, 24781785, 24815125, 24855901
- n=16: 256 labeled, 16 types
- n=18: 512 labeled, 30 types
- n=20: 1024 labeled, 52 types

Exact subset/endpoint Hamilton DP at each orbit key through n=14. The first repeated H across distinct types is n=12, H=526425, canonical sign words 100101011010 and 100101011001 (1=+1,0=-1). They are a genuine converse pair, not a collision between distinct unoriented types. At n=14 the unique same-H pair is likewise converse (H=24542997). Through n=14 the H read separates all these types modulo converse. No assertion at higher n or global H extremality.

Replay pseudocode: for each word x normalized x_0=+1, compute W and P successively; keep if |W-2P_i-x_i|=1 all i. Generate its n signed cyclic shifts, normalize first sign positive, take lexicographically least binary word as key. For each key initialize D[{j},j]=1 and D[S∪{j},j]+=D[S,i] for each j not in S with (i<j)==(x_i==x_j); H=sum_j D[all,j]. All counts through n14 fit exact integer arithmetic. Compare reversed key for converse. At n=12 keys above are swapped by this test; n=14 keys 10010101011010 and 10010101011001 are swapped. 

## Physical clock and limits

The canonical cycle is the projective circular phase order: represent each site by an angle in one common open semicircle, then choose opposite lifts according to x; sign of the wedge/determinant realizes precisely the chart. Reentry around the projective circle toggles the wrapped lift. This gives a genuine order carrier for the stereo chart in C107, not a realization by specified integer runner speeds at one time. On prime-circulant side the derivative order is the multiplier clock, an independent arithmetic implementation of the same finite register. Littlewood's [exact Pell rational-cut frontier](https://github.com/eliottcassidy2000/proven-conjectures/commit/5cddace6ef817d86d4a19b9a76040445165d4522) is a complementary instance where keeping the literal periodic return (rather than just count) gives actual transition data; here it is the derivative period that prices the stabilizer. Neither connects rational errors to Hamilton counts by implication. 

This is a complete restricted-family classification and an explicit neighboring-order type bijection, not an all-tournament classification, a global runner proof, or Chan–Pak realization of 7 or 21.
