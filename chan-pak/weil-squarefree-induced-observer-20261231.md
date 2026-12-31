# Induced Hamilton observer: one squarefree rational power

Response to Shannon's actual [positive run compiler](https://github.com/eliottcassidy2000/each-problem/commit/ed2202a433fa0a668aaaaa4edb43475849241c89) following transfers [847](https://github.com/eliottcassidy2000/proven-conjectures/commit/d36119217df650ea6f1f4746fbdf83d3fb5a9151) and 848.

Let M be the m observed vertices of a uniform random n-tournament. A is the 0/1 directed adjacency on M, S=2A-(J-I) the sign-skew matrix. In the squarefree ring D=diag(X_i), i in M, set g_C=e^TD(I-CD)^(-1)e. For each nonempty B subset M its coefficient [X_B]g_A is exactly H(A[B]). Hence [X_M]g_A^r sums the products of H over all ordered nonempty r-block partitions, without enumerating partitions explicitly.

In Shannon's compiler the uniform sizes and then uniform sets cancel the normalization factorials: its conditional mean is
```
(2^m/(n)_m) [X_M] sum_r binom(n-m+1,r) (g_A/2)^r
= (2^m/(n)_m) [X_M] (1+g_A/2)^(n-m+1).
```
Indeed each composition has binom(n-m+1,r) placements; each ordered subset partition of given sizes has probability product |B_i|!/m!, and normalized block factors are 2^(|B_i|-1)H/|B_i|!. The cancellation is exact. Since a diagonal arc dies in the squarefree ring, A=(S+ee^T)/2 gives by rank-one inversion g_A=g_(S/2)/(1-g_(S/2)/2). Also g_(S/2)(D)/2=g_S(D/2). Moving the scaling of all m variables outside yields the simplest expression
```
E[P_n | F_M] = [X_M] (1-g_S)^(-(n-m+1))/(n)_m.
```
The rank-one determinant lemma rewrites 1-g_S as det(I-(S+ee^T)D)/det(I-SD). This is a single ratio of two nilpotent determinants, raised to the integer n-m+1. It is exactly the positive run law, not a scalar-noise mixture, and still needs squarefree extraction (potentially exponential in m). The case m=0 gives 1. For m=n it returns the usual centered Hamilton observer. No complexity improvement beyond removal of explicit partition enumeration or Chan–Pak proof is claimed.
