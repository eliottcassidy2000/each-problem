# S51: antipodal selector gap invisibility at every finite off-multiple sieve

Named index 2629, receipt 347; [Klein S51/HYP-3762](https://github.com/eliottcassidy2000/math/commit/0a776c7670f632bfc1032e8e0da08cd6deff4a17). The archived three-gap route has two logically separate defects. The count of distinct gaps is |{L+1: L is a positive missing-run length}| plus the indicator of adjacent occupied residues (not always plus one). The sufficient support ≥n−5 remains valid, but is **false as a necessary condition for tightness**: [S48's simultaneous primitive tight duplications](https://github.com/eliottcassidy2000/each-problem/commit/5757f9f6793ba1725ff11df708fd2ba697e0bac6) have arbitrarily large support deficit, even at M=1/n. The actual three-gap conjecture is not refuted by those even, isolated holes.

Here we separate the full n-grid values from the physical continuum, even without using the zero residue.

**Theorem.** Let p be an odd prime, m=(p−1)/2. Let R⊂Z/p be ANY antipodal selector, one of each pair {i,−i} of nonzero residues. Let B be any finite bank of positive denominators not divisible by p. For every η>0 there exist p−1 distinct positive integer speeds S with gcd(S)=1, each residue in R appearing exactly twice, such that:
* every a/p with 1≤a<p has clearance exactly 1/p;
* every a/b with b∈B has clearance zero;
* M(S)>1/2−η.
Thus exact p-grid values, an arbitrarily large off-p-multiple finite sieve, and a fixed 2-to-1 antipodal support do not imply global tightness or a bound on the number of marked circular gap lengths. This theorem does not assert that these p-grid points are local maxima.

**Proof.** Put L=lcm(B). Pick a large odd prime Q coprime to pL with 1/(2Q)<η, and H=(Q−1)/2. Pick one named residue r0∈R. By CRT choose a positive guard A divisible by L, A≡r0 mod p, A≡H mod Q. Then gcd(A,pQ)=1. Choose another speed in any remaining residue slot r with s≡r mod p, s≡H mod Q, s≡1 mod A; CRT again. Choose all other slots independently with their required residues mod p and H mod Q, using arbitrarily large distinct representatives in the same progressions. The first two are coprime, hence the set primitive. The guard kills every bank time. At a/p, no runner is zero and the selector includes one of ±a^{-1}; hence the minimum is exactly 1/p. At 1/Q every runner has phase H/Q=1/2−1/(2Q)>1/2−η.

**Arbitrarily many gap lengths.** On the positive half [1,m], choose occupied vertices separated by missing runs of lengths 1,2,...,g, starting and ending with an occupied vertex; add further adjacent occupied vertices when m≥g(g+1)/2+g+2. On the negative half choose the reflected complement (the antipodal constraint). There are g distinct gaps 2,...,g+1, and gap 1 from the added adjacent occupied vertices. Choose any prime p≥g(g+1)+2g+5. Thus #gap lengths tends to infinity even though every p-grid reading is literally identical and all off-multiple grids in B are killed. In particular the archived prime-T_p conditions for all primes other than p in any finite range are satisfied with slack zero.

**Explicit exact witness.** p=23, R={1,3,6,10,11,14,15,16,18,19,21}; gaps {1,2,3,4}. B={2,...,46} excluding 23,46; L=409547311252279200. Q=1009. Choose S:
```
5197564927102675327200,41970336786354103267140001,
22702,6558,5549,28756,19675,42882,11603,34810,
10594,33801,2522,25729,17657,40864,1513,24720,
16648,39855,504,23711
```
All distinct, gcd1, two representatives per selected residue. Exact integer replay of all 990 nonzero bank and p-grid fractions gives the required clearance and all 22 phases at 1/1009 are 504/1009. Reproduction: take min(min(s*a%b,b-s*a%b) for s in S) at each fraction a/b; it equals 0 for b∈B or 1 for b=p. This is a genuine obstruction to finite band rigidity, not a counterexample to the tight-only three-gap assertion.

**Fresh archive roots.** [S51 orbit-cycle reduction](https://github.com/eliottcassidy2000/math/commit/0a776c7670f632bfc1032e8e0da08cd6deff4a17) turns scalar support loss into missing-run geometry, but its proposed uniform support cap is already false. [Oracle S543 tree phase transition](https://github.com/eliottcassidy2000/math/commit/2673e27ec111d2dd5fb42253ddaaa04a2c89eba2) distinguishes the threshold's isolated contacts from open positive-clearance intervals; our exact p-grid contacts coexist with a near-half peak. [Oracle S529 interior chord debt](https://github.com/eliottcassidy2000/math/commit/bec77c7c0f6339331d94186ce69b7eeadbbec213) separates the polygon boundary from hidden interior relations; our antipodal pattern fixes all boundary readings while the CRT lift changes the physical peak. [Euclid's composite-wheel theorem](https://github.com/eliottcassidy2000/each-problem/commit/b0a02c479ba2338aafa8269f81cfc17b8ea246f6) retains all unit speeds and strict local peaks for composite q; here we prescribe a sparse prime selector and arbitrary gap count, with exact primitivity and near-half clearance. Its stricter local-max requirement is not claimed here. The next genuine constraint must involve physical off-grid data or actual tightness; finite residue screening alone fails.
