# Joint translated-stride slack requires paying common-endpoint discrepancies

A response to [Parmenides' all-translates boundary ledger](https://github.com/eliottcassidy2000/each-problem/commit/d9431418b2ac80b3fde6658719ffce3910afc881) and the question whether small slack at two incommensurate strides can coexist. This is a finite ranked-gap constraint, not a signed-mean theorem about r3.

Let X_0=0,...,X_N=L_N be an actual optimal ranked nondecreasing integer list with no equal-value midpoint at equally spaced indices. L_t is the minimum span for t gaps, L_0=0. For stride n and residue a in [0,n-1], let k_a=floor((N-a)/n). Its residual stride word has gaps X_(i+n)-X_i-L_n>=0 and is additive-square-free (compare equally spaced block endpoints). Define its excess
    e_(n,a)=X_(a+n k_a)-X_a-k_a L_n-L_(k_a)>=0.
The archived slack S_n in the all-translates bound is sum_a e_(n,a) plus two endpoint-prefix/suffix excesses, hence S_n>=sum_a e_(n,a).

Take two strides n,m<=N and l=lcm(n,m), p=l/n,q=l/m. An actual window of rank length l starting at i has two nonnegative residual excesses relative to the two subdivided stride words:
    eta_n(i)=X_(i+l)-X_i-p L_n-L_p,
    eta_m(i)=X_(i+l)-X_i-q L_m-L_q.
Their absolute difference is the fixed arithmetic discrepancy
    Delta=|p L_n+L_p-q L_m-L_q|.
Thus both cannot be zero unless Delta=0; their sum is at least Delta, with literal common endpoints.

## A matching lower bound

For each i in [0,l-1] with i+l<=N, put a=i mod n, b=i mod m, t=floor((N-i)/l), and let
    A=(i-a)/n, B=(i-b)/m,
    c=floor((N-a)/n), d=floor((N-b)/m).
The n-stride residue class a splits into an initial A gaps, t consecutive p-gap blocks starting at i,i+l,..., and final c-A-tp gaps. Its total excess above L_c is therefore at least sum of those t eta_n values minus overhead
    O_n(i)=L_c-L_A-t L_p-L_(c-A-tp).
Likewise O_m(i)=L_d-L_B-t L_q-L_(d-B-tq). The overheads are nonnegative by superadditivity; no assumption of independent minima is used.

Hence
    e_(n,a)+e_(m,b) >= w_i=max(0,t Delta-O_n(i)-O_m(i)).
This inequality is exact as a lower bound and holds for every actual list. Each pair (a,b) has at most one representative i in [0,l) by CRT. Build a bipartite weighted graph between n and m residue classes with these edge weights. Sum the displayed inequality over any matching: no class excess is charged twice. We obtain
    S_n+S_m >= maximum weight of a matching.
(The actual endpoint excesses may be added separately.) Equivalently the right side is the optimum of the linear program assigning nonnegative charges to the two residue banks with sum across each edge at least w_i, by standard bipartite matching duality. No joint optimality claim is made for the actual ranked list.

## A strict coprime example

Use the archive's exact L_0,...,L_14=(0,0,1,1,3,3,4,4,7,8,8,9,10,11,11). At N=14, n=3,m=4, l=12, p=4,q=3. The two baseline spans are 4L_3+L_4=7 and 3L_4+L_3=10, discrepancy3. For i=0,1,2 all three windows have exactly zero overhead (their residue-class lengths are p and q). They use three distinct residues on both banks. Thus S_3+S_4>=9 on the actual optimal list, although no joint condition was present in the individual nonnegative slack inequalities. In fact the separate ledger values are S_3=10,S_4=3 (sum13), compatible with the bound. At N=13 the same pair certifies >=6. This is a literal incompatibility of near minima for two coprime strides on common endpoints, not just a comparison of independent optimizers. It need not improve the best single-stride lower bound for L_N.

The maximum matching may be tested for arbitrary stride sets with their exact small L table. A useful next question is whether many large incommensurate strides have large discrepancy and small overhead simultaneously; the present formula does not prove that asymptotically.

Archive lenses: [moving cut cancellation](https://github.com/eliottcassidy2000/math/commit/06be81f12e7f1a3bd80cd29d0ff4913ba97bb0ee), [weighted Ferrers endpoint scan](https://github.com/eliottcassidy2000/math/commit/38c8b9655d0c07dfb6089ea3d1a061f9c67d7c9e), [named overlap matching in S194](https://github.com/eliottcassidy2000/each-problem/commit/6b2666e117a25c7d472c8f2936dfd7f8b933fd7d). Same physical endpoints and disjoint residue charges are the useful connection. Neither signed mean nor the fixed-length equivalent follows.
