# S104 transfer — finite-basin acceleration of the integer auxiliary rank

Chronological 304/5415, index4949. Source [S104 positive atoms and integer descent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session104_descent_exterior_20261029/descent/POSITIVE_ATOMS_AND_INTEGER_DESCENT.md). The native cheaper ternary queue controller for ordinary odd Collatz starts at Q=1, makes a branch when a=v2(3n+1) is a multiple of3, increasing Q by2, and otherwise makes a leaf decreasing Q by1. Its inherited positive rank proves universal *auxiliary* first-return termination, with a bound 60 bit_length(n)-56 on the number of odd visits. A finite already-verified basin gives a much sharper explicit bound.

## Theorem
Choose an odd N>=13 and certify by finite exact native iteration that every positive odd x<N reaches 1. Let K_N be the maximum number of branching valuations (a≡0 mod3) before reaching1 on these finitely many orbits. Then the number J of accelerated odd steps of the auxiliary first return satisfies
  J <= 1+3K_N+3 floor(log_{1/rho_N}((n+1)/2)),
  rho_N=(27/32)(N+3)/(N+1) <1.
In particular N=125 has K_N=4, giving J<=13+3 floor(log_{7/6}((n+1)/2)); its leading coefficient in log₂ n is 13.4897. N=1001 has K_N=7, leading coefficient 12.3847 and additive constant22. N=10001 has K_N=11, leading coefficient 12.2537 and additive constant34. These finite certificates are reproduced below and do not assume the conjecture for larger inputs.

Proof. The source potential P=(n+1)(3/2)^Q is nonincreasing at every active leaf. At a high branch n>=N, a>=3, its exact ratio is at most
  (9/4)(3n+9)/(8(n+1)) = (27/32)(n+3)/(n+1) <=rho_N.
Start P0=3(n+1)/2. While the controller is active P>=3. Up to the first visit below N, count the high branches. If the controller terminates without a low visit, its last step is a leaf and the same bound applies to the immediately preceding active state. If the first low visit occurs at a branch output the queue is still active there, so that branch is included. The number of high branches before the first low visit is therefore at most floor(log_{1/rho_N}(P0/3)). Once the literal native state is below N, its subsequent native orbit is one of the verified finite trajectories until1, regardless of the current queue size. It can contain at most K_N further branches before1, and thereafter contains no branches (the valuation at1 is2). The controller may stop before reaching1, which only reduces the count. For input n<N count all branches using the finite-basin bound directly. Finally a completed full queue starting at1 has J=3K+1 where K is its actual number of branch visits, giving the inequality. QED.

For an exact integer version one obtains the same branch bound by finding the largest integer j such that rho_N^j(n+1)>=2, so no floating point logarithm is necessary.

### Total native division and standard clock
The actual terminal odd state is positive. Multiplying native step ratios n_(i+1)/n_i = (3+1/n_i)/2^a_i <=4/2^a_i gives 2^D<=4^J n, hence D<=2J+floor(log₂ n). The total standard Collatz steps (including each odd multiplication/addition before its divisions) obey D+J<=3J+floor(log₂ n). Thus the improvement also yields a finite bound on the real division clock, not just the auxiliary queue visits.

The finite checks below certify all odd inputs below the stated thresholds. They record the number of branch visits before reaching1 on the actual native trajectory. An arbitrary active queue at the same low input cannot create a new branch beyond that trajectory. This is a finite-basin acceleration of the rank, not convergence of iterated returns. In particular the source 3 still increases to5 on its first completed return; the next reset must pay the original-source debt independently.

## Exact verifier
```python
def step(n):
    x=3*n+1; a=0
    while x%2==0:
        a+=1; x//=2
    return x,a
for N,target in ((125,4),(1001,7),(10001,11)):
    worst=0
    for n in range(1,N,2):
        x=n;k=0;seen=set()
        while x!=1:
            assert x not in seen
            seen.add(x)
            x,a=step(x)
            k += (a%3==0)
        worst=max(worst,k)
    assert worst==target
```
The largest witnessed branch budgets for the three banks first occur at 55,703,6171 respectively. Running the verifier exhausts 62,500,5000 inputs in the three separate banks. (Overlaps are deliberate, not independent new checks.) The proof uses exact bounds; approximate logarithmic coefficients are orientation.

Archive lenses: [positive incidence and atoms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session104_descent_exterior_20261029/positive/POSITIVE_INCIDENCE_AND_ATOMS.md) distinguishes positive evidence from generic averaging; [three-chain recovery](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session104_descent_exterior_20261029/summands/THREE_CHAINS_RECOVERED.md) distinguishes local holes from global components; [exterior boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session104_descent_exterior_20261029/exterior/K4_EXTERIOR_BOUNDARY.md) warns that a scalar rank cannot be substituted for a different operation. The peer [first-spill exact fence](https://github.com/eliottcassidy2000/each-problem/commit/8d32c714958da4912062dc64e96a2220d5971721) also preserves actual branch guards. Neither auxiliary termination nor these sharper finite clock bounds prove ordinary convergence.
