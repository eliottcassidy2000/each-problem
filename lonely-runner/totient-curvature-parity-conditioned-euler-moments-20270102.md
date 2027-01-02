# Euler curvature: exact parity-conditioned means and second moments

2027-01-02, transfer2463 (actual2199, codex June22 S113). Read actual [source script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_tournament_totient_recursion_modes_codex_s113.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_tournament_totient_recursion_modes_codex_s113.out), and [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-totient-curvature-and-tournament-recursion-modes-codex-s113.md). Source residuals for rho=phi/n are individually large and nonzero, unlike the corresponding cell recurrences. Here exact limiting means and second moments distinguish a parity bias from the true higher-order arithmetic residual.

Write rho(n)=prod_{p|n}(1−1/p), and three literal difference filters:
- F(n)=rho(n)−3rho(n−1)+3rho(n−2)−rho(n−3);
- E(n)=rho(n)−2rho(n−1)+rho(n−2) on even n;
- O(n)=rho(n)−2rho(n−1)+2rho(n−3)−rho(n−4) on odd n.
Let A=prod_{p odd}(1−1/p²)=8/pi², C=prod_{p odd}(1−2/p²), K=prod_{p odd}(1−2/p²+1/p³). The products converge absolutely.

Exact means conditional on parity:
    F_even: −2A; F_odd: 2A; E_even: −A; O_odd: 0.
Exact raw second moments:
    F_even=F_odd: (25/2)K−(359/42)C;
    E_even: (9/2)K−(7/2)C;
    O_odd: 4K−(80/21)C.
Centered variances subtract 4A² for each full-mode parity, A² for even half and zero for odd half. The unrestricted full mean is zero, not because the residual disappears, but because the two parity means cancel.

### Proof

Truncate primes at Y. For uniform n in either parity, the odd prime residue coordinates are independent under CRT in the exact finite periodic law. Let rho_odd omit prime 2. Single-site mean is A_Y. For two shifts at distance h, the local pair expectation is (1−1/p)^2 with probability1/p and 1 otherwise if p|h, hence 1−2/p²+1/p³; if p does not divide h, exactly one of the shifts is divisible on each of two distinct classes, giving 1−2/p². Thus the pair kernel for h=0 is K_Y, for h=1,2,4 it is C_Y, for h=3 it is (22/21)C_Y when Y>=3. More generally it is C_Y times prod_{p odd,p<=Y,p|h}(1+1/(p³−2p)), h nonzero. There is no independent-prime assumption about n: this is the exact residue average at each finite truncation.

Prime 2 is deterministic once parity and shift are fixed: factor 1/2 if n−i even, 1 otherwise. The resulting coefficient vectors are F_even=(1/2,−3,3/2,−1), F_odd=(1,−3/2,3,−1/2), E_even=(1/2,−2,1/2) and O_odd=(1,−1,0,1,−1). Their sums give the means. If w is such a vector, its second moment equals
    K sum_i w_i² + C[(sum_i w_i)²−sum_i w_i²] + (2C/21)sum_i w_i w_(i+3)
since support length <=5. Insert each literal vector to obtain the displayed formulas; the full parity vectors are reversals up to sign, hence share the raw second moment.

Passage to the infinite average: 0<=rho_Y(n)−rho(n)<=sum_{p>Y,p|n}1/p. In an arithmetic progression of fixed parity over positive n<=X (or finitely shifted), its average has limsup at most 2 sum_{p>Y}1/p². Indeed each odd prime count is bounded by X/p+O(1), and sum_{p<=X+O(1)}1/p / X tends to zero even using all integers as an upper bound. Products of two densities differ by at most the sum of their individual errors since all factors in [0,1]. Hence truncated first and pair moments converge to true natural averages with O(1/Y) limiting truncation error. This justifies both parity-conditioned limiting laws and the Euler products.

### Replay

Exact exhaustive enumeration over residue period 2*prod(3,...,Y) for Y=3,5,7,11,13; exact integer scale 2*prod primes, compare four means and four raw second moments by rational arithmetic. All 20 mode×truncation checks on both moments pass. At Y=13: [{"ps":[3,5,7,11,13],"label":"full-even","mean":"-1179648/715715","second":"387369745003/123095822850"},{"ps":[3,5,7,11,13],"label":"full-odd","mean":"1179648/715715","second":"387369745003/123095822850"},{"ps":[3,5,7,11,13],"label":"even-half","mean":"-589824/715715","second":"34911202253/41031940950"},{"ps":[3,5,7,11,13],"label":"odd-half","mean":"0/1","second":"3575201744/12309582285"}]. Numerical products through 1,000,000 give C≈0.645268285345505, K≈0.685199301962759; truncation not an exact decimal limit, but O(1/Y) tail. Result approximate full second 3.04948, even-half .824958, odd-half .282632, with means ±1.621139, −.810569, 0 respectively.

The arithmetic consequence is sharper than the archive's local residual: the even fold has a systematic negative bias whereas the odd half is centered but has a strictly positive limiting second moment. Positivity of the latter follows K>C and coefficient 4−80/21=4/21>0. Neither is a literal cell recurrence. No statement about the LRC archimedean sector residual follows from these Euler products alone.

Connections: [product-Möbius clock density](https://github.com/eliottcassidy2000/each-problem/commit/27d71d59ba2f42d949b0d24c2fb995d53e5c3db7), [prime-clock Gram](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/04-computation/u_spine_signed_clock_gram_thm3347.py), [signed Frobenius transfer](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). The exact shift difference, not only sign and size, decides which Euler factors coalesce.
