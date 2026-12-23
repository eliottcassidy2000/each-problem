# S206: one finite modulus exhausts all weighted capacity tests; effective cutoff errors

Source: [weighted parameter capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/weighted-parameter-capacity/WEIGHTED_CAPACITY.md), [root obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/root-oz-noncofiniteness/ROOT_OBSTRUCTION.md). The source gives an asymptotic sufficient obstruction for each fixed odd modulus p. We reduce the entire infinite collection of such tests to one finite modulus.

For the actual finite physical bank after collapsing d=1 seeds into the root upper bound if present, set D_s=gcd(R_s,d_s) (odd), and P=lcm_s D_s (empty lcm 1). Write C for the constant root contribution ln2/2 when used, otherwise 0. Let c_b(s) be the source's two parity capacity constants. The normalized upper coefficient of represented odds in residue a modulo p is
```
F_p(a)=C+sum_s g_s(p)*[c_0(s)1[a=h_s mod g_s(p)]
                       +c_1(s)1[a=h_s-e_s mod g_s(p)]],
g_s(p)=gcd(D_s,p).
```
The sufficient obstruction is F_p(a)<1/2. The strongest such test across ALL odd moduli is attained at a residue modulo P. More precisely,
```
min_{odd p>=1,a mod p} F_p(a) = min_{a mod P} F_P(a).
```
For p not dividing P the normalized profile is unchanged upon replacing p by q=gcd(p,P); for q|P it is exactly the average of F_P over the corresponding fiber. Thus scanning p beyond P adds no power to this particular inequality, and testing all residues modulo P is complete for this obstruction family. It does not prove the bank covers when the minimum exceeds 1/2.

Proof: g_s(p)=gcd(D_s,q). In a fixed q-class, a proportion gcd(D_s,q)/D_s of its P-lifts satisfy a prescribed D_s-class iff the class is compatible modulo gcd(D_s,q), otherwise none. Multiply by D_s to get the displayed weighted coefficient on q. Add all the positive terms and the constant root term. A minimum of averages cannot be below the minimum of the averaged values. Since P itself is allowed, equality follows. This also gives a certificate with an explicit missing class whenever the test succeeds. For pairwise coprime D_s>1, the terms separate by CRT, and every such term can be made zero simultaneously (there are at most two prohibited residues and D_s≥3). In that case the minimum is exactly C+the unrestricted D_s=1 mass. This last formula extends to groups of moduli with pairwise coprime group lcms by independent minimization of each group.

**Effective remainder for a fixed modulus and seed.** The source's primitive 2p²-state binary chain gives total variation mixing O_p(λ^t) with 1/2≤λ<1. For example take N=2p², L0=2(N−1), and use a common self-loop vertex to obtain all entries of P^L0≥2^(-L0); one can take λ=(1−N2^(-L0))^(1/L0), enlarged to 1/2 if necessary. Put β=−log₂λ>0, γ=β/(1+2β), so γ≤1/3. Then for fixed p,s the source's weighted parameter count has remainder O_{s,p}(X^(1−γ) log(2+X)), in place of o(X). In the root term, the orbit correction adds only O(sqrt X), so every strict modular capacity deficit yields a power-saving lower bound for the number of missed odds in the selected class.

Details: let L=floor(γ log₂ X) and condition on L top and L bottom bits in each dyadic length n with n≥2L+1; fixing the first block and appending the last block retains the source's joint uniform residue distribution conditional on the final parity, up to O(λ^(n−2L)). Discard n≤2L at total cost O(2^(2L)). The boundary between included/excluded cylinders under H_s≤X has O_s(X2^(-L)+2^L+log(2+X)) parameters as in the source cutoff calculation (the leading interval width adds another O(X2^(-L)) uncertainty). On included cylinders the total count times the error is at most O_p(sum_{n=2L+1}^{log₂(C_s X)+1} 2^n λ^(n−2L)), bounded by O_{s,p}(X^(1−β+2βγ) log(2+X)) because 2λ≥1. With our choice 1−β+2βγ=1−γ, and 2γ≤1−γ. The parity capacity has O_s(sqrt X) error already. This proves the stated effective rate. Uniformity for growing p or a growing bank is not claimed.

Three structural roots: S177 private-prime valuation maxima (finite lcm closure), S184 rank-K ideal transition (capacity is not distinct occupancy), S203 continuation Smith lattice (finite divisor set encodes all modular blindness). The resulting finite optimization diagnoses the limits of the weighted-capacity approach; it is not a general impossibility theorem for finite banks or a Chan–Pak proof.
