# S244: entropy of maximum-order minimal outdegree cores

Source: [Session244 Round3](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session244_even_gap_anchoring_20261110/logic/ROUND3.md). Its sharp upper bound n=(k+1)(k+2)/2 is inherited. We count the structural complexity at that boundary as k grows, and do not assert any Hamilton scalar coverage.

Let C_k be the number of unlabelled inclusion-minimal tournaments of minimum outdegree >=k on exactly n vertices. Then

    log_2 C_k = (1/2) k^3 log_2 k + O(k^3).

## Exact strong-shore parametrization

Write S={u:d_T^+(u)=k}, R=V-S. The inherited inequality n<= (k+1)s-s(s-1)/2 forces s=k+1 or k+2 at equality. Its equality condition forces each r in R to be beaten by exactly one S vertex, called its owner. In particular each u in S owns exactly k-d_S^+(u) vertices. The number of outgoing arcs from r into S is s-1.

Restrict first to s=k+2 and S strong. Choose any strongly connected tournament S on s vertices (e.g. transitive with extreme arc reversed); all d_S^+(u)<=s-2=k. Allocate the uniquely prescribed owner counts to m=n-s=(k+2)(k-1)/2 remaining named vertices. Give R any tournament of hereditary outdegree degeneracy <=k-1. The resulting full tournament has S exactly as its degree-k set: each r has at least k+1 outgoing arcs into S. If a vertex in R is deleted, its owner becomes peelable (degree<k); if one in S is deleted, the shore has already been hit. By strong connectivity the whole shore peels by backward directed reachability. The remaining induced portion of R peels by its degeneracy. Thus deletion of any vertex destroys the entire k-core. Conversely R must have this hereditary degeneracy in any minimal core, as it is a proper induced subset. This proves an exact iff for the specified strong shore and owner rule, with no assumption on the actual Hamilton counts of R.

At s=k+1 the same proof applies if R has minimum internal outdegree >=1 (ensuring that S is exactly the degree-k shore), and the same hereditary degeneracy requirement. We do not need to classify nonstrong S for the asymptotic.

## Count

Let F(m,k) be the number of labelled tournaments on m vertices admitting a peeling order of outdegree<=k-1. For a fixed reversed peeling order, at position i+1 the new vertex beats at most k-1 of the i old vertices, with all those subsets independent. Thus with

    B(m,k)=product_{i=0}^{m-1} sum_{j=0}^{min(i,k-1)} binom(i,j),

we have B(m,k)<=F(m,k)<=m! B(m,k). For either possible m=n-s, m=k²/2+O(k). Put a=k-1. For i>=2a,

    (i/(2a))^a <= binom(i,a) <= sum_{j<=a} binom(i,j) <= (a+1)(ei/a)^a.

The lower follows by multiplying a factors (i-j)/(a-j), or by the cruder bound (i-a)^a/a^a; the upper uses monotonicity up to a and a!>=(a/e)^a. For i<2a the total log contribution is O(k²). Summing the displayed bounds gives log_2 B=a sum_{i=2a}^{m-1} log_2(i/a)+O(am+m log a)= (1/2)k³ log_2 k+O(k³), using the integral estimate for log(m!). 

Lower: fixed strong S with s=k+2 and fixed owners embeds all B(m,k) distinct named R tournaments into labelled minimal cores; forgetting labels loses at most n!. Upper: choose S in at most 2^n ways, orient at most 2^{binom(s,2)} shore possibilities, assign owners in at most s^m ways, and choose R in at most m! B(m,k) ways. These extra factors have log O(k² log k), below the error budget. Summing over the two s values proves the claimed leading entropy coefficient.

This differs from counting forest histories, since the fixed-order lower construction has an injective graph parameter and the n! loss explicitly handles unlabelling. For example k=2 admits m=2 on the larger shore, with both orientations available. At k=3 m=5, the exact B lower already equals 1*2*4*7*11=616 named completions for a fixed shore/owner assignment. No claim is made that these are 616 distinct isomorphism classes.

Connections: S199 chronological reversal forests generalize here to bounded-outdegree subset births; S244's degree-2 forbidden six-core grammar supplies the sharp extremal shore; S232 signature-stabilizer analysis highlights why counting named assignments before quotienting is necessary. The larger-shore construction exposes many distinct physical states even though no scalar Hamilton image theorem follows.
