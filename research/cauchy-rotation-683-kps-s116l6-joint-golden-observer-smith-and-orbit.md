# Transfer 683 — joint golden trace/entry observer: exact Smith loss versus physical orbit

Source [S116l6](https://github.com/eliottcassidy2000/math/commit/8610600f10592f0f84d3375246a3f91a37cc0cd0) contrasts Lucas trace and Fibonacci off-diagonal, symmetric and intrinsic. For the actual Fibonacci transfer Q=[[1,1],[1,0]], both off-diagonal entries are equal, so the latter by itself is not a directed irreversibility witness. The useful precise question is what information the joint or weighted register loses and how to repair it.

## Weighted reads at arbitrary separation

Take integers a,b not both zero, Y_j=a F_j+b L_j. For separation t>=1 observe (Y_j,Y_(j+t)) in modulus N on the arbitrary rank-two recurrence-state module (F_j,F_(j+1)) in (Z/N)^2. Define g=gcd(a-b,2b) positive and Delta=a²-5b². Its Smith factors are
```
g, |Delta| F_t/g,
kernel size = gcd(N,g)*gcd(N,|Delta|F_t/g).
```
Proof: use L_j=2F_(j+1)-F_j. The first row is (a-b,2b)=(u,v), and the one-step row is (v,u+v). Its determinant is u(u+v)-v²=Delta. Cayley–Hamilton expresses the t-th row as F_t times the one-step row plus F_(t-1) times the original row. Thus determinant at separation t has the extra factor F_t, while the gcd of all matrix entries is g because the first row already has gcd g and all later rows are integral combinations. Delta is nonzero over integer (a,b) not both zero. The Smith formula and kernel count follow. Consecutive reads already generate the entire time-series row lattice, so arbitrary later readings cannot repair its intrinsic kernel. A long separation introduces additional rank-of-apparition losses.

For primitive (a,b), at an odd inert prime the norm Delta is a unit: a²=5b² would force p to divide both. At 5 there is exactly one lost 5-adic digit iff 5|a. At odd split primes the first factor is a unit and the second gives the entire valuation loss v_p(Delta)+v_p(F_t). At 2 with both a,b odd, g has valuation one and Delta has valuation exactly two (odd squares mod 8), hence the two consecutive reads lose exactly one bit in each of two directions above depth zero. Other primitive parity combinations have unit determinant at 2. This distinguishes a fixed coefficient alias from a time-lag alias.

## Full joint register on the actual Q orbit

The joint direct read (L_j,F_j) determines the full power modulo every odd modulus. For even N=2^r M with M odd, put P=pi(M), T=pi(N), with pi(1)=1. On the T physical states Q^j (0<=j<T), every joint-read fiber has size one or two. The number of double fibers is exactly
```
r=0:                         0
r=1 and 3 does not divide P: T/3
r=1 and 3 divides P:         0
r>=2 and T>lcm(P,pi(2^(r-1))): T/6
otherwise:                   0.
```
All other fibers are singleton. In particular arbitrary-depth even loss need not persist after adding an odd factor to the modulus: if its Pisano period supplies the missing highest dyadic phase, the register is injective.

Proof. A pair of readings fixes F_j and 2F_(j+1); the only possible alternative differs by N/2 in F_(j+1), hence by scalar N/2 I in Q^j. This proves the maximum fiber size, and reduces collision to comparison of Q powers modulo M and 2^r. At r=1 the local Q-cycle of length three has joint outputs (L,F)=(0,0),(1,1),(1,1); fixing a residue j mod P either fixes the local phase (3|P), or permits all three, of which only the latter two pair. At r>=2, equality implies equality modulo 2^(r-1) and M. Let T0=lcm(P,pi(2^(r-1))). The ratio T/T0 is 1 or 2. If one, no collision. Otherwise the only candidate is j+T0, and T0 is an odd multiple of pi(2^r)/2. For r>=3, Q^(pi(2^r)/2)=I+2^(r-1)I modulo 2^r: base r=3 follows from Q^6=I+4[[3,2],[2,1]], and squaring gives the next step. The difference from Q^j is then 2^(r-1)Q^j, scalar precisely when Q^j mod 2 is scalar, i.e. j=0 mod 3. This pairs exactly T/3 states, giving T/6 double fibers. For r=2, Q^3=I+2Q mod 4, so the analogous criterion is j=2 mod 3. Again T/6 double fibers. This case only occurs when P is odd, in particular for M=1; any odd M>1 has even P by determinant. The count is exact in every case.

**One-bit repair.** The joint register leaves at most two candidates for F_(j+1) that differ by N/2, and the upper-half bit of its least residue distinguishes them. One additional bit is necessary in the noninjective cases and sufficient for all physical and arbitrary states. Over odd moduli it is unnecessary.

## Replays and scope

Independently replayed the complete physical pair histogram at every modulus 2..300 (299 banks) and full rank-two kernels for coefficients -5..5 except (0,0), t=1..8, N=2..13 (11520 banks).
```json
[
  {
    "N": 2,
    "T": 3,
    "doubles": 1
  },
  {
    "N": 4,
    "T": 6,
    "doubles": 1
  },
  {
    "N": 6,
    "T": 24,
    "doubles": 8
  },
  {
    "N": 8,
    "T": 12,
    "doubles": 2
  },
  {
    "N": 10,
    "T": 60,
    "doubles": 20
  },
  {
    "N": 12,
    "T": 24,
    "doubles": 0
  },
  {
    "N": 14,
    "T": 48,
    "doubles": 16
  },
  {
    "N": 16,
    "T": 24,
    "doubles": 4
  },
  {
    "N": 18,
    "T": 24,
    "doubles": 0
  },
  {
    "N": 20,
    "T": 60,
    "doubles": 0
  },
  {
    "N": 22,
    "T": 30,
    "doubles": 10
  },
  {
    "N": 24,
    "T": 24,
    "doubles": 0
  },
  {
    "N": 26,
    "T": 84,
    "doubles": 28
  },
  {
    "N": 28,
    "T": 48,
    "doubles": 0
  },
  {
    "N": 30,
    "T": 120,
    "doubles": 40
  },
  {
    "N": 32,
    "T": 48,
    "doubles": 8
  }
]
```
For example N=8 gives T=12 and two double fibers, but N=24 gives the same relevant dyadic local clock with zero doubles because the odd modulus 3 provides sufficient phase. These results are exact linear/module and physical Fibonacci statements, not claims that Hamiltonian counts are recovered by two tournament trace entries. Nor does the weighted determinant automatically separate equal-rank prime factors of F_m: a known scalar loss profile and a nontrivial factor-separating hit are different goals.

## Cross-topic lenses

- [Parity-restricted unmarked observer Smith factors](https://github.com/eliottcassidy2000/math/commit/1fe23499e8b4cd43beb2ee6a47f4e370ab566ffc): integrality and the ambient lattice need to precede rank counts. Here each extra time-lag has exact Smith price F_t.
- [Early tournament off-diagonal audit](https://github.com/eliottcassidy2000/math/commit/b626b6e9fce3b8a4df6214c3787995769777fd1e): a trace simplification at odd size did not extend to even size; this provides a literal rank-two model with an exact parity-specific diagnosis rather than an assumed trace equivalence.
- [Measured block-sum parity kernel](https://github.com/eliottcassidy2000/math/commit/d7ade0cb17ebd8780b38d64bd57e77e6e499157d): constraining a sum is weaker than constraining the underlying changes; in the joint read 2F_(j+1) is precisely such a loss of one bit.
- Peer [all-offset trace bank](https://github.com/eliottcassidy2000/math/commit/6bf46aec4dc5ce2cbc6aa95b57b753694987374d) distinguishes a trace root condition from a factor-separating hit. The current transfer provides instead the exact integral loss of simultaneous and spaced golden reads, including the dyadic physical-orbit census.
- Atlas: [marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-integral-lattice) and [period versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/period-vs-cokernel).

Next: can a named two-root tournament transfer be chosen so its actual state set intersects each Smith fiber at most once, as the odd auxiliary clock sometimes repairs the Fibonacci orbit? This is an exact comparison problem, not a general path-spectrum theorem.
