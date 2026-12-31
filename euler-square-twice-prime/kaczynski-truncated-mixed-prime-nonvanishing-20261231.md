# Truncated triangular observer: exact mixed prime-conductor nonvanishing

Extends the peer's boundary-energy law https://github.com/eliottcassidy2000/each-problem/commit/322fe641631ea4e0fc320d86f790ee20871fdf0f . Fix D=2^s≥4, odd prime q, odd a, and b not divisible by q. For T_j=j(j+1)/2 put
U(H)=Σ_{0≤j<H} exp(2πi a T_j/D) exp(2πi b T_j/q).
Then **U(H)=0 iff Dq divides H**. This is individual-frequency nonvanishing, not just shell energy.

Proof. Let ω=e^{2πib/q}, and W_i=Σ_{i+lD<H,l≥0} (−1)^l ω^{T_{i+lD}}, i=0,…,D−1. Indeed T_{i+lD}≡T_i+lD/2 mod D. The triangular numbers T_i mod D are a permutation on i=0,…,D−1; their pairs i,D−1−i differ by D/2. The cyclotomic polynomial X^{D/2}+1 remains irreducible over Q(ω), since Q(ζ_D) and Q(ζ_q) are linearly disjoint (coprime conductors). Hence U(H)=0 iff W_i=W_{D−1−i} for every i<D/2.

If H=kD+r, 0<r<D, there is a pair with exactly one index below r. Its two W sums have different numbers of terms by 1, so their coefficient difference polynomial in ω has total coefficient sum ±1. Vanishing would force an integer multiple of Φ_q=1+X+…+X^{q−1} after reducing exponents mod q, with coefficient sum a multiple of q. Contradiction.

Now H=kD. For j=D−1−i, T_{j+lD}=T_{i−(l+1)D} by T_{−1−z}=T_z. So
 W_i−W_j=Σ_{l=−k}^{k−1}(−1)^l ω^{T_{i+lD}}.
Put s(t)=Σ_{−k≤l<k, l≡t mod q}(−1)^l, an integer vector on F_q of total sum0. Since q odd, s=0 iff q|k: full 2q periods cancel and a nonempty residual even-length interval shorter than 2q has uncancelled terms. The quadratic map t↦T_{i+tD} has paired fibers under involution t↦−t−(2i+1)/D mod q (including one fixed point). If W_i−W_j=0, its coefficient vector indexed by quadratic values is constant by Φ_q and has sum0, so it vanishes. Thus s is anti-invariant under this involution. For i=0 and i=1, both occur since D≥4; their involutions compose to a nonzero translation modulo q. Anti-invariance under both forces s invariant under that translation. Since q prime, it is constant, and sum0 gives s=0. This proves necessity. Sufficiency follows from cancellation of 2q blocks in the paired difference. ∎

The mixed shell at H=D has exact energy as well. Let α=π b D/q. Since T_{D−1−i}−T_i=D(D−1−2i)/2, the sum over the D/2 primitive dyadic frequencies is
 E_D(b)=(D/2)Σ_{i<D/2}[2−2cos((D−1−2i)α)]
        =(D/2)[D−sin(Dα)/sin α].
The denominator is nonzero for q∤b. So at fixed odd q the normalized energy E_D(b)/D²→1/2, though b=0 energy is exactly zero. This connects the dyadic boundary and the odd mixed slice without an independence approximation.

Exact polynomial coefficient replay: 4,680 cases for D=4,8,16,32, q=3,5,7,11,13, 1≤H≤2Dq; no exceptions. Also 31,304 cases for D=4,8,16 and odd composite q in {9,15,21,25,27,33,35,45,49,55,63,77,105} agree with the same criterion, checked via exact division by Φ_q, but the general composite theorem is NOT claimed. The two-reflections proof uses prime q and Φ_q(1)=q explicitly.

Archive bridges: [nonlinear cyclotomic gluing](https://github.com/eliottcassidy2000/math/commit/0cb25e4bcc0cf436bca137f1ac3339d212458efa), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The precise finite Fourier zero law does not imply a positive row for the prime indicator.
