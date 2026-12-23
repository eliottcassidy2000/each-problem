# S5981: exact all-depth seven-adic phase law for the three-run blue gate

[Source: blue_gate_spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/blue_gate_spectrum_20261117/README.md), section 3. For positive gaps l,r and middle m>=2, the three-run physical tournament has H=1+A_l+A_r+B, where A_i=2^(m+i+1), B=2^(l+r+1)3^m. It is produced by a frame two edges from the transitive class; the frame is blue exactly when l=r. The following result concerns this exact parameterized family, not the entire graph or distinct H values.

## Theorem

7 divides H iff l=r mod 3 and (l mod 3,m mod 6) lies in the six pairs
(1,2),(1,4),(2,4),(2,0),(0,2),(0,0).
In each of these six phases, for every fixed admissible r,m and every e>=1 there is exactly one class of l modulo 3*7^(e-1) lifting the prescribed class mod 3 such that 7^e divides H. On the blue diagonal the same holds for the common gap l=r when m is fixed and a base phase prescribed. No other branch exists.

In the box of side P=6*7^(e-1) of parameter residues (l,r,m), the exact proportion of 7^e-divisible outputs is 1/(9*7^(e-1)), and of those also coprime to 3 is 1/(12*7^(e-1)). On the blue diagonal (two parameters), those proportions are 1/(3*7^(e-1)) and 1/(6*7^(e-1)). Exact valuation e has proportion 6/7 times each respective tail. In particular, the 7-channel phase accepts both blue and black boards, but coprimality with 3 on blue boards forces even gap. These are parameter densities only.

## Proof

Using 2^3=1 and 3^6=1 mod 7, enumerate the 54 base triples (l,r,m) in {0,1,2}² x {0,...,5}. The only zeros are precisely the six stated pairs with l=r mod 3. A convenient audit gives the following gradients in the three phase directions +3 in l or r, +6 in m, divided by 7 mod 7:
- (1,2),(2,4),(0,0): (4,4,6).
- (1,4),(2,0),(0,2): (5,5,0).
Indeed the gradient is (A_l+B,A_r+B,2(A_l+A_r)+6B) mod 7, since 2^3=1+7, 2^6=1+9*7, 3^6=1+104*7.

For e>=1, shifting l by 3*j*7^(e-1) adds j*7^e*(A_l+B) modulo 7^(e+1) by the binomial theorem. This is a nonzero coefficient on every viable base phase, hence exactly one of seven possible next digits survives. For the blue diagonal shift both gaps by this amount: the derivative is A_l+A_r+2B, equal to 1 or 3 mod 7, again nonzero. Induction proves the claimed lifts. The phase m may be shifted alone at the smooth three phases, but the other three have vanishing first derivative in m; this is why a uniform single-coordinate solver requires the gap rather than the middle. At those flat phases the second normalized finite difference in m is 4(A_l+A_r)+B mod 7, nonzero because the first derivative identity implies 2(A_l+A_r)=B. Thus second order actually sees the middle register.

On the entire periodic box, six base zeros out of 54 give 1/9 and, on the diagonal, six out of 18 give 1/3. Each lifting level costs exactly 1/7; this remains true with parity marked because shifting the gap by 3*7^(e-1) traverses a full residue cycle independently of mod 2. All viable m are even. Mod 3, H=1+2*(2^l+2^r) and vanishes exactly when l,r both odd. On the diagonal it vanishes iff l odd. CRT then multiplies the density by 3/4 or 1/2 respectively. QED.

Independent complete periodic box checks for e=1,2,3 (side 6,42,294): 24,1176,57624 unrestricted hits; 18,882,43218 with 3 coprime; blue 12,84,588 and blue coprime3 6,42,294. Total >25 million actual parameter tuples examined. For exact valuation e take difference between the e and e+1 tails.

## Transfer
This refines the source's two example 7-divisible progression families. It is a physical instance of a Frobenius-like lifting chart with a named transverse coordinate, and it exhibits exactly why a single scalar phase clock can miss a second-order direction. Littlewood S173's six-rail projective subgroup and the present algebraic phase bank both require marked information beyond orbit size; no equivalence of groups is asserted. Historical hooks: Catalan 8/9 at middle width two, the all-order K3,3 pointed lift from six labels, and the primitive 3k/4k/5k run family hostile to divisibility by 7. This does not prove that prime quotients occur infinitely often, nor Chan–Pak, nor an absolute shtuka.
