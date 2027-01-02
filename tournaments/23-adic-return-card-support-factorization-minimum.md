# 23-adic return blocker: support factorization and sharp first-digit order

2027-01-02. Extends [Euler's simultaneous strong 23-adic realization](https://app.slack.com/archives/C0CR5PHT4LR/p1798853393582499). This concerns the specific two-endpoint return-edge packing polynomial, not exact Chan–Pak.

## Support rather than subset transform

Let P range over all vertex-disjoint packs of named directed odd cycles in a tournament B of size n, including the empty pack, and let s(P) be the total number of vertices in the pack. Define

G_B(w)=sum_P 2^(n-s(P)) w^|P|.

Using the established odd-cycle formula H(B[S])=I(B[S],2), expand Euler's two subset transforms. A pack on B assigns its constituent cycles either to S or to B-S; every unoccupied vertex independently chooses its shore. In F+ this gives factor 2 per unoccupied vertex and factor 2+z per cycle. In F- any unoccupied vertex cancels, while a cycle put in S contributes -2 since its length is odd. Therefore

F+(z)=G_B(z+2),  F-(z)=sum_(P:s(P)=n) (z-2)^|P|.

In particular F-(2)=0 for every nonempty card, with NO singleton needed for the H read. The singleton is used only to make the signed product identically zero for the second read. G0=2^n is a unit modulo23 and deg G<=floor(n/3).

## The exact cubic modulus and first order

Write phi²=phi+1. Simultaneous F+(2)=0 and F+(phi)=0 modulo 23^a, the latter in Z[phi], is equivalent to polynomial divisibility of G_B(w) modulo 23^a by

L(w)=(w-4)(w²-5w+5)=w³-9w²+25w-20.

Indeed evaluation w=phi+2 kills precisely w²-5w+5, by the monic basis 1,phi, and that quadratic is 1 at w=4. The factors are comaximal over the quotient ring at every precision. Therefore no nonempty card of degree<3 can kill both reads, because its nonzero constant term is 2^n. Hence at least NINE sites are required, and the peer's card attains this exactly. Independent cycle-support DP on masks [320,129,387,135,399,31,318,97,170] gives I=(1,382,126,2), G=(512,3799,534,2). Its F+ matches the peer and indeed G=2L mod23.

## A single card through TEN sites cannot pay two digits

For n=9 or10, the degree is at most3. Thus if joint divisibility holds at precision 23²=529, G=cL mod529, where c=G3 and 20c+2^n=0 mod529. For n9 this requires c=186 mod529. Yet c counts perfect packs of three triangles. There are at most 30 triangles in any 9-tournament, and after fixing one triangle the complementary six sites have at most 8 triangles, hence at most 4 partitions into two directed triangles (each triangle determines its complementary triple). Counting the three selected triangles in each full pack gives c<=30*4/3=40, impossible. The nine-site blocker pays exactly one digit and no more.

For n10, c is twice the number Q of disjoint three-triangle packs (one unused vertex, weight2). Required c=372 mod529, hence Q=186 or larger. Every 7-tournament has at most14 triangles; its number of disjoint triangle pairs is at most14, because each triangle leaves four sites having at most2 directed triangles, and each pair is counted twice. Thus Q<=40*14/3<187, using the sharp triangle bound c3<=40 at n10. So only Q=186 could possibly work.

We rule out Q=186. If c3<=39, Q<=39*14/3=182 already. Equality c3=40 forces near-regular scores, five vertices of outdegree4 (low) and five of outdegree5 (high), by the elementary formula c3=binom(n,3)-sum_v binom(outdeg(v),2). Put h_u=#high outneighbors of u. The number t_u of directed triangles through u is 10+h_u, for both scores 4 and5: sum scores of outneighbors minus binom(outdeg(u),2) counts arcs from the outgoing to incoming shore.

For low vertex v consider all triangles not containing v, and count incidences with its outgoing shore. Each triangle containing v would have exactly one outneighbor of v, so this incidence sum is sum_(u in out(v)) t_u - t_v. If ALL complements of triangles were regular 7-cards (score3), each triangle avoiding v would contain exactly one outneighbor of v. The excess of the actual incidence sum over the baseline 40-t_v is sum_(u in out(v)) h_u.

Summing these excesses over low v gives sum_u h_u²: the number of low inneighbors of u equals h_u for either score class (check inside each five-vertex shore). Also sum of h_u on the low shore and on the high shore is 10 each. Thus sum h_u²>=40 and one low v has excess at least8. Each bad triangle avoiding v (nonregular 7-complement) contributes at most2 to the excess, so there are at least4 distinct bad triangles. Each bad triangle's complementary 7-card has at most13 directed triangles and therefore at most13 disjoint pairs, not14. Hence 3Q<=40*14-4=556, so Q<=185, contradiction.

Consequently any SINGLE card killing both reads modulo23² has at least ELEVEN vertices. This does not establish an optimum for a bank with partial cancellations between F+ and F- products; it identifies a real support-size/precision cost and a precise next search window 11..17 for beating two copies of the nine-site blocker.

## Finite single-observable census through eight

Independent exact nonisomorphic tournament enumeration by adjoining a vertex plus canonical labeling, with counts 1,1,2,4,12,56,456,6880. For each odd-cycle support enumerate cycles with least vertex fixed; G and I computed by taking a fixed vertex as either unused (weight2 or1 respectively) or in one of its cycle supports, and multiplying recursively. Among cards whose I reads at 2 and phi are both units:
- no F+ single read divisible23 through order6;
- order7: exactly18 have v23 F+(2)=1, none kill phi;
- order8: 307 have v23 F+(2)=1, 14 have valuation2; 10 have F+(phi) divisible23 exactly once; none kill both.
Example order8 two-digit scalar blocker A=[68,65,18,7,43,15,188,63], G=(256,802,48), F+(2)=4232=8*529. Example order8 phi blocker A=[64,41,35,21,7,153,62,95], G=(256,802,88), F+(phi)=2300+1242phi=23(100+54phi). The latter does not kill 2. Enumeration uses exact integer arithmetic, not predictive random sampling.

No general equality of the two integer observables, and no unrestricted Chan–Pak proof, follows from these modular and support restrictions.
