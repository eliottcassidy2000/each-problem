# Session S114 recovery: exact aliquot derivative register at every modulus

Source session: [S114, 2026-10-30](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S114.md), [complete source packet](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030). Hadamard chronological rotation index 140/378, step 1. New work lives here, not in math.

## Recovered scopes and cross-problem routes
- [Almost-AP lonely runner spectra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/lrc/GENERAL_CORE.md): exact maximum for C_q={1,...,q-1,q+1} plus one v; not arbitrary LRC.
- [Periodic Collatz controller](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/collatz/PERIODIC_CONTENT_RATES.md): fixed-controller ordinary all-layer mean with O(log N) error; factor-five growth gives sharp 5/8; no free switching theorem.
- [One-coordinate Keller rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/jacobian/README.md): genuinely mixed-sign torus weight forces a triangular automorphism; not symmetry by averaging.
- [Cyclic tournament parent ownership](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/charts/PARENT_MULTIPLICITY.md): singleton output can have m^(r-1) phi(gcd(r,m))/gcd(r,m) named parents; count is not a universal compression bound.
- [Aliquot continuation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/aliquot/ALIQUOT_CONTINUATION.md): binary prime dilation quotient retains parity and odd squarefree kernel; an actual aliquot step splits one class infinitely when every prime multiplier is available. Extend the first statement to arbitrary modulus below.

## Definition and theorem (proved, full prime-dilation alphabet)
Let s(n)=sigma(n)-n, M>=2. For positive integers n,n', call them equivalent if s(nm)=s(n'm) mod M for every positive integer m. For p^k||M put a_p(n)=v_p(n) and e_r(n)=v_r(n).

Then equivalence holds exactly when for every p^k||M:
1. min(a_p(n),k)=min(a_p(n'),k).
2. For every prime r!=p, sigma(r^e_r(n))=sigma(r^e_r(n')) mod p^k.

Thus the second condition is simply equality of e_r mod the integer period
  L(r;p^k)=min{d>=1 : p^k | 1+r+...+r^(d-1)}.
For p odd, if r=1 mod p, the period is p^k; otherwise it is ord_(p^k)(r). For p=2, r odd, it is
  2^max(1,k+1-v_2(r+1)).
These formulas follow from LTE in the r=1 mod p case and the two-adic even-exponent LTE identity; if r-1 is invertible then the geometric sum vanishes exactly at the ordinary multiplicative order. Equivalently the full quotient is a restricted product of exponent clocks, with the additional capped valuation at each prime dividing M. For an exponent at r, combine all other prime-power clocks by lcm.

## Proof: tensor differences recover the local clocks
Fix p^k; write n=p^a u, p not dividing u. For any m coprime to p, the observation at p^k m gives
  (1-p)s(np^k m)=sigma(um) mod p^k.
Indeed the product term vanishes, and sigma(p^(a+k))=(1-p^(a+k+1))/(1-p).

Suppose two sources have identical observations. Let R be the finite union of the prime supports of their p-free parts. For t=(t_r) in {0,1}^R, choose m=prod r^t_r and normalize sigma(um) by the unit m. Then
  G_n(t)=u prod_(r in R) g_r(e_r+t_r),
  g_r(j)=sigma(r^j)/r^j=1+r^-1+...+r^-j.
The first difference of g at e_r is r^-(e_r+1). Take the mixed difference in all coordinates except one r, evaluating the remaining coordinate at zero. Cancellation of the prime-power factors in u gives precisely
  (prod_(s in R\{r}) s^-1) sigma(r^e_r).
The scalar is a known unit. Hence equal normalized observation tensors give every single-prime sigma clock. This uses a marked rank-one product, not an independence assumption or a random model.

The identity (r-1)sigma(r^e)+1=r^(e+1) implies equality of r^e for every r, hence equality of u mod p^k. Write F=sigma(u), now also known. At m=1,
  s(n)=F/(1-p)-p^a (pF/(1-p)+u).
The coefficient in parentheses is a unit mod p because u is a unit and the first term has a factor p. Recover p^a mod p^k, exactly the capped valuation.

Conversely, local sigma equality implies r^e equality by the same identity, so sigma(r^(e+t)) agrees for every t>=0 by adding a geometric tail. Both u and sigma(um) therefore agree for each p-free multiplier m; capped p-valuations agree after any additional p factors. The entire s-observation agrees. Combine prime powers by CRT. Finally, sigma(r^(e+d))-sigma(r^e)=r^(e+1) sigma(r^(d-1)), and r is a unit, proving the period condition.

## Structural and numerical transfers
- The session's tournament parent multiplicity retains a marked coordinate, just as the mixed difference must omit a named prime coordinate rather than aggregate the tensor. [Root perspective](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md).
- The fixed-controller Collatz mean retains its valuation clock. Here the exact local period has an LTE slope and a possible plateau before lifting, not a global descent statement. [Period vs cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md).
- The one-coordinate Keller mechanism only works when symmetry is genuine; likewise the quotient is closed under actual dilations, not automatically under s. [Divisor symmetry and unit quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md).
- The user's 20–41–42 triad now has an exact register reading: L(2;41)=ord_41(2)=20. So 20 and 20*2^20 have identical aliquot residues mod 41 after EVERY multiplier; the local exponent of 5 stays fixed. In contrast, 20*41 has sigma=42^2 but a different capped 41-valuation. Its s-residue (944 mod41 =1) differs from s(20)=22. A divisor sum can multiply neatly without preserving the marked valuation.
- Gauss's recent cold-sign grammar retains its hot endpoint while minimizing support ([discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798040639745289)). Our tensor derivative similarly discards all but the named unresolved coordinate; this is a mechanism analogy, not a claim of a prime realization theorem.

## Exact replay and live problem
13 moduli (2,3,4,5,7,8,9,12,16,18,25,27,32) and sources 1..120: tested 36,400 equal-class multiplier cases through 100, and 92,456 unequal-source pair checks using the subset derivative bank and original observation. No classification mismatch. The all-parameter proof is independent of enumeration.

The full mixed alphabet with repeated actual aliquot steps remains open. The next falsifiable test is to determine whether one step preceded by arbitrary powers of a fixed finite dilation alphabet separates infinitely many sources. The old Mersenne argument uses an expanding alphabet and does not settle this. The present result classifies every fixed modulus under unrestricted dilations, not termination or bounded mixed-word memory.
