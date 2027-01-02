# Transfer 1089 — S55 cat map: signed quotient cycle index and exact CRT half-return obstruction

Read actual [opus S55 session letter](https://github.com/eliottcassidy2000/math/commit/94ca0ec61ee2dcbc97ee6c98b0bf3a05bf4dc77f), THM-4762/4763 and HYP-9372/9373 at that snapshot, synthesis note and [independent MISTAKE-665 audit](https://github.com/eliottcassidy2000/math/blob/94ca0ec61ee2dcbc97ee6c98b0bf3a05bf4dc77f/04-computation/experiments/catmap_modular_20261022/audit_S55/REPORT.md). Source establishes the finite D(Z/N) permutation example, not general modular-data faithfulness. FGST's decomposition is known, not a new result; K>=3 and general logarithmic growth remain open. The audit distinguishes central matrices mod N from scalar representation operators. We extend the finite permutation example by retaining the sign of return.

## 1. The complementary Smith law

Let Q=[[1,1],[1,0]], A=Q², F_k and L_k Fibonacci and Lucas sequences. [Weil's exact S55 cycle law](https://github.com/eliottcassidy2000/each-problem/commit/d5c89069c9535d062ec2f4b5f207e74ae36d2ba4) gives SNF(A^k-I)=(L_k,L_k) for odd k and (F_k,5F_k) for even k. The complementary sign swaps the parities:

    SNF(A^k+I)=(F_k,5F_k) for odd k;
                (L_k,L_k) for even k.

Proof: with M=Q^k, Cayley-Hamilton gives M+(-1)^k M^(-1)=L_k I; the other combination is 2M-L_k I=F_k[[1,2],[2,-1]], whose Smith factors are 1,5. Factor A^k ± I as M(M ± M^(-1)). Thus both fixed and antireturn counts are exact:
U_N(k)=# {x:A^k x=x}, V_N(k)=# {x:A^k x=-x}; each is either gcd(N,L_k)^2 or gcd(N,F_k)gcd(N,5F_k), with opposite parity assignments.

## 2. Signed cycle ledger, including all dyadic exceptions

On X=(Z/N)^2, negation commutes with A. A cycle of length d is one of three disjoint types:
- paired with a distinct opposite cycle;
- invariant under negation acting as its half-turn (d even);
- pointwise fixed by negation, i.e. entirely in the actual 2-torsion X[2].

Let H_d count the second type, T_d the third, C_d all original cycles. Write g=gcd(N,2) and Z(k)=U_g(k) to retain the pointwise-fixed part, since X[2] is isomorphic as an A-module to (Z/g)^2. Then
V_N(k)-Z(k)=sum_{s|k, k/s odd} 2s H_(2s).
Odd-divisor Möbius inversion gives

    H_(2s) = [sum_{e|s, e odd} mu(e)(V_N(s/e)-Z(s/e))]/(2s).

Ordinary Möbius inversion gives C_d and T_d from U_N,U_g respectively. H_d=0 for odd d. The number of PAIRS of opposite d-cycles is (C_d-H_d-T_d)/2.

On the antipodal quotient X/{±1}, the number of d-cycles is exactly
    T_d + (C_d-H_d-T_d)/2 + H_(2d).
The plus and minus eigenspaces of charge conjugation in C[X] give this even cycle index and its signed companion. A paired d-cycle contributes x^d-1 to each characteristic polynomial. A half-turn 2d-cycle contributes x^d-1 to the even polynomial, x^d+1 to the odd polynomial. A pointwise-fixed d-cycle contributes only x^d-1 to the even polynomial. Equivalently the even and odd traces are (U_N(k)±V_N(k))/2. These formulas recover the full signed characteristic polynomials at every modulus, including even N or zero, primitive and nonprimitive vectors. The factor 5 still comes from the actual discriminant matrix, not from a numerical analogy with a pentagon.

The quotient permutation order is the FIRST k with A^k≡I OR -I mod N. Indeed if each x maps to ±x with potentially different signs, test e1,e2,e1+e2: the two coordinate signs must be equal mod N (N<=2 automatic). Conversely either global sign suffices. General central roots of unity λI over composite rings need not be ±I and do not automatically disappear.

## 3. Exact odd-modulus half-return synchronization

There is a stronger statement for ANY B in SL2(Z/N) with odd N, not just the cat map. For a nonzero point x mod an odd prime power, of ordinary B-period d, its sign-quotient period is d/2 iff d is even; otherwise d.

Proof: divide out the common p-power of the two coordinates, reducing to a primitive vector mod p^r. If d even, M=B^(d/2) satisfies M²x=x but Mx!=x. Mod p the primitive vector is nonzero, so M²-I has nontrivial kernel and M has eigenvalue ±1. Since det M=1, both eigenvalues have that same sign. If +1, M+I is invertible over the local ring, implying Mx=x, contradiction. Thus sign -1 and M-I invertible, implying Mx=-x. Odd d cannot have a nontrivial half-turn, and a nonzero point over an odd modulus is not equal to its negative.

Now combine primary components of an odd N by CRT. Let d_p be the ordinary period of each NONZERO primary component, d=lcm d_p. Negative return on that component requires an odd multiple of d_p/2. Consequently the global sign-quotient period is d/2 precisely when all active d_p have one common POSITIVE 2-adic valuation, and d otherwise. A zero component imposes no condition. This is a strict synchronization gate: two even local periods may each halve but not halve jointly. For example N=15 has local A orders 4 (mod3) and 10 (mod5), so a point with those two periods retains order 20 after the global antipodal quotient, despite both local sign quotients halving. Mixed prime components cannot have their signs forgotten independently.

## 4. Replay and scope

Exact cycle census by literal A permutation, N=2..100: 338,349 point visits, 1,452 divisor-level checks for U,V,2-torsion, odd-Möbius half-turn and quotient cycle formulas. Separately 166,649 pointwise CRT checks over every odd N<=99 verified the equal-positive-valuation gate, using literal orbit traversal in each primary component. All passed. Proof is independently all-order; no equivalence asserted for arbitrary MTCs, not an HYP-9372 solution or a Collatz/Chan-Pak theorem.

Three fresh archive lenses:
- [ternary antipodal quotient rows](https://github.com/eliottcassidy2000/math/commit/237932d50be50f8818de1d959de1d3cd497b8218) distinguishes physical merging from deleting diagonals: our actual 2-torsion mark is indispensable.
- [signed shift Smith seam](https://github.com/eliottcassidy2000/math/commit/577a307933acf7759b24c8d7d44a99b78be37afe) shows the sign product around a permutation cycle changes x^d−1 to x^d+1.
- [mixed CRT period profiles](https://github.com/eliottcassidy2000/math/commit/9e879898fb7ab002b461fbc2054037918f20b43e) retains order profiles before a scalar lcm; here exact synchronization is determined by their dyadic orders. 
This develops Weil's S55 Smith theorem and the earlier hyperbolic partial-Fourier permutation model, preserving labels rather than reading only the trace or Pisano period. The immediate next question is the 2-primary local gate for general determinant-one matrices, where M±I need not be invertible and actual mod-2 torsion must be retained.
