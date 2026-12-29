# Exact Dickman coupling second moment and varying floor schedule

Follow-up to the [fixed-floor record clock](https://github.com/eliottcassidy2000/each-problem/commit/3b5482954c5878dbf60f57e0433245619a3b9e93), Ramanujan's occupied-bin coupling and Kaczynski's changing-floor question.

## Coupling cost, not an optimal W2 claim

Take a unit-intensity logarithmic Poisson process with measure dx/x on (0,1], D=sum x. For bin B_j=((j-1)/n,j/n], j>=2, let I_j indicate occupancy and S_j sum its points. The first bin has infinitely many points a.s., I_1=1, so K=sum_j (j-1) I_j. Independent I_j have Pr(I_j=1)=1/j and K/n<=D. Write E_j=S_j-(j-1)I_j/n. ES_j=1/n, Var S_j=(j-1/2)/n², Cov(S_j,I_j)=(1-1/j)/n. This gives

    E E_j=1/(jn)
    Var E_j=(1/2+1/j-1/j²)/n²

including j=1 (the variance of I_1 is zero). The independent bins yield

    E[D-K/n]=H_n/n
    Var(D-K/n)=(n/2+H_n-H_n^(2))/n²
    E[(D-K/n)^2]=(H_n²+n/2+H_n-H_n^(2))/n².

The monotone coupling is W1-optimal; sqrt of the last expression is a W2 upper bound, not necessarily the optimal W2. In particular RMS error is of order 1/sqrt(2n), unlike the mean error of order log(n)/n. The discrepancy is a literal collision-tail effect. Independent audit PASS.

## Changing floor schedule

Sort the n positive distinct values x_1<...<x_n; arrival order is a uniform permutation. At step j the displayed normalized width of a previous item i is max(c_j,x_i/x_max), where the schedule c_j is deterministic and values are not rounded. Let a be previous maximum rank, b the new rank, a!=b. K=a-1-1[b<a]. Then

    P(a,b at step j)=binom(K,j-2)/(n binom(n-1,j-1)),

with infeasible terms zero. Conditional on a,b,j, the other j-2 old ranks are a uniform subset below a excluding b. Define

    delta_i(a,b,j)=1[max(c_(j-1),x_i/x_a) != max(c_j,x_i/x_max(a,b))].

Thus the conditional expected number of changed OLD widths is

    delta_a + (j-2)/K sum_(i<a,i!=b) delta_i

with zero second term when K=0. Sum over j=2..n and all feasible a,b using the above probability. Changing floors can cause updates even on nonrecord arrivals. Add n if each new arrival is counted as an additional initial numeric write. Actual UI writes or rounded pixel changes are separate. If the schedule depends on the unobserved old subset, further conditioning is needed.

Proof: pick b with probability 1/n, then a uniformly chosen previous (j-1)-subset must contain a and have all other indices eligible. There are binom(K,j-2) such subsets out of binom(n-1,j-1). The conditional expectation follows by linearity. Independent audit PASS. Exhaustive permutation tests for x_i=i²+1 and c_j cycling through (1/4,3/4,1/2,1,1/8) by j mod5: [{"n":2,"count":2,"expected":0.5},{"n":3,"count":6,"expected":1.5},{"n":4,"count":24,"expected":3.75},{"n":5,"count":120,"expected":5.75},{"n":6,"count":720,"expected":9.716666666666667},{"n":7,"count":5040,"expected":15.002380952380953}]. For exact implementation use rational arithmetic for comparisons rather than float.

Three archive lenses: [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), [reverse Markov max-gap read](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0), [terminal carry correction](https://github.com/eliottcassidy2000/math/blob/3e967674246b68c9ec2c6745ff0b1fc8544187fd/research/chord-palindrome-macroscopic-geometric-carry-shadow.md). These are probability and information-clock results, not global number theory claims.
