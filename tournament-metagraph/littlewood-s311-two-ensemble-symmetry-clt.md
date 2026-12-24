# S311: two Gaussian symmetry-growth laws for one equal-Q fibre

[Archive S311](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session311_recursive_symmetry_20261113/RANDOM_GROWTH.md) computes the mean and bounded-difference concentration of Aut exponents for independent binary leaves in the ternary wreath atlas. We prove a quantitative central limit theorem for that ensemble **and** the genuinely different ensemble of uniform unlabelled tournament classes. Exact inventory moments certify that the two asymptotic means and variances are different. Both populations have the same full path-slot polynomial at each height.

## 1. Two distributions, one exact recurrence

Use S311's two rigid equal-Q leaf types B and D and repeated directed-triangle substitution. Let n=3^d denote number of leaves (actual tournament order 8n), and E_d=log3 |Aut(T)|. The class inventory is

    A_0(z)=2,
    A_(j+1)(z)=(A_j(z)^3−A_j(z³))/3+z A_j(z³),
    C_j=A_j(1).

For the leaf-uniform law L_j, a class X of exponent e has probability 3^((3^j−1)/2−e)/2^(3^j). For the class-uniform law U_j, its probability is 1/C_j regardless of e. Thus the distribution of E in U is the normalized coefficient polynomial A_j(z), whereas in L its coefficient at e is weighted by 3^−e. No equality of these sampling laws follows from the identical Q.

Both distributions have an approximate additivity with a doubly-exponentially-small defect. Write D_j for either exponent law (distinguish the two ensembles throughout), and S_j for the sum of three independent copies of D_j. Then

    TV(D_(j+1), S_j) ≤ δ_j ≤ (5/3)(3/4)^(3^j).

**Leaf law.** The child trees are independent. The parent exponent is their sum plus the indicator of top rotation symmetry, which has probability s_j=Σ_X p_j(X)^3 ≤max_X p_j(X)^2. The last maximum is ≤(1/3)(3/4)^(3^j) by orbit-stabilizer. Using the same three child trees couples parent exponent to the sum with failure probability at most s_j.

**Class law.** For a uniformly chosen parent class, choose a uniform ordered representative of its cyclic triple of child classes. On triples that are not constant the law is uniform within that sector, and on constant triples it is uniform within that sector too. The constant-sector probability is C_j/C_(j+1)=3/(C_j²+2), whereas for independent uniform children it is 1/C_j². Their total variation difference is ≤2/C_j². After dropping the top indicator, the additional exponent discrepancy probability is at most 3/(C_j²+2), so δ_j≤5/C_j². The recurrence C_(j+1)≥C_j³/3 with C_0=2 implies C_j≥√3(2/√3)^(3^j), hence the same stated upper bound.

Importantly this is a coupling of exponent distributions, not an assertion that the subtrees of a given unlabelled parent class are independent.

## 2. Nonzero limiting first and second cumulants

Write μ_j=E[E_j], V_j=Var(E_j), b=3^j. Both parent exponent and S_j lie in [0,3b/2]. For two real bounded distributions on [0,M] differing by TV≤δ, means differ by ≤Mδ, second moments by ≤M²δ, variances by ≤3M²δ (difference of mean squares costs ≤2M²δ). Thus

    |μ_(j+1)/(3b)−μ_j/b| ≤ δ_j/2,
    |V_(j+1)/(3b)−V_j/b| ≤ (9/4)b δ_j.

Since δ_j decays doubly exponentially, there are constants κ,σ² in each ensemble with μ_j/b→κ and V_j/b→σ², and tails bounded by O(b(3/4)^b) for variance and O((3/4)^b) for the mean. These estimates apply independently in L and U.

Exact moments of A_5 give the following floors after multiplication by 10^30:

| ensemble | floor(10^30 μ_5/243) | floor(10^30 V_5/243) |
|--|--:|--:|
| independent leaves | 95835431069906655253926690084 | 56588342094668773293453028597 |
| uniform classes | 185377420673642794033160112715 | 118286864119117149305892594519 |

For j≥5, use x=(3/4)^243. Then Σ_(r≥0)3^r x^(3^r)≤Σ_(m≥1)m x^m=x/(1−x)^2; the variance tail is at most (15/4)·243·x/(1−x)^2 <10^(-26), and the mean tail is still smaller. Consequently both limits are strictly positive and rigorously separated:

    κ_L≈0.09583543106991, σ²_L≈0.05658834209467;
    κ_U≈0.18537742067364, σ²_U≈0.11828686411912.

The class-uniform population has almost twice the symmetry exponent per leaf of the leaf-uniform population. The latter gives greater probability to larger isomorphism orbits (smaller stabilizers), accounting for this strict difference.

## 3. Quantitative central limit theorem for both ensembles

For any 0≤h≤d, recursively applying the one-level TV bound yields a coupling in law between E_d and the sum of m=3^(d−h) independent E_h variables, with error bounded by

    Σ_(j=h)^(d−1) 3^(d−j−1) δ_j.

Indeed TV error under independent product and summation is at most the sum of the corresponding individual errors. Inductively compare D_(j+1) with its independent child sum, then replace the child laws. This does not require any assumption about correlations between actual ancestor indicators.

Take h so that b=3^h is the first power of3 at least 20 log n, for sufficiently large n=3^d. Thus b=Θ(log n), and the TV error is O(n(3/4)^b)=O(n^−4) using the chosen constant (actual exponent more than4). For the independent E_h sum, variance mV_h is asymptotic to σ²n, with σ²>0. The third absolute centered moment of one summand is O(b)V_h=O(b²), since its range is within [0,b/2] and V_h=O(b). The classical Berry–Esseen theorem gives a uniform Gaussian CDF error O(m b²/(mV_h)^(3/2))=O(b/√n). The above cumulant bounds let us center at κn and rescale by σ√n at an additional error O(√n(3/4)^b + b(3/4)^b), negligible here.

Thus in either ensemble, separately,

    sup_x | Pr((E_d−κ 3^d)/(σ sqrt(3^d))≤x) − Φ(x) |
        = O(log(3^d)/sqrt(3^d)).

This rate concerns the exponent of the **actual** automorphism group in the wreath construction, not the whole count distribution, and the constants κ,σ are ensemble-specific. It gives exactly one large symmetry CLT without losing the local group order register.

## 4. Exact arithmetic replay

```python
def conv(a,b):
    c=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return c
A=[2]
for j in range(5):
    B=conv(conv(A,A),A)
    for e,c in enumerate(A): B[3*e]-=c
    assert all(c%3==0 for c in B)
    B=[c//3 for c in B]+[0]
    for e,c in enumerate(A):B[3*e+1]+=c
    A=B
n=243;emax=(n-1)//2
scale=10**30
for W,expected in [
    ([a*3**(emax-e) for e,a in enumerate(A)],
      (95835431069906655253926690084,56588342094668773293453028597)),
    (A,(185377420673642794033160112715,118286864119117149305892594519))]:
    C=sum(W);M=sum(e*a for e,a in enumerate(W));M2=sum(e*e*a for e,a in enumerate(W))
    assert (M*scale//(C*n),(M2*C-M*M)*scale//(C*C*n))==expected
# Exact rational tail bound for variance (15/4)*243*x/(1-x)^2<10^-26
p,q=3**243,4**243
assert 15*243*p*q*10**26 < 4*(q-p)**2
```

## Historical and current links

* S311 exact neutral-flip inventory / S303 equal-Q fibre counting: ordinary class weights and Hamilton presentation weights are not interchangeable. In S303 they happened to coincide within its normal-form fibre; here the two exponents have different Gaussian means.
* S307 sharp single-element order is a different observable from the exponential order of a whole automorphism group. The same Q can admit rigid and highly symmetric members without changing path count.
* S310 positive contact expansion and S306 relative isolators distinguish a typed uniform observer from the actual group and its physical marked ports.
* Weil and Cauchy's quenched Hamilton Gaussian versus marked quadratic contrast concerns random edges; here the entire path polynomial remains fixed and only group order fluctuates. Their distributions should not be equated.
* The earlier Berry–Esseen/AIRR discussion furnishes a useful proof discipline: exploit actual independent low-height blocks, explicitly charge the rare top-level events, and do not treat every local symmetry indicator as independent.

Open: fine local limit laws for the automorphism exponent, analogous theorems for more than two neutral colors and noncyclic quotients, and exact count-changing renewable returns. No Chan–Pak coverage or general random tournament claim.
