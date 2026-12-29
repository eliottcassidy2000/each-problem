# Minimal reversible linear dilation of the three binary ranks

Corpus C068 (lines 26801–27200) places ranks 0,1,2 alongside triangular/square/hexagonal Euclidean tilings and order-three F4 rotation on the three nonzero two-bit labels. Rank-changing cyclic operation cannot be conjugacy on a fixed two-bit endomorphism (rank invariant), but has an exact minimal reversible dilation.

Let V be a finite-dimensional F2-space, U a two-dimensional input subspace, K an environment complement, P:V->U projection along K. Require invertible W of order three whose compressed maps P W^j|_U have ranks 2,0,1 for j=0,1,2 (or the reversed order). The minimum total dimension is FIVE.

Lower bound: rank zero at j=1 means WU subset K, so dim K>=2, dim V>=4. If dim V=4, WU=K. Then W²U intersect K=W(WU intersect U)=W(K intersect U)=0, forcing rank two at j=2. Reverse W if zero is at j=2. Thus dimension at least five.

Construction: basis a,a',b,b',f and W(a)=a', W(a')=a+a', W(b)=b', W(b')=b+b', W(f)=f. Take U=span(a+f,b), K=span(a'+f,b',a+a'+f). These five listed generators are independent, so P is defined. WU subset K, while W²(a+f)=a+a'+f in K and W²b=b+b' projects to b. Hence ranks exactly 2,0,1, W³=I. Resetting the environment at each step is not this reversible operation; it must be retained physically. The three rank states can cycle using three environment bits and two input bits, not on a naked two-bit order-three conjugacy. No claim of Collatz descent or actual geometric equivalence.
