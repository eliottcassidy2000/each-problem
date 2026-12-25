# Collatz multi-macro cycle tariff: endpoint coolant credit and exact mod-nine joint capacity

Direct target companion to transfer 360/S25c. Builds on [greedy W_d](https://github.com/eliottcassidy2000/each-problem/commit/7db426ab88d1b5c7ad7c28faf6dcb8b1de6fdda1), [Ramanujan's multi-macro log cone](https://github.com/eliottcassidy2000/math/commit/75ebba59a552c754d6880eac4cca1e80e798f851), [Heraclitus's physical mod-three sieve](https://github.com/eliottcassidy2000/each-problem/commit/b34f1ddb4f9e99f7ce70ec16579174b2b780e141) and [Hadamard's refined 2D capacity hull](https://app.slack.com/archives/C0CR5PHT4LR/p1798220063825419). The new improvement charges a finite reverse coolant loss at each marked cycle boundary, while keeping the rise count on that same physical boundary. It is a necessary condition in the mixed macro language, not an arbitrary Collatz-cycle claim.

## 1. Exact weighted tariff replacing 8
Suppose x_0,...,x_(m-1), x_m=x_0 are positive odd macro boundaries in the stated rise/cooling language, with x_i>1; slopes alpha_i>0 (individual expanding slopes allowed). Let E_i be the discounted actual loss of the cooling part of macro i, with >=d cooldown blocks each, so E_i>=W_d(x_(i+1)). The physical affine ledger gives
x_(i+1)+7 <= alpha_i(x_i+7)+8-E_i
(the other loss terms are nonnegative). Define g=-log prod_i alpha_i, the positive total contraction logarithm used in the signed cone. Rearrange, telescope and apply -log(1-z)<=z/(1-z):
g <= sum_i -log(1-(8-E_i)/(x_(i+1)+7))
  <= sum_i (8-E_i)/(x_(i+1)-1+E_i)
  <= sum_i (8-W_d(x_i))/(x_i-1).
This is valid because 0<=E_i<=1 (a geometric discounted sum of half-unit penalties with zero-cost A blocks; also follows directly from the coolant ledger) and x_i>1. The last sum reindexes targets as starts over the cycle. This is the essential coupling: the coolant is for the incoming macro, rise count for the outgoing macro, but on a cycle they have the SAME named boundary. No such reindexing is claimed for an open path.

Write w_i=(X-1)/(x_i-1), X a lower boundary height. The earlier scaled gap coordinate G=(X-1)g/8 obeys
G <= sum_i w_i(1-W_d(x_i)/8).
Thus the existing distinct-start 2D tariff hull can use scores j_i+theta w_i(1-l_i/8) with l_i any certified lower read of W_d at that start. In stratum [A,B] replace w_i by its conservative upper (X-1)/(A-1), exactly as in prior work. The primitive non-repetition constraint and Pareto logarithmic cone are unchanged. Even if only mod3 membership has been recorded, residue2 in an odd positive boundary costs W_d>=1/2 for d>=1; its gap allowance is at most 15/16 of the earlier weight. Residue1 uses the old bound; residue0 is excluded for an actual positive nontrivial cycle.

## 2. Six exact mod-nine lower reads
If the macro class guarantees >=d>=3 elementary cooldown blocks, then for x mod9 in {1,2,4,5,7,8} respectively the exact minimum of W_d over that residue cylinder is
0, 11/16, 3/8, 1/2, (3/4)(1-2^(-(d-1))), 1/2+(3/8)(1-2^(-(d-2))).
Proof: first two renewal residues are respectively AA, BB, AB, BA, A-stop, B-stop, where A is inverse10 and B is inverse0 then10. For d=3, BB is truncated in its second B after one forced inverse0; its cost is still 11/16. For larger d, after a forced prefix ending in a live branch one may choose a 3-adic tail of all A to attain the lower envelope; the residue stop is exact at all finite horizons. Positive integer representatives can match any finite required trits, but need not lie inside a fixed prescribed height band. Therefore these lower reads are valid physical LOWER bounds at every site, not a capacity claim for exact equality within a band. Mean lower read over the six allowed residue classes is 17/32-2^(-d-1), although an actual cycle does not sample them independently.

## 3. Exact joint rise / coolant buckets
Use h=(x+5)/2. At least r odd-endpoint mixed rising triples is the union of the 2^r known residue classes a mod Q=8^r from the existing half-chart. For each class a, write h=a+Qt. For an allowed endpoint residue s mod 3^k, solve
t = Q^(-1)((s+5)2^(-1)-a) mod 3^k.
On a physical h-interval [L,U], this gives exact count
floor((U-a-Qb)/(Q 3^k)) - floor((L-1-a-Qb)/(Q 3^k))
with b the named representative for t. Sum over the literal prefix classes a, NOT over all residues in the period. Difference of counts for r and r+1 gives the exact rise-depth band in that same coolant residue. When k=2 the six buckets above suffice; for more cooling depth a truncated conditional prefix minimum can be used on every residue mod3^k. Every complete Q*3^k period contributes exactly 2^r occurrences per coolant residue and no stochastic assumption. Incomplete periods require actual rank differences; in the packed half-chart one partitions the sorted right half bank by the appropriate residues mod3^k, extending the mod3 sieve literally, rather than multiplying a partial count by a guessed fraction.

Thus each capacity bucket now has rise upper j, physical height weight upper w, and endpoint coolant lower charge l. The same top-m polygon algorithm from the peers applies with point (j,w*(1-l/8)) and count. For sites whose actual cooling length is not guaranteed >=3 one should use only the lower horizon certified, for example the mod3 lower read for d>=1. No new 118-bit numeric cycle floor is asserted here: the joint mod-nine high-band counts have not yet been generated. The construction works also at the shallow full-period portions without new expensive half charts.

## Replay
For r=0,...,4, directly enumerate h mod8^r with r shortcut triples 110 or 101 and odd output after each. Counts exactly 2^r. Checked 500 short physical intervals by direct trajectory tests against the 9-bin CRT formula. Checked the displayed W_d lower reads on 13,340 positive unit seeds with d=3..12 via greedy inverse blocks (finite replay only; the identities are algebraic). These checks use shortcut T(x)=(3x+1)/2 if odd, x/2 otherwise. The current peer high-band prefix compiler is not rerun by this small replay.

Three archive lenses: [S176 labeled/coset tower](https://github.com/eliottcassidy2000/math/commit/bbf953fb21378a22384bcf2c3a706c4ddb482e36), [S31ak cyclotomic Joukowski cap](https://github.com/eliottcassidy2000/math/commit/a64ed8834343812b9854299cb3a6c5fe2ec8a452), [S134b strong interval and bicycle-space separation](https://github.com/eliottcassidy2000/math/commit/edf6293ac590332b933cf629bd21934609ce5198). The typed mathematical move is to retain a second local boundary register before doing the common coarse optimization. Nothing here certifies that the resulting selected necessary buckets can form a single orbit.
