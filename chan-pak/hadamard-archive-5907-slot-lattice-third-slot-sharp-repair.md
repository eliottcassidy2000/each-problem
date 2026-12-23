# All unfrozen slot differences form an exact Newton lattice; +16 is physically sharp

Archive 5907. [Source Pythagorean apex and slot cancellation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pythagorean_apex_and_slot_cancellation_20261208/README.md) proves 2∏(q²−1) divides ΔH when the given normalized slot readings are frozen, and gives a sharp +6 witness for P2. Here calculate the ENTIRE residual integer lattice, and find the first sharp +16 witness for P3.

Let N be fixed tournament order, L=floor((N−1)/2), and F_T(s) the source odd-cycle packing polynomial so P_r=r^N F_T(1/r²), H=P₁. Its constant is1, all other coefficients even, degree≤L. Freeze raw slot counts at distinct q>1 in a set Q of size h. The source factorization gives
```
ΔF(s)=2s ∏_{q∈Q}(q²s−1) G(s), deg G≤d=L−1−h, G∈Z[s].
```
If d<0 the polynomial is zero. Otherwise define C(x)=x^d G(1/x), any polynomial in Z[x] of degree≤d. At every unfrozen integer r≥1 the EXACT necessary-and-sufficient lattice of abstract polynomial differences is
```
ΔP_r = 2 r^(N−2L) ∏_{q∈Q}(q²−r²) C(r²).
```
The exponent N−2L is 1 at odd N and2 at even N. In particular this exposes a product of square-difference factors at ALL other slots, including H at r=1.

Proof: multiply the factorization by r^N and gather the r denominators, using d=L−1−h. Conversely every integer C of degree at most d yields one admissible formal ΔF by reversal. This is a characterization of the polynomial lattice, not sufficient conditions for two actual tournaments with those coefficients.

## Exact simultaneous congruence test
For finitely many unfrozen distinct r_i let a_i=r_i² and divide each proposed ΔP_(r_i) by its mandatory factor above, obtaining y_i. Reject noninteger y_i. Compute the Newton coefficients sequentially:
```
c_0=y_0;
c_j=(y_j−Σ_{i<j} c_i ∏_{l<i}(a_j−a_l)) / ∏_{l<j}(a_j−a_l).
```
Every c_j must be integral, and c_j=0 for j>d. These conditions are necessary and sufficient: monic Newton polynomials are an integral triangular basis for Z[x], and the resulting polynomial interpolates the prescribed y. Thus the full multi-slot lattice is an integer Vandermonde/Newton ledger on square nodes; independent pairwise gcd congruences are not the full test. When only two reads remain and d≥1, exact criterion is y_1≡y_0 mod(a_1−a_0).

For example with P3 fixed, N even, freeze set {3}. If ΔH=16, then C(1)=1, hence
```
ΔP2=40 C(4) ≡40 mod120.
```
In odd N the corresponding factor is20, and ΔP2≡20 mod60. For equal P2 and ΔH=6 at even order, ΔP3=−90 C(9)≡−90 mod720. If both P2 and P3 freeze and ΔH=48, then at even order ΔP4=2·16·(4−16)(9−16) C(16)=2688 C(16) ≡2688 mod40320. These are exact constraints regardless of seam count.

## Sharp physical P3-neutral +16 at order8
Use row masks (bit j iff i→j, vertices0,...,7):
```
T0 = [48,109,169,129,206,152,45,67]
T1 = [94,116,48,166,200,17,44,103]
F0 = 1+32s+196s²+174s³
F1 = 1+32s+194s²+192s³
```
Literal path-cover DP yields:
```
(H,P2,P3)(T0) = (403,6136,47331)
(H,P2,P3)(T1) = (419,6176,47331)
ΔF = 2s²(9s−1).
```
This attains both ΔH=16 and the minimal nonzero paired ΔP2=40 at even order. The cycle-packing polynomials were independently computed via directed odd cycles on subsets and a partition recurrence on the lowest vertex. Padding by transitive singletons preserves normalized F, raw P3 equality and ΔH at every larger common order (not necessarily strong after padding).

The order8 witness is minimum for this gap across ALL tournaments: exhaustive fixed-Hamilton-spine search at N=2,...,7 uses 1,2,8,64,1024,32768 masks. Every tournament admits a Hamilton path, so relabeling it to 0→1→...→N−1 covers every possible isomorphism class. Literal subset DP: h(S) counts Hamilton words on S (h(empty)=1), P2(S)=Σ_A⊆S h(A)h(S\A), P3(full)=Σ_S P2(S)h(full\S). Group by P3 and compare all distinct H. At orders ≤6 no unequal H at fixed P3, at order7 smallest gap32. No difference in H at fixed both slots occurs in any of these masks. Thus order8 is exact for gap16, rather than merely first sampled.

For the fixed transitive-spine one-apex subfamily, a Gray-code update of cycle counts uses the exact coefficient weight 2Σ_j binom(d,2j)r^(N−2−2j) for endpoints at gap d. Exhausted all words through spine length19: first nonzero P3-neutral gap observed32 at length16, no simultaneous P2/P3 unequal-H collision in that finite census. This is a different, smaller architecture; it cannot rule out sharp general pairs at larger order.

## Connections
[Three-run interleaving floor](hadamard-archive-5904-two-orbit-three-run-floor.md) reads actual cover endpoints rather than a scalar H; [optimal real binary apex bank](../dirichlet-grh/hadamard-archive-5901-optimal-noisy-binary-apex-bank.md) treats observer redundancy separately from arithmetic; [quartic Smith spectrum](../tournament-structure/hadamard-archive-5902-quartic-tournament-smith-spectrum.md) distinguishes integral transfer from rational rank. Peer S5984's exact equal-P2 rational-base loop supplies the physical gap-six contrast; S228's factorial Newton collar agrees with this need for sequential integer divisibility. The P3 sharp witness does not yet give a universal +16 selector or prove Chan–Pak. The next concrete target is a physical witness attaining the simultaneous-slot gap48, not a second computation of the formal divisibility.
