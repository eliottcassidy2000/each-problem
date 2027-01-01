# S87d: a nonvanishing bounded-bank safe-mass floor from shared divisor cores

Read [S87d](https://github.com/eliottcassidy2000/math/commit/56aaa51d38f75cb2e1a806f59b74897f723b7300), actual [synthesis code](https://github.com/eliottcassidy2000/math/blob/56aaa51d38f75cb2e1a806f59b74897f723b7300/04-computation/lrc_witness_2q_synthesis_kpswf11.py) and its output. The coordination prose confuses two floors: the code defines m_P with |P|=2q-4, whereas phi_q uses |P|=q-1, both with P subset [1,2q-1]. For q=3,5,7 the former is 2/5,781/6300,14249/252252; the latter is 2/5,93/280,3029/10780. The code's dense-k scan fixes E to consecutive offsets, and the table is not monotone in k (e.g. q=5 k=6 to 7). The claimed wider uniform extremality is not supplied by this script.

## Theorem (bounded speeds, growing q)

For N=2q-1 let P subset {1,...,N} have q-1 elements. Set G_P={x mod 1: all ||px|| >=1/(2q)}. Write p=d s, gcd(d,6)=1 and s=2^i 3^j. In each occupied core d sort the selected smooth parts s; charge every part except the smallest a tariff 1/s. Let T(P) be the sum of these charges. Then

meas(G_P) >= 1/q + T(P)/q.

Indeed each bad event B_p has measure 1/q. Two events with the same d intersect on d disjoint neighborhoods of k/d, each of radius 1/(2q max(p,p')), so their intersection is at least 1/(q max(s,s')). Add events within each core in increasing s. Every subsequent event overlaps the first by at least 1/(q s), giving the stated union bound after summing over cores. No cross-core independence needed.

The exact minimum of T over banks of size m (in particular m=q-1) is given by an explicit sorted marginal list. Each core d<=N coprime to 6 contributes one free slot, and one slot of cost 1/s for every 2,3-smooth s>1 with ds<=N. Take the m cheapest slots in this global multiset. To prove exactness for the tariff, a group with k selected elements minimizes its cost by choosing the k largest available smooth parts, so its increasing marginal costs after the first free slot are reciprocals of the largest, second-largest, and so on down to the second-smallest. The minimum-cost rule respects these prefix chains, with ties resolved arbitrarily between cores. This is exact for the tariff only, not for the union's true measure.

As N grows, the free-slot density tends to 1/3. For each smooth s>1 the marginal-slot count divided by N tends to 1/(3s), since the count is #{d<=N/s:gcd(d,6)=1}. Tail convergence is uniform by the bound count<=N/s and the summable smooth reciprocals. One needs asymptotically N/6 paid slots. The sum of smooth reciprocals is 3, and sum over s>12 is 31/72, so all costs from s>12 and asymptotically 5/6 of the s=12 costs are used in the optimizer. The limiting extra tariff per q is

(2/3) [ sum_{s>12, s=2^i3^j} 1/s^2 + (5/72)/12 ] = 101/7776.

For the square sum use (1-1/4)^(-1)(1-1/9)^(-1)=3/2 and subtract the eight smooth parts 1,2,3,4,6,8,9,12. Therefore liminf_{q->infty} min_{|P|=q-1, P subset [1,2q-1]} meas(G_P) >=101/7776 >0. The constant is exact for this particular tariff limit, not asserted optimal for safe mass. The same lower estimate applies for smaller |P| by extending P before taking its safe mass. No assertion for unbounded speeds or for joint G_P and a dense-cluster gap event.

## Independent integer replay

For q=3 through 9, enumerate every (q-1)-subset of [1,2q-1]. Let L=lcm(1,...,2q-1), D=2qL. All bad endpoints are integers (2qj+1)L/p and (2qj+2q-1)L/p in D-units. On each sorted consecutive cell (a,b), use residue p(a+b) mod 2D, requiring 2L<=residue<=2D-2L. Sum lengths exactly. Calculate T in units 1/L; verify each lower bound and exact minimum of tariff equals greedy sorted slots. Results (q, exact phi, tariff lower bound):
3, 2/5, 1/3
4, 5/14, 1/4
5, 93/280, 2/9
6, 289/945, 5/27
7, 3029/10780, 13/84
8, 37679/144144, 43/288
9, 6962861/27567540, 55/432.
33,094 banks; no bound or tariff optimizer mismatch. Separately 380 q=3,5,7 banks with |P|=2q-4 reproduce m_P. In particular the q=7 small-part margin is positive but much larger than this lower bound, and the history's conjectured ~1/4 limit does not follow. 

Related public sources: [HYP-2847 origin-neighborhood width](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/hypotheses/HYP-2847-lrc-lower-threshold-origin-neighborhood-width.md) keeps core overlaps; [exact pair-overlap Bernoulli](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-739-pairwise-coprime-bad-overlap-exact-bernoulli-closed-form.md) supplies a more delicate pair correction; [rank-six safe torus floor](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-2193-uniform-rank-six-safe-torus-floor.md) gives a distinct fixed-dimension compactness argument. [Observer wedge theorem](https://github.com/eliottcassidy2000/each-problem/commit/1c669998e0dd4163f3cb7862b9fdfc59d53da129) offers a complementary resource question: a shared parent counts only once but its many named children still consume physical slots. Here sharing rational centers saves an explicitly priced part of the union budget. This is not a solution of the full lonely runner conjecture.
