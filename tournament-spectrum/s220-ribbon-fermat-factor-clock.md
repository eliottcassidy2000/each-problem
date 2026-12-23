# S220 extension: exact local prime-power clocks of the 265/2 ribbon

Source [S220 ribbon family](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session220_binary_envelopes_and_selectors_20261107/README.md). Two literal span-two blocks repeated k≥1 give the exact Hamilton count
```
H_k=(63·265^k+200·2^k)/263.
```
This turns the two real eigenmodes into an arithmetic clock, and yields an unexpected reversal of S219's Fermat-factor escape: the ribbon can hit 641 but NEVER 6700417.

For an odd prime p∤2·3·5·7·53·263, put c=265/2 and t=−200/63 in the p-adic units. Then p^a|H_k iff c^k=t mod p^a. Let d=ord_p(c). The depth-one condition exists iff t^d=1 mod p, and then it is exactly one k residue mod d. If v_p(c^d−1)=1, the next lift is unique for every a: on the residue k=k_0+d j the increment j→j+p^(a−1) multiplies c^k by a unit of exact first new p-adic depth a, by LTE. Thus the p^a hit set is one class modulo d p^(a−1); the p-adic valuation is read by the index of the last matching class. (The ramified case v_p(c^d−1)>1 requires an additional target compatibility test and is not silently assigned this law.)

Concrete exact certificates:
| p | c mod p | t mod p | d | k mod d | t^d mod p |
|---|---:|---:|---:|---:|---:|
|13|9|9|3|1|1|
|641|453|7|640|86|1|
|6700417|3350341|6594058|837552|none|3376382|

For d, c^d=1 and the tests c^(d/l) for each prime l dividing d are respectively (9), (640,562), (6700416,660974,473323), i.e. nonidentity. For the two positive clocks, (265^d−2^d) mod p² equals 13 and12820 respectively, both of valuation one. The first depth-two hits are k=37 mod39 and k=58326 mod410240. The huge Fermat factor's nonidentity target power excludes it at EVERY height, not just the enumerated blocks. The physical family lies in the opposite conditional divisibility sector to the archived 6700417-without-641 constructions.

The denominator prime 263 has a distinct clock, since c=1+263/2. Divide by the denominator before reducing. Write U_k=H_k/2^k=1+63(c^k−1)/263. Mod263 this equals 1+63k/2, yielding k=192 mod263. Moreover for distinct indices
```
v_263(U_l−U_k)=v_263(c^(l−k)−1)−1=v_263(l−k).
```
Hence the integer map is an isometry in the 263-adic metric; each next digit is a bijection and p^a|H_k is exactly one residue modulo263^a (first depth-two class64627). This is stronger than a naive reduction of the numerator modulo263, which vanishes at every k.

The three positive prime clocks 13,641,263 have mutually coprime periods at every positive depth. Thus simultaneous depths (a,b,c) give exactly one class modulo 3·13^(a−1)·640·641^(b−1)·263^c. At depth one it is k=183766 mod504960. The 6700417 phase never participates. In addition H_k is odd, v5(H_1)=1 and v5(H_k)=2 for every k≥2 (k=2 direct, k≥3 different valuations in the numerator), and 3,7,53 never divide H_k. Thus this ribbon alone cannot realize the prime or 7-times-prime target lanes at any k.

Reproduction: use binary modular exponentiation, and for p^a divisibility evaluate the numerator modulo263·p^a then divide the resulting residue by263. Verify all prime candidate lifts 0≤j<p in k=k0+d j (denominator case uses d=263). Exact BigInt checks produce the depth-two roots in the table; no huge H_k needs to be expanded. CRT root183766 gives remainders 1,86,192. Proof yields all-order lifting independently of the finite checks.

Historical connections: S185's unit-order lifting law on 27·2^t−13, S206's effective fixed-modulus obstruction, and S219's unequal Fermat factors despite identical order64. The linked KPS S219 physical factor escape constructs the q-only sector, whereas the rigid fixed-ribbon spectrum reaches the p-only sector. Here the obstruction is the new eigenvalue ratio 265/2 and its nontrivial denominator, not the old O/Z run compiler. No new tournament spectrum completeness or Fermat primality claim.
