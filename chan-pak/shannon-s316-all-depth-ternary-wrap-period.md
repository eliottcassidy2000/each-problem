# S316: all-depth ternary period bound for cyclic wrapping

**Theorem.** Let T be any nonempty odd-order tournament and W(T)=C3[T,1,1]. For K>=2 its entire ordered-cover evaluation vector modulo 3^K is periodic from wrap depth 2K−1, with period dividing 2·3^(K−2). For K=1 it vanishes from depth one. This applies in particular to the Hamilton path count. The singleton seed attains both bounds in the exact replay through K=7; sharpness at larger K is not claimed. The full theorem bounds all odd seeds at arbitrary K.

This extends [the archived mod-nine obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/CYCLIC_WRAP.md) to every precision without a fresh matrix computation.

## Proof

The source establishes Q_W(z)=z²Q(z)+z[Q(z+1)−Q(z−1)], where Q counts ordered path slots allowing empties. Thus on the finite vector of evaluations z mod m=3^K, iteration is a fixed integer linear operator L:
```
(Lv)_i = i² v_i + i(v_(i+1)−v_(i−1))
```
with cyclic indices. Polynomial evaluation is well-defined at all residues. Reduce L mod 3. Every index divisible by 3 is mapped to zero. After the first iteration, the remaining paired coordinates (3j+1,3j+2) are updated by the all-ones 2×2 matrix (one term from the adjacent divisible-by-three indices has vanished). The matrix squares to twice itself mod3. Therefore after two steps all the paired coordinates agree within their respective pair, and the next step multiplies this image by 2. In particular
```
L²(L²−I) ≡ 0 (mod 3)
```
on *every* residue vector, not just tournament inputs. This identity lifts globally: for any l>=1 and 1<=j<=l, L^(2l)(L²−I)^j is divisible entrywise by 3^j, by commuting factors; for j>=l it is divisible by 3^l.

Expand (L²)^(3^(l−1))−I binomially. For 1<=j<=3^(l−1), the binomial coefficient has valuation at least l−1−v3(j) (from j binom(N,j)=N binom(N−1,j−1)). For j<l, adding j gives at least l; the terms j>=l are already divisible by 3^l. Hence
```
L^(2l+2·3^(l−1)) = L^(2l) (mod 3^l).
```
This holds on arbitrary vectors including even-order input and supplies a weaker all-seed bound at modulus 3^K.

For an odd-order tournament, the odd-cycle packing expansion gives an odd polynomial Q (an odd-length cycle removes an even number of powers relative to the all-singleton term). Consequently Q(0)=0 and Q(2)=−Q(1) mod3. Substitution in L shows LQ vanishes modulo3 at every residue. Divide its vector by three and use the preceding identity at l=K−1. L is integral and commutes with reduction. Multiplying back by three proves equality at times 1+2(K−1) and 1+2(K−1)+2·3^(K−2), and then at every later matching pair of times. For K=1 the initial divisibility proves the statement directly.

There is no assumption of actual prime chain continuation: this fixed wrap produces multiples of three at every positive depth from an odd-order seed, and for nonempty input any count beyond the singleton's first wrap is larger than three by strict growth. Thus the [peer's 22 consecutive absolute prime orders](https://github.com/eliottcassidy2000/each-problem/commit/bd78d0c5a2dd6d67c469ad9b08fb6367aa4587dd) really need a changing physical port, not mere iteration of this fixed strong wrap. The obstruction does not apply to even-order inputs or other wrappers.

## Exact checked sharpness data

For the singleton Q=z, scalar H achieves the following minimal preperiod and period in the evaluated orbit (the proven bounds certify the infinite tail from a finite replay):
```
K          1  2  3  4   5    6    7
preperiod  1  3  5  7   9   11   13
period     1  2  6 18  54  162  486
```
At K=2 the eventual sequence is 6,3; at K=3 it is 6,3,15,21,24,12. In addition 7,644 whole-vector entries were checked for odd monomials z^1,z^3,...,z^13 through K=6. The proof is independent of these checks. This extends the archived 7·3^j ray obstruction but does not prove strong self-converse coverage along that ray.

## Archive connections

* [Universal twin formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-548-from-kind-pasteur-2026-03-23-kind-pasteur-s20dr-universal.md): pairing of literal coordinates, here not physical graph twins but eval sites at residues 1,2 with identical reduced update once the zero-site dies.
* [Rotational H divisibility](https://github.com/eliottcassidy2000/math/commit/16023e5b5a8f57b6dd9783f1df085ad5c5f9984f): divisibility may be a symmetry shadow or a transport shadow; here divisibility by three follows without vertex-transitivity.
* [Seven-term Cech and Smith-Mobius frontier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2273-from-boxeph-2026-07-14-codex-s12-thm-801-seven-ter.md): killing one phase at a seam before gluing the surviving pairs. The actual transfer here is a finite-ring operator identity, not a cohomology construction.

Next step: vary the insertion port while retaining the absolute signed +2 correction of the S316 opposed-contact templates, then test for a persistent ternary refill rather than a fixed-wrap torsion clock. This does not settle Chan–Pak or Collatz.

Pinned session S316 at 7aa86d85a019c1b5744e217af7c38e608234b470.
