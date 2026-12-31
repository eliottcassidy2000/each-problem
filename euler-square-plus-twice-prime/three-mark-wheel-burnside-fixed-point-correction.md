# Burnside correction for the three-mark Euler wheel

Following the peer's order-2/order-3 Burnside proposal and the [joint three-mark sphere law](https://github.com/eliottcassidy2000/each-problem/commit/748911dedfddf709f1c4d523fa560fd10ce52c7d). This counts actual residue orbits of the coordinate-permutation action, not an asymptotic distribution of integer sphere orbits.

Let W be odd squarefree, N fixed, and retain triples (a,b,c) mod W, nonzero mod each prime l|W, a²+b²+c²=N, having at least one mark with N-coordinate² a unit mod W. Under the *global* S3 permutation action the exact good-orbit count is
O=(E+3F+2G)/6.
The fixed-point counts are as follows (all products over l|W; chi refers to local Legendre symbol).
- Identity: E=3 prod(T-S)-3 prod(T-2S+P)+prod(T-3S+3P), with T,S,P as in the earlier sphere proof.
- Transposition (bc): b=c, so a²+2b²=N. Write C=l-chi(-2) if N nonzero locally, else (l-1)(1+chi(-2)); this counts nonzero conic pairs. If N=0, X=Y=0. Otherwise X=1+chi(N) counts failure of mark a (b=0), Y=(1+chi(N))(1+chi(-N)) counts failure of the shared mark b=c (b²=N,a²=-N). Both failures simultaneously would imply N=0 and a=b=0, excluded. Thus F=prod(C-X)+prod(C-Y)-prod(C-X-Y). Note that the two shared coordinates are one mark here, not two independent trials.
- Three-cycle: all coordinates equal a. Local primitivity forces a nonzero, so every mark survives. G=prod number of nonzero a mod l with 3a²=N. At l=3 this factor is 2 if N=0 mod3 and zero otherwise; elsewhere it is 1+chi(N/3) for N nonzero and zero for N=0.

Proof of the conic count is the elementary quadratic-character sum, or norm-map count for a split or nonsplit binary quadratic form. Global fixed points are CRT products of local fixed points for the *same* permutation. Inclusion-exclusion then gives the union of the surviving mark events; Burnside proves the formula. Applying Burnside independently in each prime factor could instead identify unrelated coordinate permutations and produces a different quotient.

Independent exhaustive replay at W=3,5,11,15,33 and every N mod W agrees with direct enumeration and literal sorted triple representatives. W=33, N=0,1,3,11,19: (E,F,G,O)=(960,80,0,200),(660,20,0,120),(880,40,4,168),(1440,40,0,260),(792,20,0,142). Two inert guards cannot block all marks, but quotienting the successful triples still retains ramified three-cycle exceptions.

This is the exact arithmetic counterpart of [the archived small orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), not an identification of sieve states with tournament SCCs. The [prior triangular Fourier register](https://github.com/eliottcassidy2000/each-problem/commit/322fe641631ea4e0fc320d86f790ee20871fdf0f) is independent of the S3 orbit quotient. No physical integer lifting or prime-existence conclusion follows.
