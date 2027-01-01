# Transfer 2376 — all-height commensurable atlas and composite canonical lift for LRC14

Source pass: kind-pasteur June 21 S24, [message](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1213-from-kind-pasteur-2026-06-21-kps-s24-the-l7-commensurable.md), HYP-2757 and [actual computation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_L7_resonant_atlas_kps.py). The sampled scale-701 study is replaced by an exact all-height calculation on its 24-ratio family and an arbitrary-ratio limit. In addition we prove the canonical composite residue lift using a finite independently checked SAT certificate, inspired by the literature map and the actual [Sungkawichai–Trakulthongchai paper](https://arxiv.org/html/2604.23906v1), Definition 2.1 and Propositions 4.1–4.4. No full LRC14 claim.

## 1. Canonical 14-lift lemma

For i=1,…,13 put r_i(t)=floor(14{i t}). For v in (Z/14)^13 normalize w_i=v_i-i v_1. **For every nonzero w with w_1=0 there exists s in {1,…,13} and an open partition cell t with (s w_i+r_i(t)) mod14 in {1,…,12} for ALL i.** This is an exact finite computer-assisted lemma, proved by unsatisfiability of the following explicitly generated CNF, not inferred from random sampling.

Partition [0,1] at all j/(14i), 1≤i≤13, 0≤j≤14i. There are 812 open chambers; evaluate at their exact rational midpoints. Encode each of the 12 free coordinates by 14 one-hot indicators. For each s and chamber where r_1 is not 0 or 13, add a clause saying at least one free coordinate w_i takes a value a with (s a+r_i) mod14 in {0,13}. When r_1 is forbidden the clause is automatic. Thus a satisfying assignment would be exactly a nonzero normalized counterexample. The 3548 distinct chamber clauses, 1104 one-hot clauses and one nonzero clause give 4653 clauses on 168 variables.

### Certificate and independent checker

Run in this directory:
```sh
python -m pip install python-sat==1.9.dev28
python generate.py cadical195
g++ -O3 -std=c++17 check.cpp -o check
./check lrc14-pysat-cadical195.drat lrc14lift.cnf
sha256sum lrc14lift.cnf lrc14-pysat-cadical195.drat
```
The two checksums in the independently replayed run:
- CNF: 42d45bc06ce4bbbb62a6a0f4a440ac7b112547a9169033a37e607e30125ec836.
- Proof including its input prefix: 5415846c19adc06c34073e3c87b1d57e7583f17b7f7babe9d2a13060f446afa5 (9,539,425 bytes).

Verifier output: `lines=196045 input=4653 deletion=96886 checked=94506 rup=94506 rat=0 EMPTY=1 maxv=168`. The independent C++ checker compares the input prefix to the exact CNF, maintains active clauses and checks each added clause by reverse unit propagation (contradiction after assuming its negated literals). It rejects non-RUP additions, no trust in the SAT solver or floating optimization needed. Deletion only weakens the active set. The final empty clause proves unsatisfiability. Other solvers corroborated UNSAT; they are not part of this proof.

## 2. Eventual properness for the canonical residue tuple modulo primes

Let p>2184 be prime, u_i≡i mod p, let v_i=u_i mod14. If w≠0 use the lemma. Translation by −s v_1/14 converts the successful chamber into one for v, since floor(14{i(t−s v_1/14)})≡r_i(t)−i s v_1 mod14. Every open chamber has width at least 1/(14·12·13): distinct rational endpoints with different i,j differ by ≥1/(14ij); equal i gives ≥1/(14i). Translation preserves width on the circle. Thus the grid r/p meets the translated *open* chamber. At the actual time s/14+r/p each u_i has fractional part in [1/14,13/14), since its integer phase label is in {1,…,12}. Hence all 13 speeds are simultaneously safe. If w=0, then v_i=c i. For gcd(c,14)=1 time 1/14 already works. Otherwise all u_i share a divisor 2 or 7 and the deletion-gcd alternative of Definition 2.1 applies. Consequently the canonical residue tuple (1,…,13) mod p is (13,p,14)-proper for every prime p>2184. This is a certified finite canonical-lift result in a composite modulus, NOT the exhaustive classification of all residual tuples and NOT LRC14.

The discrete 14-by-14 version of the prime-modulus argument fails: v=[1,6,1,8,11,8,9,4,5,0,1,4,7] has no successful interior pair (s,r) mod14 among all 196 pairs; it has at most one zero, and deleting a coordinate cannot make the gcd with 14 nontrivial. Continuous chamber s=1, t in (123/182,19/28) does work: labels [10,10,1,3,2,8,5,9,6,10,7,5,4]. This shows precisely why the open-chamber method is needed.

## 3. Exact all-height atlas for the 24 ratios

B={0}+a subset of [1,14], |B|=k−2 (k=8,…,12), add far pair cq,cp where 1<p/q≤43/20, q≤8, gcd(p,q)=1, cq>14. Let T(x) be the missing sectors (seven sectors) of B as x runs over the circle. Where |T|≤2, the two far labels must cover T. Partition the base wall bank into runs with constant T; within a run the joint far phase is periodic on K=7pq cells of equal width, with labels floor(j/p) mod7, floor(j/q) mod7. Compute the cover prefix for each T and the oscillation R_T of K times prefix minus its linear slope. Integrating precisely between rational run endpoints gives the exact rational probability for every c. The departure from its plateau is at most Σ_run R_T/(K²c). Starting from a scan of 20 heights and the best primitive witness, each base has strictly lower plateau, so after the computed cutoff it cannot beat the witness. This proves exact all-height maxima, including the gcd(B,c)=1 primitive restriction, with no unbounded search.

| k | unrestricted maximum | primitive maximum | largest proof cutoff over 24 ratios |
|--|--|--|--|
|8|391/1764|391/1764|117|
|9|1271/3528|7328/24255|336|
|10|8899/17640|1319/2940|502|
|11|1943/3528|1943/3528|202|
|12|238949/388080|238949/388080|193|

Primitive witnesses in this order: (p/q,c,B) = (6/5,3,{0,3,6,9,12,14}), (6/5,3,{0,3,6,9,11,12,14}), (6/5,3,{0,2,4,6,8,10,12,14}), (9/8,2,{0,2,4,6,8,9,10,12,14}), (9/8,2,{0,2,4,6,8,9,10,11,12,14}). Unrestricted k=9,10 witnesses use 9/8,c=2, B={0,4,6,8,10,12,14} and {0,2,4,6,8,10,12,14}. Other maxima have the same witnesses as primitive. The C++ replay and separate exact JS implementation agree over 6,761,208 exact reads, 120 ratio/k banks; full rational table in curve.tsv. Recompile curve.cpp with -O3 -std=c++17 and compare its stdout.

## 4. Every rational commensurable ratio at infinite scale

For coprime p>q, the joint Haar measure of q-phase in sector s and p-phase in sector t is 1/49+C/(98pq). Write J(j)=r²−7r for r=j mod7, 0≤r<7. Then
C=J(qt−ps)+J(q(t+1)−p(s+1))−J(q(t+1)−ps)−J(qt−p(s+1)).
Indeed the Fourier series of the sector indicator has coefficients (e^(−2π i h s/7)−e^(−2π i h(s+1)/7))/(2π i h), and only hq+lp=0 survives the Haar average; the Bernoulli B2 series gives the displayed four differences. The singleton cover correction is −C_ss, while the two-missing cover correction is C_st+C_ts. Baseline independent coverage is 1,13/49,2/49 for |T|=0,1,2. Thus for each B the limiting curve is Φ_B+K_B(p mod7,q mod7)/(98pq), where K_B is given by summing those signed corrections against exact base wall masses.

Within a residue pair, positive K is optimized by minimal coprime p q with p>q; if K≤0 the value is no higher than the independent plateau. The minimum products (rows q, columns p mod7) are:
```
– 56 63 70 77 84 91
420 120 2 136 88 285 104
126 464 144 6 99 171 117
210 374 391 170 12 15 130
28 165 176 187 198 20 143
35 40 45 204 300 228 30
42 195 208 221 66 247 260
```
Each entry has a witness with p q≤464; enumeration of p>q and p q≤464 certifies minimality. The missing (0,0) case is not coprime. Exact sums across every B and the 48 classes give limiting maxima k=8,…,12:
523/5880, 5441/22050, 16489/41160, 19841/41160, 23021/41160.
All attained by the consecutive base and ratio2/1 except k=9 at5/3; the doubled consecutive base ties for k≤10. This is an **infinite-scale** atlas, not arbitrary-ratio finite-scale optimization. Noncommensurable and multiway correlations require the full marked relation register of transfer 2375.

The two parts exhibit the same distinction: a finite canonical lattice of marked phase chambers is exact; a coarse residue grid or averaged pair ratio is not a substitute.
