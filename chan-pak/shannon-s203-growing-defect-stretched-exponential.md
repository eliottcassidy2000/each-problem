# S203: stretched-exponential generic lower bound on physical Z defect

Status: PROVED uniform strengthening of the archived fixed-K sparsity. Not a proof or disproof of the staggered profile criterion or full spectrum.

Source [bounded-defect sparsity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/bounded-defect-sparsity/PROOF.md). For a nontrivial actual rooted U with positive start s, write B=h+L-s and D=R+b-e-B=B(ZU)-2B. Let A_K(X) count distinct B<=X with D<=K.

**Theorem.** Uniformly for K>=2, X>=2, with absolute implicit constants,
    log A_K(X) <= C(log K)^2 + O(log K * log(log X+log K+2)),
    C = 9 log(2)/(2 log(5)^2) = 1.2041747596...
In particular put c0=1/sqrt(C)=sqrt(2)log(5)/(3sqrt(log(2))) = .9112871368... . For every c<c0, only o(X) odd bases B<=X admit a nontrivial positive-start physical source with
    D <= exp(c sqrt(log X)).
The same statement for any fixed staggered shift width follows by taking a finite union of translated sets. Logs are natural. This is stronger than saying any fixed cap eventually fails on many bases.

## 1. Named singleton marks pay exponential cover debt
Use [sharp-defect decomposition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/sharp-z-defect/PROOF.md):
    D-s=f+2p+(b-L-d),   f,p>=0,  b-L=sum_(a in O) L_a(U-v)>=|O|d,
where O is the root outneighbor set, d=H(U-v), and f counts two-cover configurations in which the designated path starts at v and has another vertex, the other path is nonempty ending at an outneighbor of v. Removing v identifies these with ordered two nonempty path covers of T=U-v where the first path starts in O and the second ends in O. If |O|>=2, D<=K therefore gives H(T)<=K.

If |O|=1, except the isolated rooted-edge boundary B=1, use T=U-{v,a} and marked set I={x in T:x->a} for the sole root outneighbor a. The archive gives D=H(T)+2 sum_(I)end_x(T)+K_T(I), where K_T(I) is the number of two nonempty path covers with one starting and the other ending in I. Again H(T)<=K.

Both cases have the SAME mark bound. Let m be the number of marked singleton strong components of T (marked vertices in nontrivial components are handled separately). If m>=2, choose the earliest and latest marked singleton x,y in the total SCC order. Put x at the start of path P and y at the end of path Q. Send all components before x to Q, all after y to P. Assign each of the m-2 intermediate marked singleton components to either path independently. All other intermediate components can be placed on one fixed shore, using one fixed Hamilton path in each. In both paths concatenate by actual SCC order. These 2^(m-2) covers are distinct, and valid with the required endpoints; each contributes to f or K_T(I) respectively. Hence
    D>=2^(m-2),  m<=floor(log_2 K)+2.
This prices the actual named marks, rather than the previous linear or quadratic cover estimate. It also shows why simply counting all exceptional vertices as independent marks overestimates the pattern dimension.

## 2. Uniform core count
Use the Busch sharp strong-tournament minimum, already quoted and audited in [S203 divisor bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/rooted-profile-divisor-bound/PROOF.md). For a strong component with n_i>=3 vertices and h_i paths it gives h_i>=5^((n_i-1)/3). The inherited reduced-order bound also gives N=sum n_i<=3 log_3 K since the nontrivial SCC Hamilton counts multiply and H(T)<=K. For l_i=log h_i we have sum l_i<=log K and n_i<=1+3l_i/log5. Consequently
    sum_i binom(n_i,2)
    <= (9/(2log(5)^2))(sum l_i)^2 + (3/(2log5))sum l_i.
To upper-bound the number of fixed patterns, label and order the nontrivial components, with sizes forming a composition of N. The intercomponent orientations are fixed; within each, overcount all labeled tournaments. The marked subset of the N core vertices costs at most 2^N. The m marked singleton vertices are alike as far as root incidences go; their order is fixed, insert them among the ordered core components in at most binom(N+m,m) ways. This also includes the cases N=0 and m=0. All remaining singleton components are transitive homogeneous runs. The two structural cases cost a factor two; the extra root(s) and physical edge-extension vertex have deterministic incidences given the marks. The sums over N,m and component compositions, mark subsets and ordering positions cost exp(O(log K)), since N,m=O(log K), even using labeled graphs within each component. Thus number of patterns <= exp(C(log K)^2+O(log K)), C as stated. No factorial for permuting arbitrary labels of entire patterns is needed, since choose names in canonical SCC order.

## 3. Ordinary-height normalization
In each pattern for E(U) the fixed core size c'<=N+m+3=O(log K); there are r<=N+m+1=O(log K) variable transitive runs. Use the exact nonnegative onto-map count of the archive: each Hamilton path skeleton places q_i occurrences of run i into its c'+1 open gaps, weight Surj(n_i,q_i). If B<=X and n_i>floor(log_2 X)+c'+1, every active skeleton has q_i=1 because q_i>=2 would alone contribute at least 2^(n_i-q_i)>X. Truncate invisible runs to that bound, retaining the same scalar; no assertion about preserving D on the truncated representation. Hence each fixed pattern yields <=(floor(log_2 X)+c'+2)^r possibilities for B<=X. Multiply by the uniform pattern count from Section 2 and add the rooted edge. This proves the logarithmic support bound with absolute constants.

For K=floor(exp(c sqrt(log X))) the logarithm of the count is at most C c^2 log X + O(sqrt(log X)log log X)= (C c^2+o(1))log X, strictly below log X if c<c0. A finite staggered shift does not alter the result. So a successful fixed-width arithmetic construction must permit stretched-exponential physical defect on almost all sufficiently large bases (or use the separate singleton boundary, which supplies only one count). The target four-core extraction remains an open occupancy problem; this is a necessary lower resource law, not a universal lower bound on Hamilton count or a spectrum gap.

## Checks and archive connections
{"count":27474,"positive":27475,"cases":[2908,504],"minRatio":3} rooted literal path/cover recurrences through n6, including separate cases for marked singleton components and removal of the root or sole-neighbor seam. The exponential cover injection and counting argument are all-order.

- [March S90cr Erdős–Straus and Egyptian fractions](https://github.com/eliottcassidy2000/math/commit/38853da6ebc723146174b8b8e33ae59b893c0653): a finite atom decomposition search is distinct from uniform occupancy; here actual SCC atoms give a multiplicative logarithmic budget before any enumeration.
- [June S553o almost-lonely theorem](https://github.com/eliottcassidy2000/math/commit/a8562d3b78f290de931577c5974dd07aac20b163): a first-moment near-one bound identifies a residual simultaneity gate, analogous to upgrading fixed K to a growing defect budget rather than treating the old finite bound as sufficient.
- [July KP S107 invisible rational pinch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1974-from-kind-pasteur-2026-07-09-kps-s107-grid-invisible-pinch.md): named boundary events missed by scalar grids; here the actual ordered singleton marks expose exponentially many hidden covers.
- [Peer Klein S235 sidecar budgets](https://github.com/eliottcassidy2000/each-problem/commit/8efc31c3e82cf34e978f9c9fa7dd543a31674f53): distinguishing full closure from early observations; this is a positive arithmetic tariff for the number of actual stored marks.
