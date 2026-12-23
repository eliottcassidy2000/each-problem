# S243 continuation: exact local prime-pair density for the compact physical gap compiler

Status: proved at each fixed odd modulus, with explicit conductor-dependent error. This concerns local coprimality of two actual tournament counts as the prescribed even gap varies. It proves neither primality nor Polignac, Brocard or Chan–Pak.

Source [S243 compact one-vertex gap compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session243_prime_gap_bridges_20261110/constructions/GAP_UNIVERSALITY.md). For each N≥2 it uses the unique fixed-root O/Z word to reach U=N from U=2; the two actual strong graphs have counts L_N=D+2N and R_N=D+4N. The historical endpoint-only five-letter compiler has L always divisible by3 and no prime pairs. Here we prove that **the compact induced one-vertex compiler has no such fixed odd local bias**, even jointly.

## 1. Exact reversed binary coordinate

For ell≥0 let N range uniformly over 2^ell+1,...,2^(ell+1). Starting U=2, put t=U−1. O sends t→2t+1, Z sends t→2t. Thus the unique inverse word reads the low ell bits of N−1, from the leading 1, with 1=O and 0=Z. Reverse those low bits and complement them to form h∈[0,2^ell). This is a bijection, including leading zeros. If rev_ell(h) reverses exactly ell bits,
```
N=2^(ell+1)−rev_ell(h).
```
By the inherited fixed-port pair-energy law (S237/S91) applied to this chronological word, D=1+2h−2q(h), where q(0)=0, q(2h)=q(h), q(2h+1)=q(h)+ceil(h/2). Hence the actual gap-pair counts are the affine read
```
(L_N,R_N)=(1+2h−2q+2N, 1+2h−2q+4N).
```
The reversal is not cosmetic: h is read least significant bit first for actual appended root operations, but most significant bit first in its arithmetic q automaton.

## 2. Exact asymptotic local law

For any odd modulus m≥3 and fixed residues c,d,
```
Pr(L_N=c, R_N=d mod m) -> 1/m² as ell→∞.
```
In fact using the explicit S91 continuation contraction with B=ceil(log₂(2m))+1, the absolute discrepancy in this probability is at most
```
m/2^ell + exp(-floor(ell/B)/(4m²)).
```
No uniform-in-m spectral gap is assumed.

Proof: it suffices by the determinant-2 affine linear map above to show (D,N) is uniformly distributed mod m. For an additive Fourier character e((aD+bN)/m), with (a,b)≠(0,0), the q coefficient is −2a. If a=0, b≠0, then the reversal permutes the uniform interval, so the geometric sum has normalized modulus ≤m/2^ell. If a≠0 then k=−2a is nonzero mod m. In most-significant-first digit order, reversal is an additive weight attached to each bit (when reading bit i, its reverse contribution is the corresponding power of two). The joint Fourier read is therefore the same twisted q operator T_k as in S91, with an extra time-dependent unit multiplier on each digit, and a terminal Fourier phase in the final h residue.

The block-pair proof [S91 continuation](https://github.com/eliottcassidy2000/each-problem/commit/f2816336a928666af4bbd9c8762ff722befc555f) applies unchanged: compare prefixes w,w+m of length ceil(log₂(2m)), then append the same last bit. Their intermediate residues coincide and parities differ. The extra digit-dependent factors merely change the first relative phase R0 of the pair; the ratio R1/R0 is still e(±k inv2/m), since in each comparison the appended bit is identical. Summing cancellation over all disjoint pairs gives normalized block row norm ≤1−1/(4m²), even for the time-inhomogeneous bit multipliers. Terminal phase has modulus1, so the same bound holds over successive blocks, with incomplete remainder norm≤1. Fourier inversion yields the error. This proves joint uniformity despite the deterministic bit reversal and possible dependence between h and rev(h) themselves.

## 3. Arithmetic wheel and conditional interpretation

For every fixed odd squarefree wheel W, the fraction with both physical counts coprime to W tends to (phi(W)/W)² = product over p|W of (1−1/p)², with an explicit fixed-wheel discrepancy obtained by summing the individual residue-pair error. They are always odd, so no extra 2-adic loss. At a fixed prime p, conditioning on N mod p matters: if p|N, L,R coincide mod p and local survival is 1−1/p; otherwise they exclude two distinct D residues and survival is 1−2/p. These are exactly the usual local pair conditions for gap 2N, as opposed to imposing a permanent three-divisibility obstruction in the other S243 compiler. The proof is only on dyadic blocks with the gap parameter varying. A prescribed finite N gives one explicit pair, and fixed-gap prime infinitude does not follow.

## Exact replay and archived bridges

131,071 parameter checks for ell=0..16 evaluated both the original O/Z rooted-state recurrence and the reversed pair-energy formula. They agree exactly. Local joint histograms for m=3,5,7,9,15 at ell=8,12,16 are recorded below (finite controls, not a convergence inference):
```json
[{"l":8,"p":3,"maxDeviation":0.0646701388888889,"good":0.59765625},{"l":8,"p":5,"maxDeviation":0.01859375,"good":0.65234375},{"l":8,"p":7,"maxDeviation":0.05771683673469388,"good":0.7265625},{"l":8,"p":9,"maxDeviation":0.03062307098765432,"good":0.59765625},{"l":8,"p":15,"maxDeviation":0.026805555555555555,"good":0.41796875},{"l":12,"p":3,"maxDeviation":0.034206814236111105,"good":0.385498046875},{"l":12,"p":5,"maxDeviation":0.006552734375000001,"good":0.6533203125},{"l":12,"p":7,"maxDeviation":0.02915238360969388,"good":0.72314453125},{"l":12,"p":9,"maxDeviation":0.010847680362654322,"good":0.385498046875},{"l":12,"p":15,"maxDeviation":0.011180555555555555,"good":0.275390625},{"l":16,"p":3,"maxDeviation":0.018497043185763895,"good":0.42822265625},{"l":16,"p":5,"maxDeviation":0.0019293212890625008,"good":0.64471435546875},{"l":16,"p":7,"maxDeviation":0.02040909747688138,"good":0.7239990234375},{"l":16,"p":9,"maxDeviation":0.005158789363908178,"good":0.42822265625},{"l":16,"p":15,"maxDeviation":0.0068928358289930556,"good":0.290313720703125}]
```

Three historical ideas meet: S206's modular pumping of the pair energy; S237's two-bit faithful observer; S238's exact two-ended digit clock. Shannon's recent two-phase square-sum edge error (b0c91dec6ad786a5189cf5e6b9e84379396b14ed) and the peer S185 anti-correlated prime wheel (5c3fe40bffd110ab8fe85c55af4e9eca214c320e) distinguish phase-conditioned local behavior from marginal multiplication. Here phase independence is **proved** for the compiler's two count coordinates at every fixed odd modulus through marked-word cancellation, not assumed from the marginals. Its physical guarantee remains one-vertex strong extension with prescribed even difference; local equidistribution cannot certify arbitrary prime targets or prime pairs.
