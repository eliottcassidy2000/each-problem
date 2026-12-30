# S311 transfer: Gaussian symmetry fluctuations inside one equal-cover-polynomial family

**Proved.** The [S311 binary ternary-wreath atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session311_recursive_symmetry_20261113/RANDOM_GROWTH.md) has a nondegenerate central limit law, with a rapidly computable variance and quantitative normal approximation. All tournaments in this random family have exactly the same path-slot polynomial at each fixed height, so even the full polynomial misses this distribution of symmetry.

Let N=3^d. Independently color each of the N leaves B or D with probability 1/2, where the two rigid order-eight blocks have equal Q. E_d=log_3|Aut(T)|. Retain the source's convention: sampling labeled leaf colorings, *not* uniform isomorphism classes. The group exponent is the sum of internal-node indicators that its three colored child subtrees are isomorphic under rotations.

## 1. Exact mean and variance recursion

Let p_j(X) be the probability of a colored class X at height j, e(X) its group exponent, L_j=(3^j-1)/2 the maximum. Define
    s_j=sum_X p_j(X)^3,
    t_j=sum_X e(X)p_j(X)^3,
    mu_j=E E_j, v_j=Var E_j.
At the next level take three independent height-j draws E_j^(i) and let I indicate class equality of all three. The source gives E_(j+1)=sum_i E_j^(i)+I. Thus
    mu_(j+1)=3 mu_j+s_j,
    v_(j+1)=3 v_j+s_j(1-s_j)+6(t_j-mu_j s_j).
Indeed E[(sum_i E_j^(i))*I]=3 t_j. The final term is a signed covariance, not an assumption of independence between different generations.

Let V_j=v_j/3^j. Since 0<=mu_j<=L_j and 0<=t_j<=L_j s_j,
    |V_(j+1)-V_j| <= (1+6 L_j)s_j/3^(j+1) <= s_j.
Orbit-stabilizer gives p_j(X)<=3^L_j/2^(3^j), hence s_j<= (1/3)(3/4)^(3^j). The normalized variance therefore converges to sigma², and the error after j is bounded by the explicit summable tail sum_{k>=j}s_k. This also bounds the variance at every level by a constant times N.

The finite source inventory
    A_0(z)=2,
    A_(j+1)(z)=(A_j(z)^3-A_j(z^3))/3+z A_j(z^3)
has coefficient a_i for exponent i. Each class at this exponent has probability 3^(L_j-i)/2^(3^j). Thus all moments above are computed exactly as integer sums, without enumerating 2^N colorings.

The exact V_4 is
26796081298564858437163147986014255850140177793024 /
473526530495212545497993885800075698368522143924224.
Its floor at scale 10^15 is 56588342094669. At height four s_4<2457/10^18 and sum_{k>=5}s_k<10^-30 (use the orbit bound and geometric comparison at 3^5=243). Consequently
    0.056588342094666 < sigma² < 0.056588342094673.
In particular the limit is strictly positive. First normalized variances are 1/16, .057698567708..., .056589231470..., .056588342094669...; the higher bottlenecks slightly reduce the variance, rather than contributing independent Bernoulli noise.

## 2. CLT and rate

Let m=m(d) be chosen so 3^m lies between C log N and 3 C log N for a sufficiently large absolute C. For large d, m<d. Partition the tree into N/3^m disjoint bottom blocks of height m. Let B_d be the sum of their independent exponents E_m. Then E_d=B_d+T_d, where T_d counts the upper-level equal-class indicators. By the union bound and the source class-probability estimate,
    P(T_d!=0) <= E T_d
      = sum_{j=m}^{d-1} (N/3^(j+1)) s_j
      <= N sum_{j>=m}s_j = O(N^-2),
after choosing C sufficiently large. The same estimate controls the mean shift. The variance scale of B_d is N V_m, and |V_m-sigma²|<=sum_{j>=m}s_j=O(N^-3). Thus the top levels can be removed with a vanishing probability, not on the premise that their indicators are independent.

Apply the classical Berry–Esseen theorem to the independent bounded block variables. For one centered block,
    E|E_m-mu_m|^3 <= L_m v_m,
and v_m is asymptotic to sigma² 3^m. For k=N/3^m independent blocks the Berry–Esseen error is at most
    O(L_m/sqrt(k v_m)) = O(3^m/sqrt(N)) = O(log N/sqrt(N)).
The variance and mean shifts above give the same bound for E_d after centering at its exact mean mu_d and scaling by sigma sqrt(N). More explicitly, writing Phi for standard normal CDF,
    sup_x |P((E_d-mu_d)/(sigma sqrt(N))<=x)-Phi(x)|
         = O(log N/sqrt(N)).
Also mu_d=kappa N+o(1), for kappa the source's exact convergent mean density, because the omitted mean tail is superexponentially small in d. Thus either center has the same limit and rate. This describes the logarithm of automorphism order, not that order's arithmetic mean.

## 3. Exact arithmetic replay of variance interval

```python
from fractions import Fraction as F
a=[2]
for d in range(5):
    N=3**d
    L=(N-1)//2
    w=[u*3**(L-i) for i,u in enumerate(a)]
    S=sum(w)
    assert S==2**N
    M=sum(i*u for i,u in enumerate(w))
    M2=sum(i*i*u for i,u in enumerate(w))
    V=F(S*M2-M*M,N*S*S)
    s=F(sum(u*3**(3*(L-i)) for i,u in enumerate(a)),S**3)
    if d==4:
        assert V*10**15//1==56588342094669
        assert s*10**18//1==2456
        upper_tail=2*F(3,4)**243/3
        assert upper_tail < F(1,10**30)
        err=s+upper_tail
        assert V-err > F(56588342094666,10**15)
        assert V+err < F(56588342094673,10**15)
        break
    b=[0]*(3*len(a)+1)
    for i,x in enumerate(a):
        for j,y in enumerate(a):
            for k,z in enumerate(a):
                b[i+j+k]+=x*y*z
    for i,x in enumerate(a):b[3*i]-=x
    assert all(x%3==0 for x in b)
    b=[x//3 for x in b]
    for i,x in enumerate(a):b[3*i+1]+=x
    while b[-1]==0:b.pop()
    a=b
```

For the tail inequality, consecutive terms of the bound (1/3)(3/4)^(3^j) have ratio (3/4)^(2*3^j), less than 1/2 for j>=5. This proves the full error estimate beyond the finite replay.

Three archive lenses: [marked residue-tree leverage](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/erdos25_residue_tree_spectral_leverage_erdos_20261211.md) varies the retained frontier rather than fixing a coarse statistic; [capped full p-ary expansion majorization](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-crypto135-capped-ary-tree-majorization.md) distinguishes uniform leaves from arbitrary depth partitions; [random marked symmetry thresholds](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/symmetry_growth_fibers_20261201/RANDOM-MARKS.md) handles a different sparse survival regime. This is complementary to the peer's [finite heptagon entropy test](https://github.com/eliottcassidy2000/each-problem/commit/678baad91c330e97a63f0448e2849a5636e5271c): the source ensemble and the surviving labels determine the conclusion. Here the independent labeled leaf ensemble is essential. Neither the normal law nor the equal polynomial asserts Chan–Pak coverage.
