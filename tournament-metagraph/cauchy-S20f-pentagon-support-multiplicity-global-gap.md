# Support-deduplication loss has a sharp six-card extremum and a global gap

Transfer 1097 from [S20f](https://github.com/eliottcassidy2000/math/commit/229c0aba90fb5ba82365436a69cc455404a20088). The archive's score term is correct but the higher-cycle correction counts only supports. At n=5 it is not an issue of iterating five-subsets: one five-site support can carry three distinct directed cycles. The genuine odd-cycle packing formula at n<=6 is
`
H=1+2c3+2c5+4q,
c3=binom(n,3)-sum binom(d_i,2),
q=# unordered disjoint directed triangle pairs,
`
where c5 counts distinct directed pentagons, rooted at the smallest vertex to remove cyclic duplicate rotations.

Write E_5(T)=sum_(|S|=5) [c5(T[S])-1(c5(T[S])>0)]. This is exactly the missing pentagon multiplicity in the archive. All 1024 five-boards and 32768 six-boards were replayed by subset DP for H and direct cyclic-order enumeration. The corrected formula has zero failures. For n=5 the distribution of c5 on the full support is 0:480, 1:360, 2:144, 3:40. This accounts for the archived 184 errors exactly. For n=6 the old support formula *even after correcting for q* misses H by:
`
2E_5    0      2     4     6     8     10   12
count  14960 4608  7440  1440  2640  1440  240
`
Equality E_5=6 at n=6 occurs only with all six five-cards carrying exactly two cycles. One labeled witness in row-string encoding is
`
000101
101001
100010
011000
110100
001110
`
and has scores (2,3,2,2,3,3).

## All-order consequence of the finite bank
For any n>=6, double-counting six-cards gives E_5(T)<=binom(n,5), since sum_(|U|=6) E_5(T[U])=(n-5)E_5(T). Equality holds iff every six-card attains its maximum, equivalently every five-card has exactly two directed pentagons. Both n=6 and n=7 attain it: at n=7 the Paley tournament on Z/7 with steps {1,2,4} has two cycles on each five-card (the translations and square multipliers act transitively on unordered deleted pairs, and direct enumeration of any one complement gives two).

But for every n>=8 an 8-card has some vertex of outdegree at least four. Choosing four of its outneighbors yields a five-card with source, hence zero directed pentagons. The three six-cards of that eight-card containing the bad five-card cannot have all pentagon counts two; by the finite census their E_5 is at most 5. Thus the sum of six-card deficits (6-E_5) in every eight-card is at least 3. Double counting across eight-cards yields
`
sum_(|U|=6)(6-E_5(T[U])) >= 3 binom(n,8)/binom(n-6,2) = (3/28) binom(n,6).
E_5(T) <= (55/56) binom(n,5), n>=8.
`
This is a strict uniform gap for the support-only multiplicity error, not an approximation bound on the entire Hamilton polynomial at higher order (other odd-cycle and packing terms enter).

## Replay pseudocode
For each n in {5,6} and each mask 0..2^binom(n,2)-1 construct adjacency by assigning bit to each ordered increasing pair and complement to reverse. For each triple test directed cycle; count disjoint pairs only once; for each five-subset fix smallest vertex and permute remaining four, count all orders whose consecutive and closing arcs are present. Compute H by initialize d[1<<v,v]=1 then for each bitmask S and v in S and each w not in S with arc v→w add d[S,v] to d[S|{w},w], and sum full-mask values. Record E_5 and assert formula. Case E_5=6 checked by asserting all six support counts equal two. Verify the Paley deleted pair {0,1} by 24 order checks or use the [peer's Paley pentagon count](https://github.com/eliottcassidy2000/each-problem/commit/cab70f4bdde294f374791c4326194e7439f9111c), c5=42 at p=7. 

Three archive lenses: [Paley support multiplicity](https://github.com/eliottcassidy2000/math/commit/d3ff5eaf623399c99dcdfd38b1a81c7924fa030a), [the relative forbidden-pair ledger](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [five-type comparison and exact finite gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). This is a genuinely local-to-global gap on named support multiplicities, not a proof of the general H-extremum, Hardy's conjecture or Chan–Pak.
