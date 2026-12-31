# Signed power means cannot hide persistent absolute error by cancellation

For the [Erdős #142 dossier test](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), let r=r_3, fix d>=0 and B real, and put f(n)=log(n/r(n))+d log log n-B. For fixed integer p>=2 put E_p(n)=f(n^(p^2))-f(n^p)^2/f(n), starting at n_0 with f(n)>=1 thereafter (Roth suffices). Then E_p has uniformly bounded discrete total variation on every [N,2N], and

    (1/N) sum_{N<=n<2N} |E_p(n)| <= C_p,d,B (sqrt(epsilon_N) + epsilon_N + 1/N),
    epsilon_N = max_{N-1<=m<2N} |sum_{n_0<=n<=m} E_p(n)|/N.

In particular the signed Cesaro limit zero is equivalent to the absolute Cesaro limit zero, separately at each p and each fixed pair (d,B). This neither shows that the limit holds nor rules out sparse spikes.

## Proof

For fixed positive integer j and N>=2, the variation of f(n^j) on [N,2N] is at most (2j+d) log 2: log(n^j) and log log(n^j) are increasing and have increments j log 2 and at most log 2, respectively. Also log r(n^j) is increasing and has total increment at most j log 2 by partitioning [0,(2N)^j) into 2^j intervals of size N^j.

To bound the quotient uniformly, put m=floor(n/2). Then r(m)>=r(n)/3 by partitioning [0,n) into at most three intervals of size at most m. Take a maximal progression-free set of digits from [0,m) and form all j-digit numbers in radix 2m. They lie in [0,n^j), are distinct, and are 3-AP-free: the lowest place in a progression equation must itself satisfy that equation over the integers, because the digit discrepancy lies strictly between -(2m) and 2m. Then divide by the radix and repeat. Thus r(n^j)>= (r(n)/3)^j, so f(n^j)<=j f(n)+ j log 3+d log j+(j-1)B for n large, using d>=0 and log log n>=0. In particular 0<f(n^p)<=C f(n) for all sufficiently large n. On the convex region a>0, 0<=b<=Ca, the gradient of b^2/a has coordinates bounded in absolute value by C^2 and 2C. The three bounded variation estimates at j=1,p,p^2 now give Var(E_p;[N,2N])<=K uniformly.

For any block I of consecutive integers let e_I be the average of E_p on it. Then sum_I |E_p| <= |sum_I E_p|+|I| Var(E_p; I). Partition [N,2N) into M blocks of length at most ceil(N/M), where 1<=M<=N. For each block the signed sum is a difference of two initial sums, of magnitude at most 2N epsilon_N. Summing gives 2M epsilon_N+K(1/M+1/N) after division by N. Choose M on the scale epsilon_N^(-1/2), clipped to [1,N], or M=N if epsilon_N=0. This proves the bound. If the signed means tend to zero then epsilon_N tends to zero, so every large dyadic block has absolute mean o(1); decomposing an initial interval into successively halved blocks, or bounding it by the next larger dyadic endpoint, gives the absolute Cesaro limit. The reverse implication is immediate.

## What this changes

The two signs cannot cancel an error of persistent mean magnitude inside each growing shell. A lower bound for absolute mass on any unbounded sequence of dyadic shells rules out the signed test at that specified pair. Conversely, conditional on small signed prefix sums, the shell estimate quantifies the absolute control without assuming any mesoscopic exceptional-scale theorem. The digit product caps the sensitivity of the quotient; it is not itself a bound on either signed prefix sum.
