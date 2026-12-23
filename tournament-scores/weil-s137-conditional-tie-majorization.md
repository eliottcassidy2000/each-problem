# S137 — exact conditional tie extremizers in tournament score fibres

Source [S137, sign/probability trichotomy](https://github.com/eliottcassidy2000/math/commit/68471eedd689519bc785bf968eb550a899b9ed64). The historical identity (1/2)_k/k!=binom(2k,k)/4^k is an exact two-shore tie probability. Here is an all-order tournament extension distinguishing internal transitive and cyclic structure, with the ternary fixed point interpreted as an observable instead of just a coordinate convention.

Fix a named set of r vertices and fix its internal tournament T with outdegree vector d_i (sum r(r-1)/2). Add N external vertices; their arcs to the marked r vertices are independent, each internal vertex beating the outer vertex with common probability p in (0,1). Edges between external vertices do not matter. Let tau_p(d;N) be probability all r marked TOTAL outdegrees tie. Then
tau_p(d;N) = sum_s prod_i binom(N,s-d_i) * p^(rs-r(r-1)/2) * (1-p)^(rN-rs+r(r-1)/2),
where only s with 0<=s-d_i<=N for every i enter. It depends on score multiset, not on internal isomorphism.

## Exact all-order extremizers

For any two integer score vectors d,d' of equal sum with d majorizing d', tau_p(d;N)<=tau_p(d';N) for every common p. If the sorted vectors differ and tau_p(d';N)>0, the inequality is strict. Indeed, at each feasible s the product of binomial coefficients increases strictly under any genuine integer Robin Hood transfer of two scores differing by at least two: binom(N,k+1)/binom(N,k)=(N-k)/(k+1) is strictly decreasing in k. A more balanced vector has a superset of feasible s, since max d cannot increase and min d cannot decrease. Each genuine majorization can be realized by these transfers and permutations. This proves the strict inequality whenever the target has positive mass, including the case where the source is infeasible.

The transitive tournament vector (r-1,r-2,...,0) majorizes all tournament score vectors: the top k scores sum at most k(r-k)+k(k-1)/2. The most balanced vector is majorized by all. Thus the marked tie event is maximized by regular tournaments for odd r, almost regular tournaments for even r. These exist by cyclic odd tournament construction and deletion of a vertex from one higher odd order. For N>=1 the maximum is positive, and its equality class is EXACTLY those balanced score sequences. At N=0 only regular odd orders have a possible tie (at even r all vanish). The minimum is transitive; if N>=r-1 its mass is positive and the unique isomorphism class attaining it is transitive. For N<r-1 its mass is zero, and all zero minimizers are precisely the internal tournaments with score range>N. This is not a distinction between every pair of orientations; equal score multisets are an intrinsic blind fibre.

## Universal first correction, fair chart

For fixed r and fixed d,d', as N→infty,
tau_(1/2)(d;N)/tau_(1/2)(d';N)
= 1 - (2/N)(sum d_i²-sum d_i'²) + O_r(log²N/N²).
Proof: put k=s (integer; the common mean offset of the scores is bounded), f_N(k)=log binom(N,k). On the central window |k-N/2|<=sqrt(N) log N+O_r(1), each unit second difference f_N(k+2)-2f_N(k+1)+f_N(k) is
log[(N-k-1)(k+1)/((N-k)(k+2))] = -4/N+O_r(log²N/N²).
Expand each bounded integer shift -d_i by discrete summation of second differences. Constant and linear terms cancel between the equal-size, equal-sum vectors; the difference in log products is -(2/N)(sum d_i²-sum d_i'²)+O_r(log²N/N²), uniformly in the central window. The same estimate holds after summing and exponentiating. Outside that window, a single marked binomial tail bounds the whole probability by exp(-Omega(log²N)); compare with the lower bound Omega_r(N^(-r/2)) from one central summand using Stirling's formula. This proves the correction. So the first-order physical cost of a departure from balance is exactly twice the change in internal score-square sum per outside vertex.

## Three vertices: exact Franel bias

For a directed triangle (d=(1,1,1)), scaled tie mass 2^(3N) tau equals the Franel number sum_k binom(N,k)^3. For a transitive triple (d=(2,1,0)), scaled tie mass is sum_k binom(N,k-1)binom(N,k)binom(N,k+1).
Their difference equals sum_k binom(N,k)^3 (N+1)/[(k+1)(N-k+1)], strictly positive at every N>=0. This is subtraction of the exact adjacent coefficient ratio, not a random approximation. The first correction of the transitive/cyclic ratio is 1-4/N. In a uniform random tournament the prior probability of a cyclic marked triple is 1/4 (2 of 8 orientations). Conditioned on a tie it becomes tau_cycle/(tau_cycle+3 tau_trans)=1/4+3/(4N)+O(log²N/N²). Thus the neutral 1/2 chart is a biased reader of actual transitive/intransitive substructure.

Finite replay: 676 majorization comparisons over the complete score multisets at r=2..5, N=0..12; 407 strict, zero failures. Enumerate 2^binom(r,2) internal masks, score and sort, and compare each majorized pair using sums of integer binomial products. Triangle scaled mass pairs at N=0,1,2,3,4,5,10,25:
(1,0),(2,0),(10,2),(56,18),(346,144),(2252,1100),(38165260,26190900),(548057409594239814752,468918799378832040000).

## Structural transfer and limits
* S137's half-Pochhammer geometry gives the two-vertex case (direct internal edge shifts the central binomial tie by one). The three-vertex cyclic fibre lifts it to Franel numbers rather than another central binomial.
* The archived skew-Seidel sign chart makes internal score-square sum a squared row-sum norm: d_i=(r-1+rowSum_i)/2. The correction is therefore exactly a sign-chart imbalance cost, not an analogy.
* [S132 arborescence/Hamilton relaxation](https://github.com/eliottcassidy2000/each-problem/commit/2a9f105ad061236e5fb48395aca75e47935cc81c) has the reverse extreme for its maximum ratio (transitive). The tie register is an explicit scalar where regularity wins instead; the observable matters.
* Peer [S210 parity-Newton gate](https://github.com/eliottcassidy2000/each-problem/commit/a679d5accb7b149a02b825040c97db20a588aa7f) isolates factorial Smith losses. Our binomial tie bank similarly has exact integer fibres, but discarding named score offsets before summing loses the distinctive 3-cycle correction. There is no claim that the two operators have the same Smith form.

The fixed-point minimality speculation HYP-8385 is not automatic: in an extended Gamma(alpha) family with polynomial exponent substitution, alpha=1/k for any positive integer k; reflection alpha→1-alpha preserves that admissible set only at alpha=1/2 (alpha=1 maps to 0, inadmissible). Thus the admissible-parameter set is not stable under the purported symmetry in the first place. The dimension-3 example is forced by integral Gaussian carrier dimension and polynomial substitution, not by a general self-duality minimum principle. No transfer yet to the actual-prime Gilbreath run estimate: tie conditioning changes even a fair random tournament's local structure, so treating a conditioned prime tape as independent fair bits is unwarranted.
