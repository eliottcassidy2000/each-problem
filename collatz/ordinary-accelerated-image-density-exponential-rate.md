# Ordinary accelerated Collatz: exact image-density clock and its exponential rate

The earlier [ternary unit horizon](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/collatz_ternary_unit_horizon_20261210.md) gives the minimum inverse cost d_r(y) on units modulo 3^(r+1). Here we turn the *full* cost distribution into an exact density of distinct physical endpoints, and prove a limit for its exponential decay. This is not a new thin-orbit count or a substitute for the stronger [critical occupation bound](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-critical-discrepancy-moment-and-integrated-drift-fence.md).

Let U(n)=(3n+1)/2^v2(3n+1) on positive odd 3-units. It takes values in the same set. Define
    D_r(X)=|{U^r(n):1<=n<=X, gcd(n,6)=1}|.
Every target is counted once, whatever its incoming multiplicity.

**Theorem 1.** For fixed r≥1,
    lim_{X→∞} D_r(X)/X = δ_r = (1/6) Σ_{y mod 3^(r+1), 3∤y} 2^(-d_r(y)).
Indeed there is a legal inverse word of cost ≤4r by the two-choice unit strip. Any inverse word has affine predecessor (2^K/3^r)(y−b), with 0≤b≤C_r=(3^r−1)/2: iterating inverse affine maps gives this bound even for arbitrarily large exponents since 2^k≥1. For y>2C_r, every word of cost K>d_r(y) has strictly higher predecessor than a word of cost d_r(y), using that all intermediate predecessors are positive at sufficiently large y. The latter word is selected from finitely many cost≤4r words, so the least physical unit predecessor in a target residue class is (2^d/3^r)y+O_r(1). It is odd because each inverse uses positive exponent and integral division by 3. Within each unit target residue modulo 3^(r+1), the odd targets have spacing 2·3^(r+1). Counting least predecessors≤X gives the formula with O_r(1) discrepancy. In particular δ_1=9/32, δ_2=61/256, δ_3=419/2048.

**Theorem 2.** The limit λ=lim δ_r^(1/r) exists, and
    (9296811/33554432)^(1/10) <= λ <= 3^(1/4)/(2^(4/3)-1)^(3/4),
so 0.8795<λ<0.962.

Proof of upper bound: every specified r-tuple of positive gap exponents is feasible at exactly two residue classes modulo 3^(r+1), starting backwards from a unit target and ending at a unit predecessor. This follows by the forward affine composition applied to the two possible predecessor residues modulo3, all internal outputs automatically units. Consequently for θ>1 the Haar unit expectation of the sum of 2^(-θK) over every eligible inverse word is [1/(3(2^θ−1))]^r by summing the geometric series independently over the word positions. The maximum weight 2^-d_r is bounded by the θ-power sum to power 1/θ. Concavity and the formula δ_r=(3^r/3)E(2^-d_r) give
    δ_r <= (1/3) [3^(1-1/θ)/(2^θ-1)^(1/θ)]^r.
Use θ=4/3. This is an upper bound on a maximum over a union of overlapping inverse cylinders, not an independence claim about target events.

Proof of the limit and lower bound: for each target residue at depth b, choose one optimal word, breaking ties by preferring final predecessor residue 2 over 1 mod3. Define a 2-by-2 matrix R_b with entry ij the sum of 2^-d_b(y) for target residues y≡i mod3 whose chosen predecessor is j mod3. On targets z≡2, y=z/2 mod3^(b+1) has class 1; every legal odd first exponent on z is increased by exactly one to a legal even first exponent on y, ending at the same intermediate residue. This bijection shifts all costs by one and preserves the tie rule. Thus R_b=v(A_b,B_b), v=(1,2)^t, and δ_b=(A_b+B_b)/2. Its eigenvalue is l_b=A_b+2B_b≥2δ_b.

Under lifting a target residue from precision b+1 to b+c+1, the selected b-step inverse map sends its 3^c lifts bijectively onto the 3^c lifts of the selected predecessor class mod3. This is because the linear coefficient is 2^K /3^b. Thus concatenating two selected blocks has exactly the weighted transition R_b R_c; the true optimum is at least this total maximum-weight score at each target (the selected concatenation is one available word). Hence
    δ_(b+c) >= l_b δ_c >= 2δ_b δ_c.
Fekete applied to log(2δ_r) proves existence of λ. Repeating the b-block shows λ≥l_b^(1/b), and since 2δ_b≤l_b≤4δ_b, λ is the supremum of those lower bounds. This supplies a convergent lower-bound program with a rigorous unconditional upper bound.

The exact ten-block entries are A_10=3522403/33554432 and B_10=721801/8388608, so l_10=9296811/33554432. The first block gives l_1=13/16. The following integer replay enumerates the finite residues, not a random sample; in the final sum use common dyadic denominator 2^(4r).
```python
D=[0,0,0]; E=[0,1,2]
for r in range(1,11):
    M=3**(r+1); d=[4*r+1]*M; e=[0]*M
    powers=[pow(2,k,M) for k in range(1,4*r+1)]
    sums=[[0,0],[0,0]]
    for y in range(1,M):
        if y%3==0: continue
        for k,p in enumerate(powers,1):
            a=(p*y-1)%M
            if a%3 or a%9==0: continue
            cost=k+D[a//3]; end=E[a//3]
            if (cost,-end)<(d[y],-e[y]):
                d[y],e[y]=cost,end
        assert d[y]<=4*r
        sums[y%3-1][e[y]-1]+=1<<(4*r-d[y])
    assert sums[1]==[2*z for z in sums[0]]
    D,E=d,e
    if r==10:
        from fractions import Fraction
        assert Fraction(sums[0][0],1<<(4*r))==Fraction(3522403,33554432)
        assert Fraction(sums[0][1],1<<(4*r))==Fraction(721801,8388608)
```

Three archive connections: the [odd-unit physical packing](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/kaczynski-collatz-odd-unit-packing-physical-height.md) compares physical height with exponent cost; here asymptotic fixed-depth equality of their rankings gives *exact image density*. The [ternary strip controller](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/collatz_ternary_unit_horizon_20261210.md) compresses by worst cost rather than the weighted cost distribution retained here. [Ramanujan's inverse first-shrink cylinder](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/ramanujan-collatz-inverse-quadratic-first-shrink-target-law.md) weights the entire antichain; the new moment bound prices an optimal one among colliding words. These are distinct from the compactified all-valuation full shift discussed with Shannon and Euler: symbolic availability does not tell how the integer image compresses.

The limit takes X→∞ at every fixed r before r→∞. It does not imply a shrinking image bound uniformly for r growing with X, and no convergence or cycle exclusion follows.
