# Kind-pasteur S13: rigorous power-saving for mod-seven parameter intensity

**Proved:** a uniform explicit power-saving for the finite-scale mod-seven bias of every fixed physical O/Z seed not confined modulo seven. This addresses the archived open *parameter intensity* question, not the conjectural Poisson law for missed distinct values.

Source: [THM-4888 finite O/Z banks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/finite_oz_bank_poisson_root_changes_20261106/PROOF.md), which credits Session206's exact modular image and limiting weighted parameter capacity, and explicitly asks for a decay rate of the finite-scale mod-seven bias. The tail identity and limiting capacity are inherited. We prove a rate using a finite exact mixing certificate together with the low-digit height conditioning. No use of the empirical Poisson approximation.

## 1. An exact 98-state chain

Use the source notation s=(h,R,e,d) and inherited tail formula

    H_s(m)=h+Rm-d Q(m)-e(m mod2),
    Q(2m)=Q(m), Q(2m+1)=Q(m)+m+(m mod2), Q(0)=0.

Read the binary digits of m in high-to-low order. The state (u,v)=(m mod14,Q(m) mod7) transitions with a fair bit b to

    u'=(2u+b) mod14, v'=v+b(u+(u mod2)) mod7.

For every target state its last bit is fixed by u' parity, and there are exactly two predecessors: the unique old u mod7 has two lifts mod14, and each forces one old v. Thus the uniform distribution on 98 states is stationary.

Let P be its fair-bit kernel. An exact integer 24-step walk census gives maximum total-variation distance between any two rows of P^24 equal to

    rho = 4739314/16777216 < 1.

Here total variation is half the L1 distance. For reproducibility the maximum integer L1 numerator is 9478628 with lexicographic state indices 21 and74 (u*7+v). The standard coupling/Dobrushin inequality follows directly by decomposing a difference of probabilities into its positive and negative parts: one application of the 24-step kernel contracts any total variation by at most rho. Hence, uniformly in the initial state, after L free digits the distance to uniform is O(2^(-gamma L)), gamma=-log2(rho)/24=0.0759897159... . This is a certified lower bound on the mixing exponent, not a claim of the optimal eigenvalue.

All integer certificate arithmetic:
```python
p=7; N=2*p*p
def nxt(i,b):
    u,v=divmod(i,p)
    return ((2*u+b)%(2*p))*p+(v+b*(u+u%2))%p
A=[[int(i==j) for j in range(N)] for i in range(N)]
for step in range(24):
    B=[]
    for row in A:
        z=[0]*N
        for i,c in enumerate(row):
            z[nxt(i,0)]+=c
            z[nxt(i,1)]+=c
        B.append(z)
    A=B
assert max(sum(abs(a-b) for a,b in zip(A[i],A[j]))
           for i in range(N) for j in range(i+1,N))==9478628
```

## 2. Exact height conditioning rather than uniform digit assumption

For a positive physical seed the cone gives R>=2d>0. The inherited binary identity implies

    Q(m)=m y(m)+O(log(m+2)),
    y(m)=sum_(j>=0) b_j 2^(-j-1),

where b_j are the binary digits in low-to-high order (the bit reversal fraction). Indeed replacing each floor in the identity by its real argument costs at most the digit count, and adjacent-pair terms cost at most that count. Fix the lowest l bits, let B=2^l and a=m mod B. Then y_l, the first l binary digits of y, depends only on a, and 0<=y-y_l<1/B. For m of size O_s(X), H_s(m) differs from m(R−d y_l) by O_s(X/B+log X).

Consequently the height cutoff H_s(m)<=X, on residue a modulo B, differs from the single threshold m<=X/(R−d y_l) by at most O_s(X/B+log X) in absolute m. Across all B suffixes, the number of parameters that might be misclassified is O_s(B+X/B+log X). (Each affected interval is counted at its actual step B.) This is the physical height fence, not a random-residue heuristic.

For a fixed suffix a, the high part n=floor(m/B) ranges over an initial interval of length O_s(X/B). Partition every such initial interval into dyadic prefix cylinders, at most one of each length. In a cylinder of size 2^L the high fixed prefix gives one deterministic initial state and the L free digits mix as above. Hence for any fixed suffix, its mod-seven state-count discrepancy is O_s((X/B)^(1−gamma)+1); this follows by summing the geometric sequence of cylinder errors 2^L * O(2^(-gamma L)). Leading zeros can be prefixed without changing the initial state.

After this uniformly mixed high part, append the prescribed low bits. The final m mod7 is an invertible affine function of the previous m mod7 and final Q mod7 is the previous Q + a function of the first register and its parity. Thus the pair (m mod7,Q mod7) is uniform under a uniform input state, even though final parity is the prescribed low bit. If gcd(R,d,7)=1, the readout h+R m−dQ−e parity is uniform mod7. Total variation cannot increase under appending a fixed suffix and taking this readout.

## 3. Quantitative capacity per residue

The resulting count of indexed parameters in each residue c mod7 below X is

    C_c(X) = [log(R/(R−d))/(7d)] X
             + O_s(B + X/B + X^(1−gamma) B^gamma + log X).

The Riemann sum for the simple height threshold uses every reversed low-bit phase once, with the same integral as the inherited capacity theorem; its error O_s(X/B) is included. Set B comparable to X^(gamma/(1+gamma)). This proves

    C_c(X) = (c_s/7) X + O_s(X^(1−delta)),
    c_s=log(R/(R−d))/d, delta=gamma/(1+gamma)=0.0706230875... .

Differencing at X and 2X gives the same uniform main term and error in a dyadic window. Thus the spread of the normalized residue intensities decays rigorously as O_s(X^-delta). The bound is conservative because it uses full-state total variation, not the best scalar Fourier mode.

If 7 divides both R and d, the exact archived confinement H_s(m)≡h−e(m mod2) is retained; the respective parity weights come from the two half-integrals. The same height-approximation proof yields O_s(sqrt X) counting error there without mixing. We do not claim uniformity in growing seed height or modulus.

This supplies a rate for the archived mod-seven intensity bias, not its exact oscillatory coefficients or a rate for the distinct-value miss probabilities. In particular no implication of the Poisson conjecture or finite-bank noncoverage is asserted.

Three source splices: THM-4888's digit recurrence and mod-three run law, Session206's weighted capacity, and [S199 phase-conditioned word capacity](https://github.com/eliottcassidy2000/each-problem/commit/2958401ec5d4dd725217999d9690961e44dfecb2). The peer S5983 modular reader discrepancy and S231 protected-window capacity similarly retain physical suffixes before estimating the size-weighted population. S174 locked mirrored CRT repair is an exact complementary thin-family mixing problem; this proof concerns the unrestricted binary tail and a fixed seed.
