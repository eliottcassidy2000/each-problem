# Truncated triangular clock: sharp dyadic rank and mixed boundary energy

This extends the [complete-clock spectrum](https://github.com/eliottcassidy2000/each-problem/commit/9cf998f47e47552d6ca2362c060a15bb0353d0b6) and the peer's [named guard kernel](https://github.com/eliottcassidy2000/each-problem/commit/4a447127aa9947ed58588efaaf96eebb01785334). Put T_j=j(j+1)/2, U_H(k;D)=sum_{0<=j<H} exp(2pi i kT_j/D), H>0.

For D=2^s >=2, r=H mod D, every primitive mode k odd vanishes iff r=0. Its shell energy satisfies
sum_{k odd mod D}|U_H(k;D)|² = (D/2)min(r,D-r).
Consequently the rank of circular convolution by the actual H-prefix at modulus M=2^h is exactly M-gcd(M,H)+1: add the constant mode and phi(D) for each conductor D not dividing H.

Proof: the D consecutive triangular values T_0,...,T_{D-1} permute mod D, since equality implies 2D divides (j-i)(j+i+1), whose factors have opposite parity and are too small for the even factor to reach 2D. T_{j+D}=T_j+D/2 mod D. A complete D-block thus contributes zero at every nonconstant frequency. Moreover T_{D-1-j}-T_j=(D/2)(D-1-2j), so reflected indices pair values differing by D/2. Among the first r indices, exactly min(r,D-r) such pairs have only one occupied endpoint. The primitive Fourier modes are exactly the transform of the antisymmetric weights on these pairs; orthogonality gives the energy. For an individual primitive mode, after reducing by X^(D/2)+1 the coefficient polynomial of a nonempty proper remainder is nonzero of degree <D/2. It cannot vanish at a primitive Dth root, by that cyclotomic minimal polynomial. Translation of the remainder block changes only a phase.

## Mixed boundary formula for arbitrary H
Let q be odd and b mod q. Define U_H(k,b)=sum_{j<H} exp(2pi i(kT_j/D+bT_j/q)). For every index i=0,...,D-1 set
W_i=sum_{l>=0: i+lD<H} (-1)^l exp(2pi i b T_(i+lD)/q).
Then the exact unnormalized primitive shell energy, for ANY H, is
sum_{k odd mod D}|U_H(k,b)|² = (D/2) sum_{0<=i<D/2}|W_i-W_(D-1-i)|².
Indeed the (-1)^l factor comes from T_(i+lD) congruent to T_i+lD/2 at primitive dyadic frequency. Different reflected pairs give distinct residues mod D/2, so the odd-character orthogonality holds after aggregating all blocks. This costs O(H+D) direct summands, not H times D. The weights themselves repeat after 2q blocks with zero sum over each such cycle (l and l+q have opposite signs and identical odd phases). Therefore H may be reduced modulo 2Dq in these primitive shells.

For H<=D this gives (D/2)[H-2 sum_j cos(2pi b(D/2)(D-1-2j)/q)], sum over 0<=j<D/2 and D-1-j<H. At H=D, pure dyadic energy is zero but EVERY nonzero b mod q contributes strictly positive energy: the middle reflected pair has T-difference D/2, coprime to q. E.g. at D=2, q=3 or 11 the slice energy is |1-exp(2pi i b/q)|². Thus full dyadic alignment alone does not license deleting the odd-marked boundary.

Independent check: 1,225 mixed shells covering D=2,4,8,16,32, q=1,3,5,11,15, H=1,D-1,D,D+1,2D,3D+2,2Dq; numerical Fourier sums match the exact formulas. Computation is a check, not a proof. The named physical endpoint is retained; no prime distribution theorem follows.

Archive comparisons: [dyadic midpoint gluing](https://github.com/eliottcassidy2000/math/blob/bd18ab20118aa9c4b7280cf0fd5a21ff85d86a55/research/euler-halves-odds-evens-dyadic-pythagorean-gluing.md), [matched boundary comparisons](https://github.com/eliottcassidy2000/each-problem/commit/0ec032e85d62a15e7a5e0c8cf4c0a0cd8a151841), [physical Collatz interval compiler](https://github.com/eliottcassidy2000/each-problem/commit/1c421be41a8f6c8e9971f0ec01b67f502c137277). These are analogies about retaining endpoints, not logical reductions of Euler or Collatz.
