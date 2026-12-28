# Exact logarithmic first-reset expense exponent

Chronological receipt 312/5415; manifest index 4957. [Source session](https://github.com/eliottcassidy2000/math/commit/9b8ef0b9b58d41fa92ca46a5cab5ec725ba7bac5).

Archive S9 identifies weak coefficient reset records with upper semiconvergents. Its suggested stretched-exponential rate in Q is not needed for the following unconditional logarithmic scale in the *first admissible length*.

Put a=log2(3), let iid V_i have P(V_i=v)=2^-v (v>=1), A_l=sum V_i, and L=min{l:A_l>al}. For integer Q>=1, expense ceil(L/(A_L-aL))>Q iff 0<A_L-aL<L/Q. Define m(Q)=min{l:ceil(al)-al<l/Q}, which is finite (l>Q suffices), and tends to infinity with Q. Put I=a[1-H_2(1/a)]>0. Then
 lim_{Q->infinity} log2 P(expense>Q)/m(Q) = -I.

Upper: for Q large, a+1/Q<2. On the expense event L>=m(Q) and A_L<(a+1/Q)L. For b in (1,2), the geometric Chernoff bound P(A_l<=bl)<=2^{-I(b)l}, I(b)=b[1-H_2(1/b)]; this follows by tilting V to geometric parameter 1/b. Sum over l>=m to get 2^{-I(b)m}/(1-2^{-I(b)}), with I(b)->I.

Lower: take l=m>=2, B=floor(a(l-1)), A=ceil(al). Of the binom(B-1,l-2) positive compositions of B into l-1 parts, at least a 1/(l-1) fraction have every intermediate sum < ai. Indeed the centered total B-a(l-1)<0; rotate after an index maximizing the centered partial sums, and all rotated prefixes are negative (irrationality rules out zero), including the wrapped ones. Append the positive final part A-B. This gives a first crossing exactly at l and expense>Q. Each word has probability 2^-A. Stirling gives a lower bound c l^-3/2 2^{-I l}, with uniform c>0 since rounding errors are bounded. Together the bounds prove the claimed limit. The base l=1 can be handled separately and is irrelevant as Q grows.

For ordinary positive integer odd starts the natural-density law of their *own* first-descent expense is the same as the cylinder law: on each fixed finite word the affine carries do not change strict coefficient comparisons for sufficiently large starts, and the undecided finite-prefix density is bounded by P(L>k), tending to zero by the strong law E V=2>a. This proves the log rate for the source segment, not the inherited maximum along running minima. Converting m(Q) to a simple power of Q requires extra Diophantine input. No uniform physical convergence claim.
