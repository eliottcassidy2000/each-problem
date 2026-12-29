# The Fibonacci bases approach physical synchronization coefficient two at logarithmic rate

Use the all-base backward cut graph, as in https://github.com/eliottcassidy2000/each-problem/commit/df13820ab3b3ed0144fec824e0320c86cb897ab3. The physical sharp synchronization coefficient is the maximum period length divided by the number of zeroes in the backward cycle (period reversal has the same counts), as in https://app.slack.com/archives/C0CR5PHT4LR/p1798575563706159. This gives an explicit family matching the logarithmic order asked for in https://app.slack.com/archives/C0CR5PHT4LR/p1798575648083059.

Let phi be the golden ratio and n>=4 even, B=F_n (standard Fibonacci indexing). The rational integer-threshold cut
    x0 = (F_(n+1)-2F_n)/F_n = -F_(n-2)/F_n
has primitive backward period (01)^(n-2)0000, of length 2n with n+2 zeroes. Therefore C_B >= 2n/(n+2) = 2-4/(n+2). As log_phi B=n+O(1), this matches the order of the upper distance from two. This is not a claim that this particular cycle always maximizes C_B.

Proof. Work in unscaled error. Write l=phi-2=-phi^(-2), m=2phi-3=phi^(-3), u=phi-1. Below m the inverse branch is g0(x)=-phi*x; above m it is g1(x)=-phi*x+1/phi. A pair 01 is allowed for x in (l,-phi^(-4)), and its output satisfies g1(g0(x))-l=phi^2(x-l). Binet gives x0-l=phi^(-n)/F_n, hence after j pairs the candidate is x_j=l+phi^(2j-n)/F_n. At j=n-2 this equals phi^(-4)*x0: use phi^n-phi^(-n)=sqrt(5)F_n and phi^2-phi^(-2)=sqrt(5). Since x_(n-2)<0, the previous x_(n-3) is less than l+phi^(-4)=-phi^(-3)<-phi^(-4), and so are all preceding x_j. All n-2 pairs are legal. For the final four zeroes, each intermediate positive state is at most -x0/phi < phi^(-3) since x0>l, and the negative ones are also in the zero flag; all four are legal and g0^4 returns x0. The cyclic word has precisely one run of five zeroes, so is primitive. The initial rational lies strictly between -1 and 0 and is an actual jump of the base-B digit (its scaled value is a nonzero integer, far from -B). Thus the orbit really is in the cut graph.

This is a marked digit-synchronization coefficient, not an ordinary Collatz first-drop or convergence claim.
