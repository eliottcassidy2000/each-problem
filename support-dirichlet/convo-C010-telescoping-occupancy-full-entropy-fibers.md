# Every interior telescoping reciprocal mass has a full-entropy fiber at every prescribed natural density

Corpus pass C010 (lines 3601–4000, source kept private). The older [support-Dirichlet atlas](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-2005-support-dirichlet-automatic-tournament-atlas.md) distinguishes a profile from a scalar; the present result quantifies how badly the scalar can fail to identify its support.

Put w_n=1/[n(n+1)], W(a)=sum_{n>=1} a_n w_n for a binary support. Give binary sequences the metric 2^{-first differing index}. For every x strictly between 0 and 1 other than 1/2 and p in [0,1], there is a sequence with W(a)=x and natural density p. For 0<p<1, the set of all such sequences has Hausdorff dimension exactly h_2(p)=-p log_2 p-(1-p)log_2(1-p). The same statement holds inside every finite cylinder fixing at least the first bit, whose remaining mass x minus its fixed prefix lies strictly between zero and its full remaining tail. For p=0,1 the dimension is zero. Thus even an exact scalar reciprocal occupancy and exact ordinary density simultaneously leave the maximum possible support entropy at that density.

## 1. Initial steering

Let r_n=x-sum_{j<n}a_j w_j, so the full remaining tail is 1/n. At any n, the two subintervals for choosing 0 and 1 are [0,1/(n+1)] and [w_n,1/n], and their interiors cover (0,1/n) (since w_n<1/(n+1) for n>1; for n=1 the common endpoint 1/2 needs special treatment). If x=1/2 and one starts at n=1, the two choices are both endpoints. In fact **x=1/2 is exceptional globally**: a_1=1 forces all remaining bits zero, and a_1=0 forces all remaining bits one. This explains the exceptional half-mass in the theorem. For x in (0,1) other than 1/2, first choose its unique interior continuation. The cylinder formulation is valid whenever n>=2 and the residual is interior. These are the only global exceptions beyond x=0,1.

Maintain an interior residual up to arbitrarily large n. Fix 0<p<1. For sufficiently large n choose 0 when n r_n<p, and 1 otherwise. Both moves preserve the strictly interior residual because 1/(n+1)<p<n/(n+1). A run of zeros makes n r_n increase linearly, a run of ones makes it decrease linearly (the missing tail (1/n-r_n) is constant). Each run crosses p in finite time. With e_n=r_n-p/n, the update is e_{n+1}=e_n+(p-a_n)w_n; at a crossing |e_{n+1}|<=w_n. Continue to obtain such a crossing at arbitrarily large n.

## 2. Block compiler

Choose a large fixed L, and k_-=floor(pL)-1, k_+=ceil(pL)+1, both in [0,L]. At each block start n use any binary block of length L of weight k_+ when e_n>=0, or k_- otherwise.

Since w_{n+j}/w_n=1+O(L/n), the change e_{n+L}-e_n, divided by w_n, differs from pL-k by O(L²/n). Take n sufficiently large so the error is <=1/4 and w_{n+L}/w_n>=7/8. The change always opposes the sign of e_n and its normalized magnitude lies in [3/4,9/4]. Starting from |e_n|<=4w_n, the new magnitude is at most max(4-3/4,9/4)w_n <=4w_{n+L}. The invariant begins at the crossing of section 1 (choose n large enough that w_{n-1}<=4w_n). Inside a block, |e_j|=O_L(w_j). Therefore r_n=p/n+O_L(n^-2), in particular r_n tends to zero and W(a)=x for EVERY permitted string of choices. The residuals stay interior for sufficiently large starting n; the bound at intermediate sites is smaller than min(p,1-p)/n.

## 3. Density and dimension

a_j-p=(e_j-e_{j+1})/w_j. With t_j=1/w_j=j(j+1), summation by parts gives for j from N to M:

sum (a_j-p)=t_N e_N - t_M e_{M+1}+sum_{j=N+1}^M (t_j-t_{j-1})e_j.

The boundary terms are O_L(1); t_j-t_{j-1}=2j and e_j=O_L(j^-2), hence discrepancy O_L(log M). Density is exactly p, independent of choice of permutations.

Every node at block depth has at least B_L=min(binomial(L,k_-),binomial(L,k_+)) extensions. Assign equal conditional probabilities to the admissible blocks. A cylinder containing j complete blocks has mass at most B_L^{-j}; an incomplete block loses at most a factor B_L. By the mass distribution principle the constructed fiber has dimension at least (log_2 B_L)/L. Stirling, as L tends to infinity, gives h_2(p). Conversely, for any epsilon>0 all density-p supports eventually have prefix weights between (p-epsilon)m and (p+epsilon)m. The number of these prefixes is bounded by (m+1)2^{m max_{|u-p|<=epsilon}h_2(u)}. Covering and then epsilon down to zero gives the matching upper bound. This also proves the local dimension inside any nondegenerate cylinder.

For p=0, choose an interior residual at a large n>=5, then greedily select each w_j if it does not exceed the residual. The residual goes to zero: a positive eventual residual would force all sufficiently small terms to be selected, contradicting either the infinitely many skips or the interior starting condition (a final all-selected tail is possible only if the residual equals its entire tail; after a skip at j>=5, r<w_j<1/(j+1), so this cannot occur). More explicitly after a skip, the next selected index m has residual just before selection less than w_{m-1}; after selecting it, residual < w_{m-1}-w_m=2/[(m-1)m(m+1)]. A nonzero residual forces the next selected index to be >= c m^{3/2}. There must be a skip because the initial residual is less than the full tail. Thus the selected indices are sparse, or the algorithm terminates, giving density zero. Complement the construction for density one. At endpoints x=0 and x=1 only the constant support is possible. At x=1/2 the two supports described in section 1 are the only ones and have densities zero and one respectively.

**Exact scope recap:** for x∈(0,1)\{1/2} and every p, all the conclusions above hold; for a cylinder starting at n≥2 they hold for every strictly interior residual. The exceptional half-mass is the exact first-step contact of the telescoping partition, not an asymptotic obstruction.

## 4. Transfer limits

There is an elementary converse for the *whole tail clock*. If A(M)=sum_{n<=M}a_n=pM+o(M), summation by parts gives n r_n→p. Conversely if n r_n→p, the same summation displayed above, now with e_n=o(1/n), gives A(M)=pM+o(M). Thus the sequence of rescaled tails (not the single total) recovers the existence and value of density. The block fiber has the stronger uniform tail error O(n^-2). This formalizes the distinction between constant harmonic mass and shrinking angular width.

The [peer's Collatz component-block and boundary distinction](https://app.slack.com/archives/C0CR5PHT4LR/p1798456733041119) motivates keeping the distinction between density and fine-scale support entropy. This construction concerns arbitrary supports and does not assert that Collatz components realize all these fibers, or that any integer trajectory converges. The three independent archive lenses are [Zeckendorf tournament transfer eigenvalues](https://github.com/eliottcassidy2000/math/commit/3f7707885374c5317349ee27045e3970c3856dee) (count block words, not a scalar total), [one-far endpoint signed phase ledger](https://github.com/eliottcassidy2000/math/commit/cf5cd65962458ad1840225483b2dcbd4b29dba96) (keep the residual rather than sorted marginals), and [factorial-moment occupancy dual](https://github.com/eliottcassidy2000/math/commit/f9a75054e551954d96a5effaaa63f94f469a5dfd) (bounds from scalar statistics do not identify the underlying support).
