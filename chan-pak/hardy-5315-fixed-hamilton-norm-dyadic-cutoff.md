# S260 rotation 89: fixed-H norm intersections, dyadic collar and H=9 exclusion

Sources [S260 physical quasiperfect norm](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session260_quasiperfect_chanpak_20261111/arithmetic/QUASIPERFECT_NORMS.md) and [S258 strong core classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session258_endpoint_seed_20261111/seed_decision/CORE_CLASSIFICATION.md).

For A nonempty, h=H(A), Q=Q2(A). The inherited diagonal cyclic grammar has N=(Q-h)^2+2h². Seek N=1+2m² with m integer. Then
m²=Q²/2-Qh+C, C=(3h²-1)/2. Q>=2h is even. Ordinal joins multiply both H and Q2: restrictions of each of the two paths to each module are independent ordered two-covers, which concatenate uniquely. In particular stripping singleton SCCs leaves h unchanged and divides Q by two per singleton. For fixed h, nontrivial SCC factors have H>=3 and bounded order (inherited Busch floor, as used in S258); therefore finitely many core odd parts q=oddpart(Q), with singleton padding yielding Q=q2^v.

## Two all-height obstructions

(i) If h≡3,5 mod8, then C≡5 mod8, and v>=3 makes m²≡5 mod8, impossible. Such fixed h has a complete finite search without a padding-length assumption.

(ii) Suppose C=c² is an integer square. It is odd. Put Q=q2^v, q odd and v>=1. Reduction gives m²≡c² mod2^v. Both m and c are odd, so exactly one of m-c,m+c has 2-valuation one unless v<=2 (where the following residue conclusion still holds). Necessarily m= a2^(v-1)+epsilon c for integer a, epsilon=±1. Substitution yields
(2q²-a²)2^(v-1)=2(epsilon ac+qh).
Since 2q²-a² is a nonzero integer, obtain an explicit bound. If 2^(v-1)<c, the bound below already holds. Otherwise m<Q (as 2Qh>=4h²>3h²-1), and |a|<=2q+1. Consequently

2^(v-1) <= 2((2q+1)c+qh).

This is an all-height cutoff for each fixed h and core oddpart q on the integral Pell-center subsequence 3h²-2c²=1. It is not a claim of all h, nor of quasiperfect nonexistence.

## Complete h=1,3,9 decisions in this grammar

h=1 means transitive, q=1, v>=1, c=1: bound v<=4 yields only Q=2,8, m=1,5. h=3 is one C3 plus singleton padding (strong floor excludes order>=4 with H3; direct enumeration through5 also checks), Q=12*2^t. Only t=0 can pass (i); m=7. h=9 consists of a single strong H9 or two C3 components plus singleton padding. The inherited order-six strong floor 15 bounds both cores by order5. Exact labelled endpoint DP through5 finds strong H9 only at order5 (240 labelled graphs) with Q=84. Thus possibilities are (q,v_min)=(21,2),(9,4), since Q(C3)=12. Here c=11. Bound (ii) gives v<=11 and <=10 respectively. Direct integer square testing of every allowed v finds NO m for either core family. This rules out every H9 diagonal-module quasiperfect-shaped intersection, including the S258 marked c5 core H9, without any padding cutoff assumption.

Reproduction: enumerate all labelled tournaments on 1..5; retain strongly connected via forward reachability from each vertex; endpoint DP D[S,j]=sum_{i in S\{j}, i->j}D[S\{j},i], H[S]=sum_j D[S,j], H[empty]=1, Q=sum_S H[S]H[complement]. 571 strong labelled cases: H1/Q2 at n1 (one), H3/Q12 at n3 (two), H9/Q84 at n5 (240); other H ignored. Direct square tests of both bounded q banks plus h1, and 4000 arithmetic controls h<=999 with C square, even base q<=80, t<=25. Every detected solution in those controls satisfies the cutoff upon absorbing powers of2 into v.

Three archive bridges: S258's stripping padding becomes the actual multiplicative Q2 clock, not a scalar H clock; S245's valuation/preperiod decomposition keeps the odd core q separate; S256's cyclic Gram square fence has an analogous local obstruction but uses a different norm. Hadamard's S5934 repeated-prime polynomial rail and Parmenides' Smith generator retention motivate retaining the quadratic center and odd core simultaneously. This proves a restricted norm grammar classification, not Chan–Pak or quasiperfect nonexistence.
