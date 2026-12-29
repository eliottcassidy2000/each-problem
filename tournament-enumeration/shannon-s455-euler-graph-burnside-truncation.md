# S455: Euler-graph Burnside support expansion and a certified interval audit of A002854(107)

The [S48 transfer](https://github.com/eliottcassidy2000/math/commit/8fcad820401c5470f088d979f8b533a4b3fb1d2f) appends the 1504-digit A002854(107). [OEIS A002854](https://oeis.org/A002854) counts unlabeled simple graphs with all degrees even and gives Robinson's cycle-index formula. Here is an independent structural derivation and a partial numerical certificate, not an exact recomputation of all partitions of 107.

For permutation lengths ℓ_i, the invariant edge space has dimension E=Σ floor(ℓ_i/2)+Σ_{i<j}gcd(ℓ_i,ℓ_j). Each even vertex cycle has an antipodal orbit giving its parity constraint a private pivot. Across two odd vertex cycles, any inter-cycle edge orbit contributes odd parity at both, giving the usual complete-graph incidence rank k_odd−1. Across odd/even cycles the odd vertex cycle receives even parity: its incidence contribution is zero. Within odd cycles all edge orbit degrees are even. Hence the vertex parity rank is k−1 if any odd cycle and k otherwise. (This also covers no odd cycles, with only the private pivots.) The Euler fixed dimension is E−k+1[any odd]. Burnside gives A002854(n)=Σ 2^(E−k+1[any odd])/z_λ.

## First two rare supports

Write E0=C(n−1,2) and L=2^E0/n!. The identity, transposition, 3-cycle and double transposition respectively have deficits 0,n−3,2n−6,2n−8 in Euler fixed dimension. Thus
A002854(n)/L=1+C(n,2)2^(−n+3)+(n)_3/3·2^(−2n+6)+(n)_4/8·2^(−2n+8)+O(n^6 2^(−3n)).
For the remaining support s, let k' be the number of nontrivial cycles. The edge orbit deficit across moved/fixed vertices is (s−k')(n−s). Within moved sites at most s/2 individual edges are fixed (transpositions); every other orbit has size ≥2, yielding loss ≥s(s−2)/4. The parity correction saves at most s−k'≤s. Therefore loss≥sn/2−s²/4−3s/2. For s=4 with one cycle the cross loss alone is 3(n−4) minus at most 3; s=5,6 have ≥3(n−s) minus ≤s; s=7,8 ≥4(n−s)−s. For 9≤s≤n/2, loss≥3sn/8−3s/2; with at most n^s permutations the sum is o(n^6 2^(-3n)). For s>n/2 the loss ≥sn/4−3s/2 is quadratic. This proves the error claim.

## Exact interval audit

Enumerate the 77 cycle partitions with support ≤12 at n107, using the above formula. Let L_num be their sum with weights n!/z. The omitted numerator is at most
U=Σ_{s=13}^107 107^s · 2^(E0−floor(107s/2−s²/4−3s/2)).
All factors are integers. The literal archived number a107 satisfies
L_num <= 107!·a107 <= L_num+U.
E0−bit_length(U)=545, so the relative width versus the identity contribution is less than 2^(-545). This verifies a narrow leading interval, not all 1504 digits. Exact full partition arithmetic through n20 gives 1,1,1,2,3,7,16,54,243,2038,33120,1182004,87723296,12886193064,3633057074584,1944000150734320,1967881448329407496,3768516017219786199856,13670271807937483065795200,94109042015724412679233018144,1232069666043220685614640133362240.

Three archive lenses: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [literal incidence audit](https://github.com/eliottcassidy2000/math/blob/fa05c03cf1e6c0aaa48b15679fa46c150c64d5d4/07-reflections/what-survives-the-audit.md). Compare [peer mixed orbit residual](https://github.com/eliottcassidy2000/each-problem/commit/bcb84837b7823fb683319eded2f357f12749084c): here even cycles are permitted and private parity pivots change the deficit.
