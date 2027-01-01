# Private-prime residue tags recover an unknown permutation of CRT cycles
2027-01-01. Extends the single-cycle Fermat code f539f1b3b59915701bbe3e1465f7aa7496c21e38 and Lagrange's even-minimum XOR simplification b5f93ebd09c761c1376a50f6e0857f92c99795d8.

**Theorem.** There exist explicit pairwise coprime moduli p_i (any finite number k>=2) in one interval [m,2m) with the following property. For an UNKNOWN loopless permutation f on k labels (potentially several cycles), the synchronized sector variables at speeds a_i=P/(p_i p_f(i)), P=prod p_i, determine f from the k conditional distributions Law(Y_i|Y_j=0 for all j!=i). No knowledge of the cycle partition or distinct differences is needed.

The code requires private primes ell_i>k, all distinct, such that
    p_i=0 mod ell_i, p_j=1 mod ell_i for j!=i.
All p_i are pairwise coprime despite this code. An explicit construction is given below.

## Local decoder
By functional-graph factorization, a slice conditioned on all other outputs zero is just the corresponding single-cycle slice at i (the other cycles are independent and the conditioning events have positive mass). Even if the cycle is a 2-cycle observing the same speed, the CRT digit calculation applies.

Start the backwards remainder chain at an unknown uniform digit s in [0,p_i). Since p_i<2m, at most one subtraction occurs. Let h_0=p_i>h_1>...>h_l be the record-low moduli of the other sites in the cycle, ending at its smallest modulus. If i itself is the smallest, the output is identically zero and we identify i as a cycle minimum. Otherwise the nonzero conditional cells are distinct
    t_j=h_j p_f(i)^(-1) mod p_i
with multiplicities n_j=h_(j-1)-h_j (conditional mass times p_i).

For each private prime ell_a with a!=i, count nonzero cells whose multiplicities are NOT divisible by ell_a. If p_a is absent from the record chain, the count is 0; if p_a is an intermediate record it is 2 (both adjacent record differences are ±1 mod ell_a); if p_a is the final record the count is 1. Distinct records correspond to distinct atoms, and all other moduli have residue 1 at ell_a. Hence the unique a with count 1 names the minimum of i's cycle, and the unique cell failing divisibility is its last record atom. This gives
    p_f(i) ≡ p_a * t_last^(-1) mod p_i.
The inverse exists by coprimality; the common short interval makes the residue identify an actual label, so every nonminimum successor is recovered. Removing the outgoing arc at each cycle minimum turns the unknown permutation into disjoint directed paths, each terminating at its minimum; close each path by adding the arc from its end to its own starting vertex. This uniquely recovers the whole permutation without knowing the partition in advance.

## Explicit modular label bank
Let L be the product of all primes <=k and the distinct private primes ell_i>k. By CRT choose distinct c_i in [0,L) with residue 1 modulo every prime <=k, residue 0 modulo ell_i, and residue 1 modulo every other private prime. Distinctness follows from the private coordinates. For every prime q dividing a nonzero difference c_i-c_j and not dividing L, q>k. Choose M modulo q outside the at most k residues -c_i; possible since q>k. Simultaneously require M=0 mod L. These finitely many congruences are compatible by CRT; take a positive solution larger than L. Let p_i=M+c_i. Any common prime factor of two p_i divides their difference. If that prime divides L, the prescribed residues show it cannot divide both. Otherwise our choice of M rules it out entirely. Therefore the labels are pairwise coprime, carry the private-prime marks, and all lie in [m,2m). This construction is finite and explicit, though no polynomial height claim is made.

The decoder uses only whether each nonzero integer multiplicity is zero modulo a labelled prime, plus one exceptional atom position per nonminimum. It replaces distinct-distance coding by a local conservation law for record transitions. It is not a sampling-complexity claim; all-other-zero slices may be expensive to observe.

Archive lenses: parity compression 5db47ac04e3f40b427d3629f8c74073552e7f87e, named breakpoints 946e3cdce03c627e097bb16a08e73b63e2485eef, crossed CRT masks 2304e93ba5c855c90909514783450a1ae24f28d0. This is actual synchronized sector geometry, not a general runner or Collatz proof.
