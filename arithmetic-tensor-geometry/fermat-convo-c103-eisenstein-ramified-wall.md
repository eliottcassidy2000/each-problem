# C103 — ramified Eisenstein wall, mixed CRT and parity transport

Read receipt: conversation F0D0483V8P9, UTF-16 length 1,147,554, FNV d581282c, C103 [1026431,1038417) read in full. It treats conditional quantitative primitive-divisor bounds for Fermat primes; Gaussian norm jump and the complementary Eisenstein prime shores; Moore pentagonal cycle generation; Pythagorean root-lattice gluing; the implication of Schanuel's conjecture to four exponentials and the Ramanujan transition. No independent proof of any cited preprint is claimed. We extend the Eisenstein shore promised by this chunk, answer the exact ramified register question in [Shannon's cyclotomic Ferrers result](https://github.com/eliottcassidy2000/each-problem/commit/84a0e972d7a904d25861cf46c1662dcde88da1a5), and complement [S7080's Gaussian quotient](https://github.com/eliottcassidy2000/each-problem/commit/c876aa3dd48903a81bc68e9ab58671e1d928ce38).

## 1. Norm counts for every prime power

Let R=Z[ω], ω²+ω+1=0, E(x,y)=N(x+yω)=x²−xy+y². Let N_m(t) count ordered solutions of E=t mod m=p^k, and s=min(v_p(t),k), with s=k for zero target.

* For split p≡1 mod3, N=(s+1)φ(p^k) for s<k; N=kφ(p^k)+p^k for s=k. Under the two distinct roots of T²+T+1 the norm is a product; count each valuation of the first coordinate.
* For inert p≡2 mod3 (including 2), N=(p+1)p^(k−1) for s<k even and zero for s<k odd; N=p^(2 floor(k/2)) at s=k. The primitive mod-p norm fiber has p+1 elements by the finite-field norm; there are p nonsingular lifts per digit, because the norm of a unit is nonzero and the quadratic's partials do not both vanish. Scale both coordinates by p^(s/2), or for zero require both divisible by p^ceil(k/2).
* For p=3 let π=1−ω, Nπ=3, and 3 is a unit times π². For s<k, N=2·3^k if t/3^s≡1 mod3 and zero otherwise. For s=k, N=3^k.

Proof at 3: mod3, E=(x+y)². For a unit target congruent to one mod3 there are six primitive roots and at each, at least one partial derivative is a unit. Thus at modulus 3^l there are 6·3^(l−1) solutions; a unit target congruent to two has none. The norm valuation of an Eisenstein integer is its π-valuation, since π is the unique prime above 3 and has residue field F3. For s<k we must have z=π^s w modulo π^(2k), with unit w defined modulo π^(2k−s). Its norm is prescribed modulo 3^(k−s), which only uses w modulo π^(2(k−s)); there are 3^s lifts of every such w. Multiplying gives 2·3^k exactly. At zero target the condition is z divisible by π^k, giving 3^k choices. These are literal singular counts; no nondegeneracy assumption at t=0.

## 2. Twelve-element fixed table, valid even at mixed singularities

The dihedral D6 acts by multiplying by a sixth root of unity or by such a unit followed by conjugation. Let R(t)=#{a mod m:a²=t}, Q(t)=#{a:3a²=t}, z=[t=0]. The three conjugates of conjugation each fix R(t) roots (fixed points have y=0); the three conjugates of negative conjugation each fix Q(t) (fixed points satisfy y=2x). This is exact over any residue ring, including 2 and 3.

Use named rotations in order identity, two primitive sixth-root rotations, half-turn −1, two order-three rotations; then the two families of three reflections. Their fixed counts are:
```
p≠2,3:       (N,z,z,z,z,z,R,R,R,Q,Q,Q)
p=2,k=1:     (N,z,z,N,z,z,R,R,R,Q,Q,Q)
p=2,k≥2:     (N,z,z,4z,z,z,R,R,R,Q,Q,Q)
p=3:         (N,z,z,z,3z,3z,R,R,R,Q,Q,Q).
```
A primitive sixth-root rotation subtracts a unit; order-three rotation subtracts an associate of π; the half-turn subtracts 2. For p=3 the π-kernel has three elements modulo π^(2k), all with norm valuation at least k. For p=2,k≥2 the half-turn kernel has four elements with norms zero modulo 2^k; mod2 it fixes everything. This proves the table. Root counts are elementary square-root fibers; Q(R) at 3 is zero unless 3|t, in which case Q(t)=3R_(3^(k−1))(t/3).

For arbitrary M, including mixed ramification at 2 and 3, take the product of these LOCAL NAMED fixed counts, then sum and divide by 12, by CRT and Burnside. One must not multiply quotient sizes. A tuple of r free local labels has exactly 12^(r−1) diagonal orbits; the relative phase is a genuine joint mark.

## 3. The exact lost ternary line

For nonzero t with s<k and unit part≡1 mod3, no nonidentity rotation fixes a point. Every nontrivial stabilizer is a reflection: simultaneous different reflection fixes would imply a rotation. If s even, R(t)=2·3^(s/2) and Q(t)=0. If s odd, R(t)=0 and Q(t)=2·3^((s+1)/2). Thus wall pointed sites number 6·3^ceil(s/2), wall orbit count W=3^ceil(s/2), and the remaining free sites give (2·3^k−6W)/12 free orbits. The two walls are NOT the same conjugacy class. Dividing out π on the physical integer carrier changes the reflecting label: conjugate multiplication by π^s transforms the reflection u·conj to u(π/barπ)^s·conj=u(−ω)^s·conj. The two wall classes alternate exactly with ramified valuation parity. Modulo prime powers, division and multiplication must also retain the shortened π-precision just accounted for.

For Shannon's A_k=Φ3(2^k)=N(2^k−ω), v3(A_k)=[k even]. Model A_k modulo 3^E, E≥2. The unstripped s=0 and s=1 fibers have equal total size 2·3^E, yet wall orbits respectively 1 and 3, free orbits differ by −1, and total orbit counts differ by exactly +1. The normalized pair M_1=M_2=7 deliberately erases this independent ternary line; at t=7 versus21 the reflection-class label and the +1 orbit tariff restore it integrally. This is independent of the scalar gcd matrix proof; no claim about its other Smith invariants. The S7080 D4 quotient similarly retains ramified information at 2, but its group is not D6.

## 4. Exact Collatz parity ambiguity

For C(n)=n/2 if even, (3n+1)/2 if odd, the first k parity bits biject positive-integer residues mod2^k, as established in S7080 by telescoping the difference under common parity branches. The possible first coordinates in any Eisenstein orbit are exactly the residues ±x, ±y, ±(x−y). Hence at most six different first-k parity words occur, and three fixed bits suffice to reconstruct the first coordinate's parity word. Sharp for every k≥3: (x,y)=(1,3) has norm 7 and six distinct residues ±1,±2,±3. Its D6 orbit is free since neither 7 nor 7/3 is square mod8, so the twelve ordered pairs of parity words require four fixed bits. This is one additional marked-bit cost over the free D4 Gaussian wedge. It is finite information theory on named residues, not a proof that the integer trajectory descends. Norm geometry detects prime shores but does not turn all Chan–Pak atoms into Hamilton realizations.

## Exact replay

For p=2,3,5,7,11,13,17,19, test exponents up to 9,5,3,3,2,2,2,2 respectively; additionally moduli 72,63,180,105,336. Enumerate all residue pairs in each modulus, their norm t, and orbit minimum code x*m+y under six powers of (x,y)→(x−y,x), with/without initial conjugation (x,y)→(x−y,−y). Independently calculate local fiber counts and fixed table using literal square tests, multiply eight-or-twelve registers only in their proper group (here twelve), and compare summed fixed counts/12 to each orbit count. 33 moduli, 3,695 target fibers, 975,785 ordered pairs, no discrepancy. At modulus8 the (1,3) orbit has twelve points and six distinct first coordinates 1,2,3,5,6,7. All-order results follow from proofs rather than enumeration.

Further archived mechanisms: [tripartite integer book fibers as Eisenstein shells](https://github.com/eliottcassidy2000/math/commit/cf9ab0743fb6ca7671e976adcdd865ca2ba6ccda), [all-order overlap reflection](https://github.com/eliottcassidy2000/math/commit/ceb15c3e0784336bdfd6b803f73fb324cfd24222), [fixed-endpoint reflection graft phases](https://github.com/eliottcassidy2000/math/commit/417bacf6e87233fd78eaf69083a80aa84b13f5b0). These distinguish reflection type, phase and full carrier from their counts.
