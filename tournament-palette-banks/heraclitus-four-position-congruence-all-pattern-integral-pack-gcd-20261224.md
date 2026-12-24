# Marked position congruences: exact four-run classification and all-pattern gcd compiler

24 December 2026. Extends [Hardy's S35c11 marked-position formula](https://github.com/eliottcassidy2000/each-problem/commit/e6c7fd89dceffc2076db7d5a7b2d7377b80c0969) and [signed path OCF valuation](https://github.com/eliottcassidy2000/each-problem/commit/b1ef45cbb485fd9a4728879dc6512282c7994ac3). All boards in this note are tournaments. Let D_J(T) count permutations with forward arc at every position in J⊂[n−1]; put Δ_J=D_J(T)−D_J(transitive). The exact statements below are about this *pointwise named cut*, not an average over all cuts or boards.

## Four marked positions

For |J|=4 let j count adjacent pairs within J; let c3,c5 count directed simple cycles modulo cyclic rotation, and d2 count unordered vertex-disjoint directed-triangle pairs. Then the complete formula is:
```
four consecutive positions:  Δ_J=(n−5)! [(n−3)(n−4)c3+2c5]
two disjoint adjacent wedges: Δ_J=(n−6)! [4 binom(n−3,3)c3+8 d2]
every other pattern: Δ_J=j (n−3)! c3 / 2.
```
The middle case means two maximal runs of length 2, with at least one unmarked separator, hence n>=6. The last case includes j=0; Δ is identically zero then.

Proof: expansion of the four marked forward indicators into skew signs leaves only even-length runs by reversing odd runs. The common adjacent-pair term is j (n−3)! c3/2. On five vertices the signed Hamilton sum is 16−16c3+32c5, directly from the pinned signed OCF (T_1=1,T_2=2,T_3=16), also independently checked for all 2^10 labeled boards. In the consecutive-four case add the difference of this signed sum over all five-subsets, scaled by (n−5)!/16. This adds (n−5)![-binom(n−3,2)c3+2c5], giving the first formula. For two wedges, each ordered pair of disjoint triples contributes (-2+8I_A)(-2+8I_B); subtract the transitive product. Summing gives -32binom(n−3,3)c3+128d2. Multiply by (n−6)!/16 and add the adjacent-pair term, producing the second formula. Other patterns have no surviving full fourth-order term.

### Exact gcd, including every modulus

The gcd over all Δ_J(T) is respectively
```
2(n−5)!,
4(n−6)! gcd(binom(n−3,3),2),
(j/2)(n−3)!.
```
A zero gcd denotes the identically zero case. To prove sharpness (not just divisibility), a single cyclic triple padded by ordinal singletons gives c3=1,c5=d2=0. A one-return five-core (transitive except outermost arc reversed) has exactly one directed 5-cycle, so subtracting a suitable integer multiple of the first founder's evaluation isolates the coefficient 2. Two cyclic triples in ordinal sum give c3=2,d2=1, so subtracting twice the first evaluation isolates the coefficient 8. The respective gcds follow without requiring any tournament whose c3 is zero but c5 positive.

Let s2 be binary digit sum. In the archived modulus 2^(n−5), the universal congruence holds exactly as follows:
- Four consecutive: s2(n−5)<=1.
- Two disjoint wedges: s2(n−6)<=1+1[binom(n−3,3) is even]. Lucas says the binomial is odd exactly if n≡2 mod4.
- Other nonzero j: s2(n−3)<=1+v2(j); j=0 always.
All boundary sizes with legal J are included. The fourth-order price is different for the contiguous and split patterns; a common total j no longer suffices.

## Any number of marks: an integral packing evaluation basis

Let λ range over multisets of odd directed-cycle lengths ≥3, total occupied size S(λ)<=n; include the empty type. Write P_λ(T) for the count of unordered vertex-disjoint cycle packs of that type, cyclic rotations identified. For each nonempty λ build the tournament F_λ by taking an ordinal sum of one-return cores of each specified length (each core transitive except for reversal of the outermost edge), plus n−S(λ) singleton blocks. All cycles lie in a unique core, and every cycle there contains its single reversed arc. Therefore a pack can use at most one cycle per core. A core of size ℓ admits exactly one spanning directed cycle; any other contained cycle is shorter. In particular P_λ(F_λ)=1, P_β(F_λ)=0 if S(β)>S(λ) or equal occupied size but β!=λ. Let F_empty be transitive. Thus the full square evaluation matrix indexed by these explicit tournaments and pack types, ordered by occupied size, is *unit triangular integral*, determinant one. This is stronger than rational independence; it detects the gcd at every prime-power without saturation loss.

For any k=|J|, expand the signed run formula from Hardy's source. For each subset U of J with maximal runs of even lengths 2a_i, let m_i=2a_i+1 be the block vertex sizes. For a fixed physical λ-pack with p named cycles of respective lengths ℓ_j, allocate each of those cycles to one of the labeled run blocks. Only assignments φ with sum of their lengths L_i<=m_i are legal. Write r_i=#assigned cycles, s_i=sum_assigned (ℓ_j−1)/2 and e_i=m_i−L_i. (Cycles with equal lengths are still distinct physical cycles and each has its own assignment; no extra factorial by multiplicity is to be inserted.) For a fixed assignment the number of choices of remaining named block vertices and ordering of all free positions is
```
(n-S(λ))! / product_i e_i!.
```
The source signed OCF on a block of size 2a_i+1 weights its assigned pack by
```
(-1)^(a_i-s_i) 2^(2s_i+r_i) T_(a_i-s_i+1)
```
where T_j are the positive tangent numbers (1,2,16,272,...). Multiply these weights over blocks. Sum over the legal allocations and the even-run subsets U, then divide by 2^k from the indicator expansion. This is a finite explicit coefficient q_λ(J,n) in
```
D_J(T)=sum_λ q_λ P_λ(T).
```
No nonempty pack contributes on U=empty. No allocation to missing slots or overlap of physical cycles is permitted. The coefficients are initially rational from the expansion but necessarily integral: all D_J(F_λ) are integers and the unit-triangular evaluation matrix has an integral inverse. Therefore
```
gcd_T [D_J(T)-D_J(F_empty)] = gcd_(λ!=empty) q_λ.
```
Indeed every difference is an integer combination of the nonempty coefficients, and the triangular evaluation inverse expresses every coefficient as an integer combination of differences. In particular the exact maximum universal congruence modulus for the named pattern reduces to a finite packing-size coefficient calculation, not a census of all tournaments. The valuation of this gcd at any prime is attained by at least one of the explicit F_λ. This does NOT say the complete packing counts of arbitrary tournaments can be recovered from a single D_J, or that the coefficient enumeration is polynomial time. At fixed k only packs whose occupied size is at most 3 floor(k/2) can ever fit in the even-run blocks, regardless of n.

Independent exact checks: all 1024 labeled five-site signed sums agree; 560 literal permutation/pattern comparisons for k=4 on deterministic random boards of orders 5–8 agree with the three formulas (10 boards per order, all four-mark sets). Sharpness and general integral saturation are analytic via the explicit founders, not extrapolated.

Three archive lenses: [row/range dual staircase bases](https://github.com/eliottcassidy2000/math/commit/8ca4adba6fdc2dad65062bbc6e4d0cc36e16fe62) distinguish compression from named basis; [OCF independence crossover](https://github.com/eliottcassidy2000/math/commit/9464ed4a35665920dad0c4536a343dd6aef54b09) makes disjoint cycle packs essential; [complete triangular difference board](https://github.com/eliottcassidy2000/math/commit/cc807f617c0cf2a606085903905a8bf18b7aa369) orders only genuinely available dependencies. Shannon's selective-cut surcharge uses a different restricted carrier; the present gcd applies to the actual pointwise position indicator for arbitrary tournaments.
