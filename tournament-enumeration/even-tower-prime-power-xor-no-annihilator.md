# The normalized even tournament-count tape has no nontrivial finite XOR annihilator
2026-12-28 · convo corpus C051, lines 20001–20400 · A000568 / Gilbreath / Rule 90

The source gives the low-bit theorem for the even tournament tower U_(2j)=t_(2j)/2^j, namely U_(2j)≡phi(2j)/2 mod2, so (for j≥2) its low bit b_j is 1 exactly at j=2 and the prime powers p^a with p≡3 mod4. The odd tower instead has constant first bit and alternating second bit. We use the [archived even-cycle sector theorem](https://github.com/eliottcassidy2000/math/blob/main/research/euclid-a000568-every-even-cycle-sector-first-two-bits.md) as input. This is the normalized tournament-count tape, not the prime-gap or Gilbreath tape itself.

## Theorem: isolated finite stencil witnesses
Given any finite nonempty set D of distinct integral offsets and any marked d0∈D, there are infinitely many j with
b_(j+d0)=1 and b_(j+d)=0 for all d∈D−{d0}.
There are also infinitely many j with all those sites zero. In particular every nonzero Laurent polynomial P over F2 in the shift S satisfies:
- P(S)b has infinitely many 1s and infinitely many 0s;
- no two different finite Laurent filters give eventually equal outputs;
- no nonzero filter output is eventually periodic.

Proof. For every unmarked d choose two distinct odd primes q_d,r_d not dividing d−d0, with all selected primes fresh and pairwise distinct. Impose j+d≡0 mod q_d r_d and j+d0≡3 mod4. CRT yields one progression modulo L=4∏q_dr_d. Within it, j+d0 is coprime to L, because its residue modulo q_d or r_d equals d0−d, and its residue mod4 is 3. Dirichlet's theorem gives infinitely many j+d0 prime in that progression. Each other j+d is divisible by two distinct primes, so for sufficiently large j cannot equal 2 or any prime power. Thus the desired unique-one pattern occurs literally. For all zeros, impose two fresh prime factors on every site via CRT, without the prime condition. All sites can be made positive and beyond the exceptional starting index.

For P≠0 choose any d0 in its nonempty support and apply the unique-one result; apply the all-zero result as well. If two polynomial filters differed and had equal outputs eventually, their nonzero difference would annihilate b eventually; contradiction. Finally if P(S)b were eventually periodic of period q≥1 then (1+S^q)P(S)b would be eventually zero. The Laurent polynomial ring over F2 is an integral domain and its product is nonzero, contradiction.

## Literal application to Rule 90, not a randomness claim
For the one-sided difference convention D=1+S, time-t row is D^t b. Its finite support consists of indices k with binom(t,k) odd, by Lucas; it has 2^popcount(t) sites. Every time row has infinitely many alternating observations (both letters occur infinitely often), and any two distinct times disagree at infinitely many indices by filter injectivity. No row is eventually periodic in space, including after restriction to a translate. For the symmetric update S+S^(-1) the same proof applies.

More strongly, for any finite observation window W and a finite filter P, the output on that window can reproduce exactly the translated single-impulse response of P whenever the input impulse occurs in the finite union of sites inspected by W: apply the unique-one result to this union. An all-zero output window can be arbitrarily long. This does not realize arbitrary multi-one input patterns, which could require unresolved simultaneity of primes. It is not a normality or stochastic independence theorem.

By the prime number theorem in arithmetic progressions the constructed single-impulse witness count is asymptotically at least a positive constant (depending on the explicit CRT modulus) times X/log X among j≤X; every nonzero filter's output-one count is also O(|supp P| X/log X) by the ordinary prime-power count. Thus for each fixed nonzero finite filter its number of ones on the first X sites is Theta(X/log X), while its normalized density tends to zero. The constants are not uniform in the filter size. The infinitude and nonperiodicity need only Dirichlet; the quantitative comparison invokes the classical PNT in AP.

## Contrast and archived structure
On the odd tower, the first two bits are respectively constant and period two; the same difference filter annihilates them after one and two steps. On the even tower, no finite polynomial can annihilate the very first bit after any tail. This is an all-order dynamical distinction between the two towers, stronger than just their first-bit formulas. It does not explain the residual coincidences 3,7,57 or establish any identity between normalized tournament counts and the actual consecutive-prime Gilbreath array.

The source's square-sum ternary three-choice compiler and Petersen F4 outside-line product are separate named carriers: collapsing the ternary ordered histories to cumulative scalar products loses their order. Here a finite filter does not lose the ability to distinguish a single named surviving support, despite the sparse global density. The mathematical mechanism is the independent prime-factor ownership at the other finite sites, not the coincidence of any numeric state counts.
