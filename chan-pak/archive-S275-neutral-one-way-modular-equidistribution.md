# S275: independent modular digit banks with exponential equidistribution

Archive pass206. [S275 one-way physical trades](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/switches/PROOF.md) established primitive subset-sum controllers but left residue coverage and the growing prime issue as separate obligations. We give three literal seven-vertex trades (two are H-preserving), an all-modulus-in-scope criterion and exponential modular equidistribution. This is stronger than a gcd assertion and deliberately distinct from the earlier moving-mark full-state controller.

## 1. Three initialized physical banks

Use the inherited rooted fusion matrix
```
 M(T)=[h,U−h,d−h,H−h; 0,Q,0,V−h; 0,0,k,e−h; 0,0,0,h].
```
All inputs here nontrivial, k=0. A one-way switch changes only first row by (0,ΔU,Δd,ΔH); every product containing two switches vanishes, even across arbitrary fixed upper-triangular spacers (S275). In the following data, choice B is the baseline, A its alternative, root index0; lists are outgoing masks. Direct subset DP on all 3,584 attachments to six-vertex deletion types supplied these explicit compatible pairs:
```
h=13, Q=208, V=144, e=0:
 B=(34,56,19,21,33,12,63), (H,U,d)=(43,54,8)
 A=(10,56,19,20,33,13,63), (H,U,d)=(45,57,9)
 Δ=(3,1,2).

h=19, Q=256, V=92, e=18:
 B=(62,88,98,4,76,90,9), (H,U,d)=(91,233,7)
 A=(118,24,34,5,12,90,30), (H,U,d)=(91,236,8)
 Δ=(3,1,0).

h=23, Q=296, V=83, e=21:
 B=(110,88,34,4,13,90,28), (H,U,d)=(81,260,6)
 A=(110,24,98,4,13,26,58), (H,U,d)=(81,263,7)
 Δ=(3,1,0).
```
The h19 and h23 banks preserve the individual scalar H and are neutral, unlike the original primitive 5/9 bank. They do not have its neutral predecessor's forced growing common 3-content. Root deletion and receiving data are fixed for every mixed word within a bank. All words length ell have exactly 1+6ell vertices. These are actual rooted tournament objects, not a signed comparison alone.

## 2. Normalize at the correct phase, not the instantaneous scalar

For a repeated baseline B, write
```
 a = ΔU(V−h), b = Δd(e−h)+ΔH h, g_0=ΔH,
 g_r = a Σ_(j=0)^(r−1) Q^j h^(r−1−j) + b h^(r−1), r≥1.
```
This follows immediately from the last column of M(B)^r: row2 is (V−h) Σ Q^j h^(r−1−j), row3=(e−h)h^(r−1), row4=h^r. For a switch with i predecessors and r=ell−1−i successors, weight w_i=h^i g_r. The exact H count is the baseline plus the independent subset sum, with g0 retaining its actual exceptional zero-length value.

If h is a unit modulo the desired modulus, set θ=Q/h and
```
 v_r = g_r/h^(r−1) = a(1+θ+...+θ^(r−1))+b, r≥1.
 v_(r+1) = θ v_r + a+(1−θ)b.
 w_i = h^(ell−2) v_r.
```
So the apparent geometrically spaced switch weights are a SINGLE affine residue clock, transported by a common unit. This separates the returning residue phase from the superincreasing **ordinary integer** size.

## 3. All-length fixed-order modular selection theorem

Assume odd h, 4|Q, v₂(g_1)=1, and gcd(g_1,g_2) a power of2. Let desired modulus M=2^k u with u odd, and gcd(hQ,u)=1. Write g=gcd(M,2), D=M/g. For every sufficiently large ell, EVERY odd-compatible residue mod M occurs among choices of the ell-slot physical bank. At odd M this means every residue; at even M it means every odd residue. The rooted deletion/receiving coordinates and order remain fixed across all choices. More precisely, random independent fair switch bits have exponentially converging uniform residue distribution on that compatible coset.

Proof: mod u, the affine v_r map is a permutation; its orbit has period P≤u (P=1 if u=1). The two residues v_1,v_2 in that period jointly generate the whole additive group mod u, since g1,g2 have no common odd prime and h is a unit. Mod2^k, θ divisible4 so the sum stabilizes for r≥k+1, and the stable v has valuation1 since all v_r≡g1≡2 mod4. Hence on the tail r≥k+1 the v_r clock is periodic modulo M with period P, and two selected residues (those corresponding to r=1,2 modulo P) jointly generate exactly gZ/M. This holds also when the two residues coincide, because then it is a generator. Multiplication by the common h^(ell−2) is a unit. Choose ell≥k+2+DP so each needed phase appears at least D times in the suffix range 1..ell−1. Every element of the generated group is a sum of 0,...,D−1 copies of each of these two weights (choose nonnegative representatives of a Bézout linear combination). The actual switch positions are independent by S275's square-zero identity; insert the selected digit bits. The terminal bit may remain baseline. This is a constructive modular inverse, not just gcd. For D=1 the conclusion is immediate.

For Fourier character j≠0 on Z/D, at least one of these two repeated normalized generators has a nontrivial value. Each fair bit at its position contributes modulus |cos(πj w_i/(gD))|≤cos(π/D). Therefore the exact H-residue law has total-variation distance to its uniform coset ≤(D−1)/2 · cos(π/D)^(floor((ell−k−2)/P)), with the D=1 trivial convention. Fourier expansion and triangle inequality prove this directly, no central limit or sampling assumption. Thus eventually every residue has exponentially many binary realizations at the SAME full deletion/receiving state.

## 4. The three banks and their exact limitations

For h13 use (a,b)=(393,13), (g1,g2)=(406,87022), gcd2. Works for all M coprime13 (including powers of5 and simultaneous other primes).
For h19 use (a,b)=(219,−1), (g1,g2)=(218,60206), gcd2. Works for all M coprime19.
For h23 use (a,b)=(180,−2), (g1,g2)=(178,57374), gcd2. Works for all M coprime23·37 (since Q296=8·37).
Each Q divisible4 and g1≡2 mod4. Thus together cover all moduli not simultaneously meeting each of these bad-prime sets. In particular even moduli mixing3,5,7 are now inside a single initialized independent bank. This does NOT claim every modulus is served by this finite catalogue; S264/S265 already supplied all-modulus control by a different physical grammar. Here independent additive digits and unchanged receiving/deletion coordinates are the new requirement.

These banks remain sparse in ordinary integers, but have exponentially many DISTINCT scalar counts per allowed residue. Indeed g_(r+1)=Q g_r+[a h+b(h−Q)]h^(r−1), and that bracket is strictly positive in all three cases (2574,4398,4686 respectively). Thus descending nonterminal weights grow by factor>Q/h>12 from right to left. All nonterminal weights are positive, superincreasing; h13 also has terminal weight2 below the first nonterminal (406/h factor). In h19 and h23 terminal ΔH=0, so exactly2^(ell−1) distinct scalar values, each with two choices of terminal bit. In h13 exactly2^ell values. Uniform residue convergence consequently counts distinct values, not just repeated graph words.

The old h5 pure bank cannot repair a 5^s target this way: its weights w_i divisible5^i, so mod5^s only the first s switches can matter, giving≤2^s residues<5^s regardless of length. A change of initialized trade avoids that nonunit transport, not a longer search in the same bank. Exact integer landing is still absent even with the new modular coverage.

## Controls, archive links

The seven-vertex search evaluated 3,584 legal attachments to the 56 six-vertex deletion types; 80 compatible nontrivial pairs with hQ coprime105 were retained. The proof uses just the three explicit literal pairs with direct Hamilton and rooted-cover counts, not an asserted completeness of a search over all possible pointed sizes. Exact arithmetic g1/g2 and divisibility checks supply the hypotheses. 334 modulus-bank cases through M=120, 233,785 literal subset-residue checks, verify positive selection on the proved tail schedule (maximum constructive length bound 12,658). These are finite arithmetic controls, not global exact integer coverage.

* [March opus S351](https://github.com/eliottcassidy2000/math/commit/1deb3995422e42be43dde249b7e3223513d8db59): concrete scanline/codec pipeline rather than estimated compression. The present decoder uses actual periodic positions and positive slot switches, not a projected scalar guess.
* [June codex S662](https://github.com/eliottcassidy2000/math/commit/0dd0b1773dbd403201c02fdb6ae03726ab69b1a8): Dehn/scissors side-channel and Bernoulli local-prime packets; scalar equality does not erase all side data. h19/h23 preserve individual H and receiving data while freeing the sending row and preserving prime-safe periodicity.
* [July opus S169](https://github.com/eliottcassidy2000/math/commit/3317f1df0a9a969dde795ed5fd5db5a1cacbbbca): pigeonhole closure from arc count versus good-length, not isolated sampled hits. Here phase repetitions give a finite necessary number of actual independent copies and a rigorous residue-coverage proof rather than treating gcd as a density theorem.
* [Euclid S6003](https://github.com/eliottcassidy2000/each-problem/commit/3119e3fc952044aba1b8c18b7ff98c3fd536b063): normalized cycle clocks have hidden periods and integral defects. Here scaling by the real h-unit exposes an affine period while the nonunit 5-adic prefix hides every switch beyond its fixed precision. The neutral trade repairs that local defect; no global shtuka claim.

The unfilled overlap intervals and ordinary height remain the main Chan–Pak obstruction.
