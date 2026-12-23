# S189 continuation: local-order Seidel energy is a cyclic run statistic

**Proved:** exact all-order Seidel energy for every switch of a transitive tournament, with an explicit small dyadic inflation bound. This is an extension of the geometric-profile separator, not unrestricted named-response injectivity.

Historical roots (immutable math source):
- [S189 Seidel energy, especially the odd carousel example](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session189_response_frontier_20261104/seidel_energy/PROOF.md).
- [June THM-468: determinant floor and local orders](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-468-tournament-determinant-floor.md). It identifies exactly this switching class with the vortex-free stratum.
- [July THM-1415: canonical star quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-1415-switching-is-the-canonical-star-quotient.md). The invariant switching quotient forgets physical orientation: here the finer run register measures what it forgets.

## Energy formula

Let m>=2, T be the skew matrix with +1 above its diagonal, and Q have skew matrix D T D for D=diag(d_1,...,d_m), d_i=±1. Form the binary cyclic word

```
f_j=[d_j != d_(j+1)] (1<=j<m)
f_m=[d_m = d_1].
w=sum_j f_j   (odd)
b=sum_j f_j f_(j+1)   (cyclic indices).
```

The last seam is *antiperiodic*, not the usual equality of first and last signs. The exact S189 energy is

**E(Q)=16(m w-2b).**

Proof: for an even selected subset I={j_1<...<j_2r}, the transitive inverse identity from S189 gives, writing z_a=(-1)^a d_(j_a),

r_(j_a)= z_a(sum_(c>a) z_c - sum_(c<a) z_c).

Choose a uniformly random even subset by independent signs p_1,...,p_(m-1), with p_0=p_m=1; select j iff p_j=-p_(j-1). A selected j contributes z=d_j p_j=d_j(p_j-p_(j-1))/2. Each fixed j is selected with probability 1/2, including endpoints. Write t=sum_(j<m) f_j. At an interior selected i, put L=sum of z before i and R=sum after i. Telescoping yields

```
R-L=(d_m+d_1)/2 + (d_(i+1)-d_(i-1))p_(i-1)/2
    - sum_(j=1)^(i-2)(d_j-d_(j+1))p_j/2
    + sum_(j=i+1)^(m-1)(d_j-d_(j+1))p_j/2.
```

Conditional on selection, all displayed random signs are independent uniform signs. Because r_i²=(R-L)², its conditional mean is [t even]+t-2f_(i-1)f_i. At i=1 the conditional p_1=-1 gives R=(d_m+d_2)/2+sum_(j=2)^(m-1)(d_j-d_(j+1))p_j/2; its mean square is t+[t even]-2[t even]f_1. At i=m the symmetric expression is t+[t even]-2[t even]f_(m-1). These endpoint expressions also hold for m=2: the only selected subset containing either endpoint is the full pair, so its conditional square is 1.

Multiplying the sum of these conditional means by 2^(m-2) counts the unnormalized inverse-vector squared norm sum over all even I; multiplying by S189's 2^(6-m) gives the formula, since w=t+[t even] and b includes the two cyclic seam terms. In particular if w<m and the cyclic word has r runs of ones, b=w-r, so E/16=(m-2)w+2r. If w=m (odd m only), E/16=m(m-2). No enumeration of even subsets is needed.

## Consequences for the actual named-response separator

As in S189 E is positive and supplies some nonzero integer-coefficient cubic modulo 2^L with L=1+v2(E). Here
```
L=5+v2(mw-2b).
```
For **every odd local order**, w is odd, so E has valuation exactly four and L=5. This includes but is much broader than the archived carousel class. For even m, the formula directly computes the required exponent, with 0<mw-2b<=m².

There is a separate elementary improvement in the literal transitive approximation: for L>=5, every odd j satisfies j^(2^(L-2))=1 mod 2^L, and 2^(L-2)>=L, so every even j to that power vanishes mod 2^L. The surjection formula proves that any positive N divisible by 2^(L-2) has complete transitive profile g modulo 2^L. Thus **eight vertices per cell suffice for every odd-order local-order quotient**, and general local orders require a cell size at most 8m² for this energy proof. The separator is still the actual eight-corner query battery and the full augmented profile contrast of S189, hence is safe under the stated arbitrary common ambient. Target profile matching or dominance assumptions are unchanged.

For a source all of whose prime strong-tree quotients are local orders, take the maximum of these dyadic exponents over its prime quotients (and at least one). S189's integration theorem then separates the entire original-inflated-module XOR family from its source with a uniform transitive inflation. This is a sufficient polynomial-size inflation in this restricted family, whereas the original arbitrary-quotient energy computation enumerates all even subsets. If all prime quotients have odd order, size eight suffices uniformly. It does not separate unrelated targets or settle the original undecorated source. Recognizing local orders and recovering d is efficient: choose a vertex, switch its incoming neighbors to make it a source and test whether the resulting tournament is transitive; if it is a local order this succeeds, because rotating the original linear order around that vertex and negating the wrapped signs realizes that switched ordering. THM-468 gives the equivalent vortex-free test.

A sharper optional named endpoint cubic: for m>=3, K_1m = 8 E[(−d_1 W−1)^2(1−d_m W)] where W=sum of selected z conditioned on both endpoints selected. It has distribution W=μ+sum of v independent uniform signs, μ=d_m−d_1+(d_2−d_(m−1))/2 and v=sum_(j=2)^(m−2) f_j. Consequently K_1m/8 is odd iff d_2=d_(m−1). Indeed its parity is (1+μ)(1+v), and μ and v have equal parity. In that case the same original corner cube works already modulo16, hence four-vertex transitive cells suffice. This recovers the carousel's modulo16 condition without requiring every sign to alternate. Other endpoint choices and lower moduli remain to be classified.

## Exact finite replay

All 1,020 sign patterns with d_1=1 at orders 3 through 10 were checked against direct even-subset inverse-vector sums, including endpoint cubic parity. Maximum computed L at m=3,...,10: 5,8,5,9,5,10,5,9. The algebra above proves all orders, not an extrapolation.

```python
from itertools import product,combinations
for m in range(3,11):
    for d0 in product((-1,1),repeat=m-1):
        d=(1,)+d0
        f=[int(d[j]!=d[j+1]) for j in range(m-1)]+[int(d[-1]==d[0])]
        e=m*sum(f)-2*sum(f[j]*f[(j+1)%m] for j in range(m))
        E=K=0
        for s in range(2,m+1,2):
            for I in combinations(range(m),s):
                z=[(-1)**(a+1)*d[j] for a,j in enumerate(I)]
                r=[x*(sum(z[a+1:])-sum(z[:a])) for a,x in enumerate(z)]
                E+=sum(x*x for x in r)
                if I[0]==0 and I[-1]==m-1: K+=r[0]**2*r[-1]
        assert E==e*2**(m-2)
        assert K%2**(m-3)==0
        assert (K//2**(m-3))%2==int(d[1]==d[-2])
```

Concurrent comparison: S124's four-symbol transitive-shore residual tariff and S226's integer lattice of graft observers motivate computing a nonvanishing tariff directly from a finite word instead of treating scalar projections as complete. The cyclic antiperiodic word in this note is specific to the locally transitive switching class; it is not a general reduction of arbitrary tournament Seidel energy.
