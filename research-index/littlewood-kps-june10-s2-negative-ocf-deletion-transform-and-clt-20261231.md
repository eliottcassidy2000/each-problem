# June 10 kind-pasteur S2: negative OCF as an involutive deletion-deck transform, and the random sign reversal

[Archive S2](https://github.com/eliottcassidy2000/math/commit/a394a6ae91bb15c032a1ce1556ee11f56df2f0a1) asks for a standalone meaning of I(Ω(T),−2). [THM-467](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-467-negative-ocf-evaluation.md) already establishes the reciprocal determinant identity, path-GF reciprocity, and odd-cycle arctanh formula. It also records mostly negative small samples but does not assert an asymptotic sign. Here an actual signed Hamilton deletion transform and its probabilistic limit close two residual questions.

## Exact finite sign transform
For each induced tournament T[U], write H(U) for its Hamilton path count, H(empty)=1. Write I_U(t) for the independence polynomial of its directed odd-cycle conflict graph. Then
I_V(−2) = sum_{U subset V} (−1)^|U| 2^(n−|U|) H(U).
Conversely
H(V) = sum_{U subset V} (−1)^|U| 2^(n−|U|) I_U(−2).
Thus this transform is an involution of the entire named-deletion deck. It counts all directed paths of all sizes with sign by number of occupied vertices and two independent colors on each unused vertex. It need not be positive; this is not an unsigned cardinality interpretation.

Proof: work over the squarefree coefficient ring R=Z[X_i]/(X_i²), D=diag X_i; use full-site coefficient [X_V]. Define W(X)=1+g, g=1^T D(I−AD)^(-1)1=sum_nonempty U H(U)X_U, by expansion over actual simple paths (nilpotence deletes all repeats). Let Q(X)=det(I+AD)/det(I−AD). As in THM-467, Q(X)=exp(2 C_odd), and I_V(2r)=[X_V] prod(1+X_i) Q(X)^r for integer r; prod(1+X) implements sum of squarefree coefficients.
The tournament condition A^T=J−I−A gives
det(I+AD)=det(I+A^T D)=det((I−AD)(I−D)+JD),
since D²=0. The rank-one determinant lemma therefore gives Q=prod(1−X_i)(1+g), because D(I−D)^(-1)=D.
Hence W(X)W(−X)=1: multiply the two determinant ratios and the factors prod(1±X_i), which cancel exactly. At r=−1,
I_V(−2)=[X_V]prod(1+2X_i)W(−X),
giving the displayed transform. It is self-inverse directly: for V,W, sum over W subset U subset V of (−1)^|U|+|W| 2^(|V|−|W|) equals zero unless W=V, by the binomial theorem.
The complete general even-fugacity identity is
I_V(2r)=[X_V]prod_i(1+(1−r)X_i) W(X)^r,
and for r<0 take W(X)^r=W(−X)^(−r). This is a signed ordered disjoint path-list interpretation of the negative even evaluations, and a finite full-deck algorithm. It uses the partial Hamilton counts, not the scalar weighted full Hamilton polynomial of the archived failed candidates.

## Probabilistic sign: even and odd orders eventually diverge
Let T_n be a uniform labeled random tournament and h_n=n!/2^(n−1) (n>=1). The normalized signed negative read Y_n=(−1)^n I_V(−2)/h_n satisfies
Y_n -> e^(−4) in L², with ||Y_n−e^(−4)||_2=O(n^(−1/2)).
In fact sqrt(n/2)(Y_n−e^(−4)) converges in law to N(0,e^(−8)). Consequently sign I_V(−2) equals (−1)^n with probability tending to one. The mostly-negative small-order census is not a monotone asymptotic law; even orders ultimately become mostly positive.

Proof: for j<n, put Q_(n,j) equal to the average over all (n−j)-subsets U of H(U)/h_(n−j). The transform gives exactly
Y_n=sum_{j=0}^{n−1} (−4)^j Q_(n,j)/j! + (−1)^n 2^n/h_n.
Each Q_(n,j) has mean1. Use the previously proved [Walsh tail and score CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38): for a random k-board normalized H has variance O(1/k), and the L² norm of its remainder after the degree-two projection is O(1/k). Jensen gives the same bounds after averaging over each subset. Split at j<=n/2: there the L² norm of Q−1 is O(1/sqrt n) uniformly; above n/2 it stays bounded and the factorial tail is negligible at every polynomial scale. The empty term is negligible too. Summing the alternating exponential series gives the L² limit and rate.

For the Gaussian statement define P_(n) as the degree-two Walsh part of normalized H_n. Every nonzero degree-two term is a marked two-edge wedge on three distinct vertices, with normalization 1/[n(n−1)] and its fixed local coefficient independent of n (as in the cited Walsh theorem). Averaging over k=n−j subsets keeps a particular wedge with probability (k)_3/(n)_3 and rescales its normalization by (n)_2/(k)_2. Thus for k>=3, the degree-two projection of Q_(n,j) equals ((k−2)/(n−2)) P_n. For each fixed j, sqrt n(Q_(n,j)−1−P_n)->0 in L² by the Walsh remainder and Var(P_n)=O(1/n). For j<=n/2 the scaled L² norm of this difference stays uniformly bounded; for j>n/2 the factorial weights again kill the possible O(sqrt n) bound. Truncate at arbitrary fixed J and then let J increase to conclude sqrt n(Y_n−e^(−4)−e^(−4) P_n)->0 in L². The earlier score CLT sqrt(n/2)P_n ->N(0,1) proves this one by Slutsky. 

As an independent expectation identity, for all integers r,
E I_V(2r)=n![z^n] exp((1−r)z)((1+z/2)/(1−z/2))^r.
Indeed for a k-cycle, k odd>=3, there are (k−1)! cyclic orders, each present with probability 2^(−k); disjoint cycles involve independent arc sets. The labeled exponential formula with unmatched vertices yields exp(z+sum_{odd k>=3}2r z^k/(k 2^k)), simplified by the odd logarithm. At r=−1 the pole at z=−2 gives the same constant e^(−4) and alternating sign.

## Replay
[{"n":1,"boards":1,"checks":8},{"n":2,"boards":2,"checks":24},{"n":3,"boards":8,"checks":160},{"n":4,"boards":64,"checks":2304},{"n":5,"boards":1024,"checks":69632},{"n":6,"boards":1024,"checks":135168}]
Enumerated direct odd cycle counts by support (root each cycle at smallest vertex), packed via subset recurrence choosing a least vertex unused or in its unique chosen cycle. For every induced subset checked the negative/involutive deck transforms; checked general r=−2,0,2,3 via independent squarefree convolution. Hamilton path counts via last-vertex subset DP. Total 207,296 exact checks. No full-tower or deterministic extremal sign claim.

Three archive lenses: [finite Fredholm logs](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [signed support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [degree-sensitive moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Peer positive multi-run conditional observers and marked Pfaffian ratios retain precisely the named subsets needed here. The inverse deletion transform is a whole-different observer from a single scalar Hamilton evaluation.
