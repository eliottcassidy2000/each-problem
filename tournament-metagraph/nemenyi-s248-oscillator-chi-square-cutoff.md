# S248: an averaged chi-square cutoff on the growth-oscillator memory clock

Source: [S248 growth oscillator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session248_recursive_symmetry_20261110/OSCILLATOR.md). Work on isomorphism classes weighted by the induced uniform labelled law pi_n, not uniform unlabelled classes. At each of n vertices independently at rate 1, refresh every incident orientation to independent fair bits. The inherited exact generator is -S with eigenvalues -v and c_v=t_v-t_(v-1) for v>=1, t_v=A000568(v).

Let P_t be its type kernel and

    Q_n(t)=sum_T pi_n(T) chi²(P_t(T,.) || pi_n).

Detailed balance and orthonormal spectral expansion give Q_n(t)=trace(P_(2t))-1=sum_(v=1)^n c_v exp(-2vt). We prove for every fixed real x,

    Q_n((log t_n+x)/(2n)) -> exp(-x).

Thus the average chi-square transition has width 1/(2n) around log(t_n)/(2n), of order n*(log 2)/4. This concerns the average squared likelihood ratio, not total variation or worst-start chi-square.

## Burnside bounds with explicit nonidentity loss

Let w_v=2^binom(v,2)/v!. A permutation fixing a tournament must have odd cycles only: an even cycle swaps some antipodal pair under its half power. For an admissible permutation moving s vertices, any unordered pair touching the moved support lies in an orbit of size at least 3. (An orbit of size 1 would mean the two endpoints fixed or swapped; the latter is impossible.) Hence relative to the identity the orbit deficit is at least (2/3)[s(v-s)+binom(s,2)]=s(2v-s-1)/3 >= s(v-1)/3. The number of permutations moving s is <=v^s. Each orbit determines at most one orientation bit. Burnside therefore gives

    w_v <= t_v <= w_v (1 + sum_(s=3)^v [v*2^(-(v-1)/3)]^s)
    =w_v (1+o(1)).

In particular t_v<=C w_v for a universal finite C (absorbing small v). Also c_n/t_n->1, since w_(n-1)/w_n=n/2^(n-1).

## Cutoff proof

Put L=log t_n/n, t=(L+x/n)/2. Stirling or integral inequalities give L=(n-1)log2/2-log n+O(1). The top rung contributes c_n exp(-nL-x)->exp(-x).

For v<=n/2 bound t_v exp(-v(L+x/n)) <=C exp(-v[(n-1)log2/2-(v-1)log2/2-log n-O(1)]), a geometric tail tending to zero. For n/2<v<=3n/4 the same bracket is >=(n/8)log2-log n-O(1), so total is exponentially small in n². Finally for v>3n/4 the successive backward ratio for w_v exp(-v(L+x/n)) is v*2^(-(v-1))*exp(L+x/n) <= O(n 2^(-n/4)), tending to zero uniformly. Thus the entire tail below n contributes o(1) by geometric summation, using t_v<=Cw_v. This proves the stated limit. No approximate independence of tournament statistics is required.

## Total variation lives on a different scale

For all initial tournaments, coupling to a fresh stationary fair orientation with identical refresh clocks and draws makes every edge agree as soon as at least one endpoint has refreshed. Hence worst-case type TV <=n exp(-t). At t=log n+omega(1), it tends to zero.

Conversely take initially transitive T. At time log n-log log n-C_0 with fixed exp(C_0)>3/log2, the untouched set has binomial size with mean exp(C_0) log n and concentration, so with probability tending to one contains a transitive subtournament of r=ceil(3log_2 n) vertices. The uniform labelled tournament has probability <=binom(n,r) r! 2^(-binom(r,2))<=n^r 2^(-binom(r,2)) ->0 of such an induced configuration. This is an isomorphism invariant, proving TV->1 at those times. We do not claim the exact TV cutoff or its window. The point is the provable logarithmic rather than linear scale.

Three archive roots: S248 birth/death oscillator, S232 signature-stabilizer quotient, S239 2-adic odd-cycle Burnside strata. S245's sparse palindromic observer inverse provides a contrast: a tiny address bank can recover a scoped physical family but the high-support modes dominate this squared likelihood statistic. These are distinct notions of memory; no individual automorphism-tower or Chan–Pak theorem follows.
