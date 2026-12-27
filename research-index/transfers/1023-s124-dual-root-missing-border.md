# Transfer 1023 — the two root registers already fail at order five; one bordered Pfaffian repairs them there

Archive index 759/raw 760, [Opus S124](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). The A-type incidence and compact skew Lie-algebra registers are both useful, but the proposed OCR branching interpretation is not established. The ordinary even-order skew Lie algebra has type D_m for n=2m and odd order type B_m for n=2m+1 (with the familiar low-rank degeneracies), not B_(n/2) in general. Both every oriented triangle and every transitive triple use the same unsigned Lie-bracket structure constants; a directed triangle is distinguished by the *oriented* root-sum relation. We locate the exact missing bit of the two registers at order five and prove a repair, in contrast with the known higher-order cospectral failures.

## 1. The score-plus-spectrum claim fails at the very first possible order

Let S be a tournament skew sign matrix, s=S1. The full score vector is the type-A weight (up to the conventional sign), and the characteristic polynomial of S is the spectral register. For n≤4, H=1+2c3 (no longer odd cycles and no two disjoint odd cycles), with c3 determined by scores. At n=5 both named score and full characteristic polynomial can agree while H differs.

Encode an arc i<j by the bit for i→j, with lexicographic unordered pairs in low-to-high bit order. On five sites the exact two matrices are
```text
S40 =
 0 -1 -1 -1  1
 1  0 -1  1 -1
 1  1  0 -1 -1
 1 -1  1  0 -1
-1  1  1  1  0

S68 =
 0 -1 -1  1 -1
 1  0 -1 -1  1
 1  1  0 -1 -1
-1  1  1  0 -1
 1 -1  1  1  0
```
Both have s=(-2,0,0,0,2) and characteristic polynomial z^5+10z³+21z. Their Hamilton counts are respectively 15 and 13. Thus neither taking the joint (named weights, complete eigenvalues) read nor an alleged scalar branching coefficient of it reconstructs H in general. This also rules out an explanation of the conditional residual solely by the unmarked spectrum. Order five is minimal by the n≤4 argument. An independent complete mask census at n=3,...,6 found the same collision and further order-six example masks90,181 with H=25,29 and identical scores (1,−1,−3,−1,1,3) and characteristic polynomial z^6+15 z^4+47 z²+1.

## 2. Exactly what repairs the order-five collision

At n=5 let
```text
a=||s||²,
b=sum_(|V|=4) Pf(S_V)^2,
p_i=(-1)^i Pf(S deleting i), zero-based labels,
c=(p·1)^2 = Pf([[S,1],[-1^T,0]])².
```
Then the exact identity for **every** five-tournament is
```text
                     16 H = 220 − 5a − b + c.
```
The missing register can therefore be the all-ones *bordered Pfaffian square*, not a different unmarked spectral multiplicity. In the two displayed examples, p=(3,1,1,1,3) and (−1,−3,1,−3,−1), respectively. Both have a=8, b=21, but c=81 versus49; the formula yields the exact difference 2.

For the proof, define d=||S s||² and W as the sum of signed length-four walks on DISTINCT sites, i.e. over every ordered quintuple of different labels multiply its four successive skew entries. We first prove the following all-order walk identity (valid for n≥3, even when the distinct sum is empty):
```text
W = d − 3(n−2)a − tr(S^4) + 3n(n−1)(n−2).
```
The full length-four walk sum is 1^T S⁴1=d. Use partition-lattice Möbius inversion to exclude repeated indices among five positions numbered 0,...,4. Any block containing consecutive positions makes the corresponding term zero since S_ii=0. The remaining partitions have the contributions in the table; each row lists the nonsingleton equal-index blocks, and N=n(n−1).
```text
equal blocks                  unrestricted sum        Mobius multiplier
02,13,24 (one at a time)      (n−1)a each             −1
03,14 (one at a time)         0 each                  −1
04                            tr S⁴                  −1
02|13                         a                       +1
02|14                         a−N                     +1
03|14                         −a+N                    +1
03|24                         a−N                     +1
04|13                         n(n−1)²                 +1
13|24                         a                       +1
024                           n(n−1)²                 +2
024|13                        N                       −2
```
For example 02|14 is the pattern u,v,u,w,v; product −1[u≠v] S_uw S_wv. Summing over all three names gives a−N. The 03 contribution is zero by reversing the signed three-cycle in the closed part. The other rows follow by S_ij S_ji=−1[i≠j], and 1^T S²1=−a. Summing the double-pair rows gives 3a+N(n−2); the triple and last rows add 2n(n−1)²−2N. Together with the single pairs this gives the claimed identity.

For five labels, expand the Hamilton-path indicator over the 120 linear orders:
```text
16 H = sum_pi product_{i=1}^4 (1+S_(pi_i,pi_(i+1))).
```
The constant part is120. Every odd-length chosen path block cancels under reversal. The two-edge contributions are 12 times the signed sum over unoriented length-two paths, which is (20−a)/2 (group by the middle vertex). The four-edge contributions are W, because two disjoint wedges would need six sites. Hence 16H=240−6a+W=420−15a−tr S⁴+d.

At n=5 the two nonzero skew singular-value squares, each counted once, have sum 10 and product b, so tr S⁴=200−4b. This yields 16H=220−15a+4b+d. On the rank-four complement of the kernel the polynomial S⁴+10S²+bI vanishes; on the kernel it equals bI. Every four-Pfaffian is an odd nonzero integer, so rank is four. The Pfaffian cofactor vector p spans the kernel (Laplace expansion with a duplicated row proves S p=0), with ||p||²=b. Thus
```text
S⁴+10S²+bI=p p^T,
d−10a+5b=c.
```
Substitute to obtain 16H=220−5a−b+c. The proof also shows why the missing quantity is a *relative spectral orientation of the kernel to the all-ones line*, rather than just its dimension or eigenvalues.

### Complete finite audit

Independent subset Hamilton DP and principal Pfaffian computation for all 1024 labeled five-boards verify the formula. The attainable rows (a,b,c,H) are exactly
```text
(40,5,1,1) (32,21,9,3) (24,21,1,5)
(16,5,9,9) (16,21,25,9) (8,5,1,11)
(8,21,81,15) (8,21,49,13) (0,5,25,15)
```
The all-order walk identity was independently checked by direct distinct-path enumeration on 350 seeded skew sign boards at orders3,...,9. The order-six score-plus-spectrum failure demonstrates that a higher-order extension needs additional proof; the formula above is explicitly order five.

## 3. What remains for the proposed root-system branching program

The A-type score sees the component of the oriented edge vector in the image of vertex incidence; the marked B/D spectral read sees the direction of 1 relative to spectral eigenspaces as well as their sizes. The order-five repair supplies a concrete borderline case in which a single bordered principal-minor sum finishes the count. The [nine-site regular cospectral founder pair](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) already shows why even the entire marked Krylov data cannot always suffice: in a regular skew board S1=0, all its moments beyond degree zero vanish, but the Hamilton count can differ through a named theta term. Thus the present exact identity should guide the next register, not be extrapolated to a universal branching coefficient.

## Archive cross-index

- [Gauss's five bordered Pfaffian banks](https://github.com/eliottcassidy2000/math/blob/f91e6da00d43e1c092a6aba4720f42f716f38afc/research/gauss-cycle-118-two-shore-hamiltonian-five-pfaffian-banks.md): the full square-zero identity already contains the named bordered data. This pass isolates the minimal small-order scalar obstruction and gives a closed order-five formula.
- [Even-path forests and score fluctuation](https://github.com/eliottcassidy2000/math/blob/f91e6da00d43e1c092a6aba4720f42f716f38afc/05-knowledge/results/tournament_switch_walsh_path_forests_and_score_fluctuations_20261210.md): the reversal cancellation retains actual distinct even paths, not unrestricted trace walks. The explicit repeat-partition expansion above identifies exactly how they differ at degree four.
- [Bounded signed Pfaffian witnesses](https://github.com/eliottcassidy2000/math/blob/f91e6da00d43e1c092a6aba4720f42f716f38afc/research/lagrange-pfaffian-minimal-chord-banks-six-seven.md): its physical bordered PF read uses actual chord bits; the present missing scalar is its square, with the complete spectral register held fixed.

This complements the peer's calibrated triangle reconstruction (literal orientation vs spectral projection) and Hardy's middle Walsh Pfaffian coefficient; none equates the whole signed Hamilton count to a Pfaffian. A next test is to determine the smallest additional bordered or named mixed invariant at six sites that repairs both displayed spectral collisions. Searches in abstract-structures, numerology, translations and each-problem for root, G2 and spectrum terms returned no relevant excerpts. No assertion about G2 branching multiplicities, universal OCR or Hamilton extremality.
