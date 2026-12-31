# Polynomial-size one-count marked Hamilton decoder by coprime return gadgets

The [triangle-only marker decoder](https://github.com/eliottcassidy2000/each-problem/blob/81f8d79090e8d6d1a6dd07eeac1f34277c63ac0c/tournaments/padded-hamilton-count-reads-marked-green-sign.md) needs exponentially many vertices to recover every named arc at once. The triangle-count information lower bound is correct, but does **not** apply to the full integer Hamilton count. With marked contact copies, all arcs can be recovered in one unweighted count using polynomially many vertices. This also recovers the [polarized Green entry](https://github.com/eliottcassidy2000/each-problem/commit/b8ee1b82680ae8ab63b834600bc870f95612bd23), including signed sums of multiple routes, not just a unique forest route. No Chan–Pak surjectivity is assumed.

## 1. One switched contact creates a coprime register

Let T_p be the transitive tournament on p+2 names, except that the extreme contact (last,first) can be set in either orientation. Its forward orientation yields H=1. Its return orientation yields H=2^p+1: an increasing spanning path gives one, while a path using the backward arc last -> first partitions the p interior vertices into the increasing prefix ending at last and the increasing suffix beginning at first. Every subset gives exactly one such path and all possibilities are exhausted.

Take distinct primes p_i>=5 and let Q_i=(2^p_i+1)/3. Then gcd(Q_i,Q_j)=1 for i!=j and gcd(Q_i,3)=1. Indeed any common divisor of 2^p_i+1 and 2^p_j+1 divides 2^gcd(2p_i,2p_j)-1=3 (the base 2 is a unit modulo the divisor). Both integers are divisible by 3, but not 9 because p_i=1 or 5 mod 6, so the reduced factors are pairwise coprime and prime to 3. Q_i need not be prime. This avoids assuming any unproved infinitude of Fermat primes.

## 2. Decode all marks with one product

For each marked ordered contact u_i,v_i of an n-site input B (m<=binom(n,2)), take its two named endpoints' copied edge as the extreme contact of a fresh T_(p_i). Fix the convention so that the requested orientation is the return orientation; all other edges of the gadget are fixed irrespective of the unknown input arcs. Orient every cross-gadget contact in a fixed transitive order. Retain B as an initial block (optional).

A Hamilton path across a transitive sequence of blocks must visit those blocks in precisely that order, exhausting each before leaving: no backward cross edge exists. Therefore on the whole founder C,

```
H(C) = H(B) * product_(i : marked orientation holds) (2^p_i+1).
```

If B is not retained, use H(B)=1. Choose all p_i>=max(5,n^2+1). Then Q_i>n!>=H(B). Thus a mark holds iff the single integer H(C) is divisible by Q_i: when the mark is absent, all other gadget factors are coprime to Q_i, and H(B) is too small to be divisible by it. The entire mark bank comes back with m integer remainder operations, no factorization and no primality testing of giant Q_i. In particular every original named arc can be recovered; any signed Hasse inverse can then be computed by exact triangular solve. The construction copies input edges but does not inspect their orientations to decide how to wire the other edges.

By the classical prime counting bound p_k=O(k log(k+2)), m distinct primes exceeding n^2 can be chosen all of size O((m+n^2) log(m+n^2+2)); trial division finds them. The founder size N is O(n+m(m+n^2)log(m+n^2+2)), hence O(n^4 log n) for all named arcs. If retaining B is unnecessary, use any m distinct primes>=5 and N=O(m^2 log(m+2)). In the single-route case retaining B is optional, and the parity-only triangle probe is smaller; the purpose here is to keep *all bits*, including those needed for parallel path cancellation. A single integer can indeed encode exponentially many distinct inputs.

C itself need not be strong. No assertion about maintaining regularity or legal pair deletions against the new sites.

## 3. Strong one-count version (full ordered cover decoder)

For clarity, reproduce the full-vector extension of [Lagrange's cyclic-padding decoder](https://github.com/eliottcassidy2000/each-problem/commit/fdc7b6183f152fb1458a86f24f30e28065e4bdbc), as proposed by Euler; a harmless coarse-bound correction is included. For founder C of size N>=3, append two transitive blocks L,R of sizes s=ceil(12N^2 log N), N, with C->L->R->C. This is strong and has O(N^2 log N) vertices.

Let P_r be the number of ordered covers of C by r nonempty directed paths. Let S(a,b) count surjections from a names onto b labeled boxes, and W_r be the sum of S(s,b) S(N,c) over all periodic run words CLRCLR... with r C-runs, b L-runs, c R-runs (multiplicity of starting phases retained). Every spanning Hamilton path has unique maximal runs and conversely such interleaved ordered covers yield a path, so the single unweighted count H* equals sum_r P_r W_r. P_N=N! is known. For r<N, W_r>= (r+1)^s/2 using the run word L,R,(C,L,R)^r; S(N,r+1)>=1 and the usual empty-box union bound. For i<r, W_i<=27 N^N(i+1)^s since b,c<=i+1 and S(N,c)<=N^N. (The weaker N! upper bound on this surjection count is not valid in general.) Also P_i<=N!2^(N-1) by cutting a permutation.

P_r/r! is integral (unordered nonempty path covers). After subtracting the known P_N term and higher recovered terms, divide by r!W_r and floor. The omitted lower tail is at most
```
54*N!*N^N*2^N/r! * sum_(j>=1) exp(-sj/N) < 1
```
for N>=3 with the displayed s. For example N!<=N^N and 2^N<=N^N yield at most 54*N^(3N)*N^(-12N)/(1-N^(-12N)), already <1 at N=3. Thus every P_r is recovered descending r=N-1 to 1. In particular H(C)=P_1 is exact; apply the divisibility register.

The final strong tournament size is O(n^8 log^3 n) for all named arcs. One deterministic ordinary Hamilton count, no weighted paths or multiple oracle evaluations, suffices. Its information lower bound remains N_final log N_final >= log(2)*binom(n,2), so this polynomial upper bound is not claimed sharp. The stronger exponential triangle-only lower bound is simply evaded by reading the full cover bank. This is not a reduction preserving regularity, nor an arbitrary target-count construction.

## 4. Replay

- Exact gcd: 120 pairs of the first 16 primes >=5.
- For all 2^12 subsets of twelve marked prime registers, constructed the product times baseline H(B)=5 and verified all 12 divisibility bits (49,152 checks).
- Ordinary subset DP on every return-contact gadget p=1..11 gave 2^p+1 (11 checks).
- All 1,096 labeled boards of orders 3..5: directly enumerated every ordered path cover by appending a name with either a separator or allowed arc. Computed the run coefficient by its literal three-phase word and exact surjection recurrence; subtracted universal P_N, decoded every remaining P_r by the above floor (4,304 checks). This tests the run-sum arithmetic, not direct enumeration on the huge final board.

Total 53,587 exact replay comparisons. The all-size proof does not require these checks.

Archive cross-connections: [Lucas versus Mersenne chained primes](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) (the relevant feature here is pairwise coprime quotient tags, not primality), [degree-drop landscape](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4) (the one-switch gadget freezes all other edges), and [two-three algebra and forbidden H](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) (using the actual integer value to read marks rather than reconstructing arbitrary odd values). Open: shrink the strong wrapper, remove marked-contact copying, and preserve the underlying deletion poset.
