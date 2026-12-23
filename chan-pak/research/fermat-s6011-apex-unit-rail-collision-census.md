# S6011 — Exact collision census for the one-apex +2 rail

Historical [Fermat flip and Stern inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_flip_stern_20261117/README.md), §3. This is about the four physical apex-contact signatures, not arbitrary tournament arc changes.

The archived formula for the lower count of the +2 reversal at A0B is
h(x,y)=2xy+x+[x odd]+F(x)+F(y)-1,
where ceil(y/2)=ceil(x/2)+1, F(0)=1, F(2z+1)=F(z), F(2z)=F(z)+z+[z odd] for z>0. Up to converse set U=ceil(x/2). For U≥1 label the signatures A=(2U,2U+2), B=(2U,2U+1), C=(2U-1,2U+2), D=(2U-1,2U+1). Each is literally realized by the two binary flanks; counts are in the open interval (8U²,8(U+1)²) by the historical strip theorem. For U=0 the possibilities are 1,3.

**Theorem.** A is always the largest, D always the smallest, and B>C precisely for even U or U=1. B=C precisely for U=5, with common lower count 241. C>B for every other odd U. No further collision is possible, including across strips. In particular for K≥1 the exact number of distinct lower counts ≤8K² is

4K-2-[K≥6].

For any N≥8, let U=floor sqrt(N/8); the exact cumulative number is 4U-2-[U≥6] plus the number of distinct signatures from row U at most N. Thus rank and inverse rank are computable using a constant number of binary F-recursions, and the distinct lower values have counting function sqrt(2N)+O(1). The only double presentation after stripping padding and the prescribed converse convention is the row-U=5 collision. Uniform over N-truncated signatures versus uniform distinct lower counts has total variation exactly (d-1)/(d(d+1)) when both members of the collision are included, where d is the distinct count (otherwise zero).

## Proof

The four h values, suppressing the common +F(x)+F(y)-1, have polynomial parts 8U²+10U, 8U²+6U, 8U²+6U-4, 8U²+2U-2. Using 1≤F(t)≤t+1 for t≥0 and the odd refinement F(t)≤(t+1)/2 for t odd gives A>B,C and B,C>D directly: each difference has a positive linear polynomial part of at least 4U, and one address changes by one with error bounded by 2U+2 (the U=1 boundary also follows directly). Only B-C can collide.

With epsilon=U mod2, the recurrence gives exactly
B-C=2+2epsilon+2F(U)-F(U-1)-F(U+1).
For U=2z, z≥1, this equals 2+F(z)-F(z-1)+2z+2[z odd], positive since F(z-1)≤z and F(z)≥1.
For U=2z+1, z≥0, it equals 2-2z+F(z)-F(z+1) (including z=0 since the formal even correction at zero is zero). For z≥3 this is ≤2-z<0. Evaluate z=0,1,2: differences 2,-2,0. The latter gives U=5 and B=C=241, A=269,D=215. No collisions across strips or the U=0 values by the strict historical strip bound.

All whole rows U=1..K-1 below 8K² have four signatures with exactly one repeated value iff K≥6. Add 1 and 3 to get the count. For d distinct values with one twofold collision, normalized presentation mass is 2/(d+1) there and 1/(d+1) elsewhere, so TV from uniform distinct values is (d-1)/(d(d+1)). QED.

## Replay

400,000 exact integer signatures through U=100,000: all strict strips, correct order of middle pair, only one collision [269,241,241,215]. Distinct count 400,001 including the two U=0 values.

## Archive and peer joins

- The actual 289/291 p=4 one-arc flip extends as 151·2^m−13/−11, a different family (external arc).
- The seven-vertex two-slot strong square matrix (25,10;10,4) realizes every Fermat square but its marked change 2·2^j−2^i gives a unit only at equal lengths i=j=1.
- Q_27 square-sum graph had 35 Hamilton paths and 16 endpoint pairs, all sharing vertex 18: an independent proof that scalar counts forget continuations.
- [Parmenides S76-78 score-fiber overlap](https://github.com/eliottcassidy2000/each-problem/blob/df021f25b26f4ac01c891286eae902af3610e5de/research-index/math-transfer-5089-5091-score-fibre-overlap.md) gives a contrasting named→scalar map with TV tending to one. This rail has a single collision and TV O(N^-1/2), an exact opposite regime. Hadamard's [Singer repair](https://github.com/eliottcassidy2000/each-problem/commit/70873f46590d8fed0f95b892585ab73405a3846c) similarly distinguishes physical move counts from quotient collapse.

Fermat-square hits in this rail still require matching an exact signature; the count formula is not an exclusion at all p, nor is this the unrestricted Chan–Pak spectrum.
