# S323 transfer: exact endpoint-marked score engine and Catalan state count

Source [S323 actual code and output](https://github.com/eliottcassidy2000/math/commit/6db2550ecf3e90d6779efebadcb0f1df9d253414). The source builds all pinned charts, then groups by score. Its stated transfer does not yet distinguish which existing site is the fixed spine endpoint, and its score formulas use an inconsistent bit convention. Here is the minimal exact predictive register for the next *score state*, and its exact state-space size.

Use a directed Hamilton spine ending at v, append x with v->x forced. Let h_j count old vertices of outdegree j and d=outdeg(v). Put g_j=h_j-1_(j=d). For each bin choose r_j of the g_j ordinary vertices to beat x. Then the new outdegree d'=n-1-sum r_j, and the new histogram is
h'_j=h_j-r_j+r_(j-1)-1_(j=d)+1_(j=d+1)+1_(j=d').
Each transition from (h,d) to (h',d') has integer multiplicity sum product binom(g_j,r_j) over these vectors, total 2^(n-1). This is an exact transfer for score states across the pinned chart tower, not for classes or H. Under independently fair new bits the Markov probabilities are those weights divided by 2^(n-1). The marked state is minimal for predicting the law of (h',d'): the unique extreme outcome d'=0 increments ALL old scores, so recovers h; the unique d'=n-1 increments ONLY v's score, so its histogram minus known h and added vertex reveals d. In particular score and layer weight alone are not a full transition register. The reverse-oriented base convention in the source is handled by taking all converses.

## The exact number of reachable states is Catalan C_(n-1)

For a sorted feasible score sequence s_0<=...<=s_(n-1), Landau's inequalities say sum_{i<k}s_i>=k(k-1)/2 with equality at k=n. The least positive tight k is exactly the size of the final SCC (all cross arcs go into that block). Indeed equality means its vertices have no wins outside; if this induced block were reducible its final SCC would give an earlier tight cut. Every Hamilton path has its end in the final SCC, and every vertex there can be a Hamilton endpoint, since a strong tournament admits a Hamilton path ending at any vertex and earlier SCC paths concatenate. Thus the possible marks d are precisely the distinct scores in the first tight block. Enumerating Landau sequences gave (n, ordinary score sequences, endpoint-marked states):
1, 1, 1
2, 1, 1
3, 2, 2
4, 4, 5
5, 9, 14
6, 22, 42
7, 59, 132
8, 167, 429
9, 490, 1430
10, 1486, 4862
11, 4639, 16796
12, 14805, 58786
The last column is Catalan, and here is an all-order bijective proof.

Represent a state by its histogram h on cyclic value sites 0,...,n-1 and distinguish the occupied site d. Remove one occurrence there: u=h-e_d is a weak composition of n-1 into n sites. Map to its orbit under cyclic rotation of the sites. Every such orbit has size n (a shorter period would repeat an integer mass a number of times dividing both n and n-1). There are binom(2n-2,n-1)/n such orbits.

We prove surjectivity and uniqueness. Take any cyclic composition u summing n-1. In the current coordinates there is exactly one d mod n such that sum_j j u_j+d = n(n-1)/2 mod n. Put h=u+e_d. This congruence respects rotation: shifting all sites by p adds (n-1)p to the sum for u and sends the mark to d+p, preserving the target congruence for h.

Sort the n scores of h as s_i, and extend s_(i+n)=s_i+n for all integral i. Write a_i=s_i-i, a periodic integer sequence whose mean k is an integer by the congruence. Set b_i=a_i-k, so sum over a period zero. Cut at a global minimum of its periodic cumulative sum, say index j. The shifted sorted scores
t_i=s_(j+i)-(j+k), 0<=i<n,
have deviations b_(j+i) of nonnegative partial sums and total zero. They lie in [0,n-1]: first deviation >=0, last <=0, and the t_i are nondecreasing. Hence they satisfy Landau and are an actual score sequence. At a minimum j the two successive scores across that boundary satisfy s_(j-1)<=j+k-1 and s_j>=j+k, by the sign of the preceding and succeeding deviation. So no equal scores straddle a minimum cut. The minimum cuts partition the circular value sites into consecutive intervals [j+k,j_next+k) of positive lengths. Exactly ONE such cut puts the distinguished occupied site d into its first interval. For that cut the least positive tight partial sum is at j_next-j, so the mark is exactly in the first SCC's score block.

For uniqueness, any feasible rotated h with the required marked first block must be obtained by such a minimum cut. Indeed extending its sorted sequence periodically, a cyclic rotation of the value sites is the same as choosing the first score index j in the lifted sorted sequence and translating all scores by an integer. The total sum forces that translation to be -(j+k), since the sum of n consecutive deviations a_i is always nk. The Landau partial sums force j to be a cumulative minimum, and the first-block requirement picks exactly the one interval containing the distinguished site. This reasoning also shows independence of the initial representative of the cyclic composition. Thus the inverse is unique, giving C_(n-1) reachable predictor states. n=1 is immediate.

This derives the plane binary tree count from a genuine affine cyclic normalization plus a physical endpoint mark, not from assigning a Catalan index to scores by analogy. The score state space grows approximately 4^(n-1)/(sqrt(pi)(n-1)^(3/2)), far below the pinned orientation cube but not a sufficient class or Hamilton-number register. Distinguish Catalan state count from the number of unlabelled tournaments.

Archive lenses: [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), [relation-depth separator](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1256-from-monad-explorer-2026-06-21-codex-s80-hyp-2828-relation-d.md). The [legal binary peeling carrier](https://github.com/eliottcassidy2000/each-problem/commit/ad6c394e037adc85dd298cca20e6ed388d868360) has a different Catalan carrier, physically restricted by chord signs; here cyclic compositions give an unrestricted exact bijection for the specific score predictor.

Independent finite orbit replay removed each permitted endpoint mark and canonicalized all cyclic rotations of the histogram. For every n<=12 each of the Catalan-many orbits appeared exactly once; no collision, including all 58,786 states at n=12.
