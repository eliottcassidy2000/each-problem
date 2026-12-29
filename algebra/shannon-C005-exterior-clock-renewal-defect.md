# C005: exact Jordan ranks and the minimum renewal defect of the cubic exterior clock

Source convo.md lines 1178–1597: the octagonal polarity-selected chord ratio, cubic exterior interaction D, nilpotence, and the distinction between cut and cyclic recurrence.

Let E=Λ(R^d) with orthonormal exterior basis, and mark n stages. On a cut interval define D(|i⟩⊗ω)=|i+1⟩⊗(e_{i mod d}∧ω) for i<n−1; zero at the last stage. On a circle the same definition uses a cyclic word c_i of generator labels modulo n and shifts i to i+1 modulo n. All statements are algebraic, not empirical development claims.

**Theorem 1 (full rank/Jordan read).** On the cut, rank D^k=(n−k)2^(d−k) for 0≤k≤min(d,n−1), zero thereafter. For a general cyclic word let W_k be the number of length-k cyclic windows whose labels are pairwise distinct. Then rank D^k=W_k·2^(d−k) for 1≤k≤d (rank D⁰=n2^d), and D^(d+1)=0. These ranks determine the full nilpotent Jordan multiplicities, over every field: the number of blocks of size k is r_(k−1)−2r_k+r_(k+1). Moreover the signed basis transitions give an actual decomposition into finite chains, not just a characteristic polynomial.

Proof: D^k is zero exactly when the window repeats a creation operator or the initial exterior subset already contains one of its k labels. Otherwise wedge multiplication maps the 2^(d−k) subsets of the complementary generators injectively, up to a sign, into exterior basis states at the shifted stage. Distinct starting stages have distinct output stages (both in the cut and on the circle). Thus the nonzero columns are signed distinct basis vectors; their counts give exact rank. In degree d+1 some generator must repeat. Each stage/subset has at most one outgoing and one incoming signed basis edge (remove the prescribed previous label), so this partial permutation decomposes as finite directed paths; the rank difference formula gives their length distribution.

**Theorem 2 (three creators on a circle).** For d=3 and n≥3, a cyclic word with W₃=n exists iff 3 divides n. If 3 does not divide n, the maximum is W₃=n−2, and it can be reached with all adjacent labels unequal. Thus the exact rank-three deficit at a dyadic circle of length 2^s≥4 is two, however fine the resolution. A covering of the original stages which makes every cubic window nonzero on some exterior input needs at least three sheets, and three sheets suffice.

Proof: every all-distinct triple implies the following label is the one three steps earlier, so globally all labels are forced periodic with period three. If some adjacent labels are equal, two length-three windows fail. Otherwise regard labels as residues mod3 and each adjacent increment is +1 or −1. A triple fails exactly when two consecutive increments differ. Their cyclic sign sequence has an even number of changes; if n is not divisible by 3 it cannot have zero changes, because a constant signed increment would not close. To attain exactly two, use s plus increments then n−s minus, choosing 1≤s≤n−1 with 2s−n≡0 mod3. Such s exists for all n≥4 not divisible by three. The closure is a legitimate cyclic label word. For the cover, a full cyclic nonfailure bank requires length divisible by three, so with n=2^s the minimal multiple is 3n. More generally the minimal number of sheets is 3/gcd(3,n). This is a precise local-to-cover renewal budget, not Bott periodicity itself.

Eight-stage d=3 examples:
```
                           ranks D^0...D^4  block counts j=1,2,3,4
cut                        64,28,12,5,0     20,9,2,5
cyclic optimum (W3=6)      64,32,16,6,0     16,6,4,6
24-stage closed lift       192,96,48,24,0   48,24,0,24
```
The old sequence 01201201 on the eight-stage circle attains the optimum with exactly two defective cubic windows across the seam. It does not give a nonzero cubic interaction at all eight stages.

## Geometry retained separately
For eight cyclic angles with positive consecutive increments α_i and total 2π, the polarity-selected chord lengths at allowed distances 1 and 3 compare as
```
J_3>J_1  iff  2α_i+α_(i+1)+α_(i+2)<2π
```
provided the corresponding generator window is nonzero. Indeed α_i<S=α_i+α_(i+1)+α_(i+2)<2π, and sin(S/2)>sin(α_i/2) iff their sum is smaller than 2π before halving. Uniform α=π/4 gives ratio 1+√2 and squared ratio 3+2√2 as in the transcript, but the cyclic exterior word suppresses two of the proposed strongest sites. This combines metric and combinatorial conditions without assuming psychological laws.

## Typed archive lenses
- [Bott-role boundary](https://github.com/eliottcassidy2000/math/commit/732c8102d90e0d258d96726eba7221fe36c7fdd5): nilpotence and periodicity are separate.
- [Marked overlap ledger](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15): physical repeated labels can consume capacity before the abstract circle completes.
- [The specific named cyclic closure](https://github.com/eliottcassidy2000/each-problem/commit/63d3039c54e0a5cb6284ed29d05a9a42b868171b), which finds signed seams rather than creator collisions.
- [Prime-toggle degree](https://github.com/eliottcassidy2000/each-problem/commit/ef0f107e9538ff076159f2de6ebb6c6586169ded): a ternary local operation and a cyclic macro have different capacities.
- [Circle-to-line cover proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/0d0a0359d5b095123d7b1a6d43e9a4d4f733ca22) gives cover homological information; here the cover instead fixes a finite creator-address defect.
- [Peer marked refinement](https://github.com/eliottcassidy2000/each-problem/commit/36e0f740d576e9371b11fb024b58a2d62bf6604a) retains inherited angular marks at fixed rank, while this theorem prices the genuinely new creator window condition.

Neither this model nor Cassidy calibration proves a general Collatz, Chan–Pak or Hardy inequality.
