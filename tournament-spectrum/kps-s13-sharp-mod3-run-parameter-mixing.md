# KPS S13: sharp mod-three parameter mixing for O/Z tails

Source: [THM-4888](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4888-finite-oz-banks-mod3-law-involution-rigidity-residue-confinement.md). This refines its residue-resolved intensity question on complete dyadic parameter blocks, not physical output-height blocks.

Let m be uniform on 0,...,2^n-1, r its number of binary 1-runs, b its final bit. Then the joint law (m mod3,r mod3,b) is within O((sqrt(3)/2)^n) in total variation of the uniform law on 18 states, and the rate is sharp up to absolute multiplicative constants. In particular for ANY fixed tail seed whose d is nonzero mod3, H_s(m)=h+Rm-dm²+dr-e b mod3 is uniform with the same upper bound; if d=0 and R!=0 mod3 this also holds. If d=R=0, the exact limit is the two-point parity confinement of THM-4888. No independence across seeds is asserted.

Proof. Append a fair bit from the most significant end. The state updates (a,r,b)→(-a+c,r+c(1-b),c) mod3 in the first two coordinates. Put z=exp(2πi l/3), ω=exp(2πi/3); Fourier component k on a is sent to the -k component with two-state unnormalized matrix
```
A_k = [[1,1],[ω^k z,ω^k]].
```
(The Fourier vector contains amplitudes for final bit 0 and 1.) For k=0 eigenvalues are 1±sqrt(z); l=0 gives 2 and 0, yielding exactly uniform final bit after one step. For l≠0 the largest eigenvalue modulus is sqrt3. For k≠0 the two-step matrix A_k A_-k has trace 2-z and determinant (1-z)^2. If z=1 it has eigenvalues 1,0. Otherwise its discriminant 4z-3z² has modulus sqrt37, so each eigenvalue has modulus at most (sqrt7+37^(1/4))/2 <3. The distinct-eigenvalue matrices are diagonalizable; the normalized two-step bound decays strictly faster than (sqrt3/2)^n. Fourier inversion on the 18-state space proves the upper bound.

For sharpness, the number of binary length-n words with exactly j runs is binom(n+1,2j): choose their start/end boundaries from the n+1 fenceposts. Thus E[z^r]=((1+sqrt z)^(n+1)+(1-sqrt z)^(n+1))/2^(n+1), whose modulus is at least (sqrt3/2)^(n+1)-(1/2)^(n+1) for z=ω. Under uniform r mod3 this expectation vanishes. Since a bounded character's expectation gap is at most twice total variation, the matching lower bound follows. Pushing the joint law through the polynomial residue map H_s gives the stated consequences; no lower bound for any particular seed is required.

The proof uses actual binary parameter words and the source's proven Q(m) congruence. It does not address a physical count interval [X/2,X], multiplicity collisions, the finite-bank positive missing-density conjecture, or Chan–Pak. The exact eigenvalue distinction is related to the S173 triangular phase histograms, S200 dyadic fiber divisibility, and S203 continuation Smith lattice: a named state can retain a slower frequency than a coarse scalar projection.
