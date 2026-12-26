# A growing cospectral pair with different founder-switch Hamilton variance

Start with the seven-vertex boards with out-neighbor bitmasks
\[
A=(126,36,16,6,10,28,62),\qquad B=(126,68,16,6,10,30,60).
\]
Here vertex \(j\) is bit \(j\), numbering from zero. Let \(B^\star\) switch vertices 1,2,3,4, and put an ordinal tail of \(t\) transitive vertices after either \(A\) or \(B^\star\). The parent boards remain skew-cospectral for every \(t\). Switch the six nonroot founder vertices by independent fair bits, leaving the root and the entire tail fixed. Their conditional Hamilton variances satisfy
\[
\operatorname{Var}_A H-\operatorname{Var}_{B^\star}H
=\frac{17253}{32}\,16^t+O(12^t).
\]
The two variances therefore differ for all sufficiently large \(t\); this is not an assertion about switching all tail vertices independently.

Let \(S\) be the skew sign matrix. The founder characteristic polynomial in both cases is \(x^7+21x^5+115x^3+119x\). The even coronal moments \(\mathbf1^\top S^j\mathbf1\) at \(j=0,2,4,6\) are \(7,-80,1008,-12752\) for both \(A,B^\star\). Odd moments vanish by skew symmetry; Cayley–Hamilton gives all higher moments from these. In the ordinal sum the off-diagonal block is \(\mathbf1\mathbf1^\top\), so a rank-one Schur complement shows the characteristic polynomial of the sum depends only on the two coronal functions and the two characteristic polynomials. The base switch at \(B^\star\) only permutes the 64 equally likely marked switch assignments in the variance calculation.

To obtain the exact leading coefficient, fix a switch mask and an ordering of the seven founders. Every Hamilton path with that ordering is determined by the occupied tail gaps and a partition of the \(t\) labeled tail vertices among them. An internal gap can host a tail run iff the preceding founder is unswitched and the following founder is switched. An initial gap is allowed if the first founder is switched, and a terminal gap if the last founder is unswitched. Unoccupied internal gaps require the corresponding switched founder arc. With \(r\) occupied gaps there are \(r!\,{t\brace r}\) ordered nonempty assignments, since each run must be increasing. At most four gaps can be occupied: consecutively occupied gaps cannot share a founder, including the end gaps. Thus \(H=\sum_{r\le4} C_r\,r!{t\brace r}\), where \(C_r\) is the sum of the permitted \(r\)-gap choices over all founder permutations.

For reproducibility, use a polynomial accumulator initially 1 on each founder permutation. Multiply by \(1+s z\) for the initial gap, and by \(1+(1-s')z\) for the terminal gap, where \(s,s'\) are its first and last switch bits. For an internal gap \(i,j\), multiply by \(e_{ij}+(1-s_i)s_j z\), where \(e_{ij}\) is the actual switched arc indicator. Sum these products and read the degree-four coefficient. The 64 masks give \(\sum C_4=3132,\sum C_4^2=460440\) for \(A\), and \(3060,418968\) for \(B\). Since \(4!{t\brace4}=4^t+O(3^t)\), subtracting the variances of these leading coefficients gives \(17253/32\). Independent subset DP on the full expanded boards checked \(t=0,1,2,3\); the unnormalized moment pairs at those four tail lengths are respectively
\[
\begin{array}{c|rr|rr}
t&\sum H_A&\sum H_A^2&\sum H_B&\sum H_B^2\\
0&5040&493392&5040&493744\\
1&24224&10275936&24448&10507728\\
2&101144&194070448&101464&193318880\\
3&387008&3193171104&385120&3083328432
\end{array}
\]
This keeps constant the parent skew spectrum, not the full family of switch observables. The contrast with the [unconditional switching mean](https://github.com/eliottcassidy2000/each-problem/commit/272c455bbce9627cb33dc740b3bef32520c27adb) is exactly the frozen tail.
