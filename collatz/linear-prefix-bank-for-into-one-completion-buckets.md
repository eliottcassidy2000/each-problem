# Uniform linear prefix banks for the signed INTO-1 completion buckets

The compact prefix-bank question in the [all-exponent C2'b calculation](https://github.com/eliottcassidy2000/each-problem/commit/df818bc9c9577b4c0c8e3ea851d84831d80d9845) has a linear bound at every depth r≥2. For positive prefix letters e₁,…,e_(r−1), write S_j=e₁+⋯+e_j and

    ρ = Σ_(j=0)^(r−1) 3^(r−1−j) 2^S_j,   S₀=0.

Every unit target X mod 3^r has a prefix with S_(r−1)≤4r−2. If in addition the bank must satisfy the actual margin condition, there is a prefix with all e_j≥2, S_(r−1)≤5r−3 and ρ<2^(5r−1). Thus C=5r−3 works in both hypotheses of the peer's all-exponent bank: every completion bucket is covered and B<2^(C+2). For E≥5r−2 one can append the last letter E−S_(r−1) and obtain the stated margin fence. This is about this signed source class and preserves the known finite failure; it is not ordinary Collatz convergence.

## Top exponent first, low ternary digit first

Let ℓ be the minimum allowed letter (1 or 2), m=r−1, and initially a=X. Choose S_m in the four consecutive integers starting at (ℓ+3)(r−3)+2ℓ+5, so that a−2^S_m is divisible by 3 but not by 9. Among four consecutive exponents there are two with the required parity and their power residues mod 9 differ; at most one hits the forbidden residue a mod 9. Replace a by (a−2^S_m)/3, still a 3-adic unit.

For j descending from m−1 to 2, find S_j=S_(j+1)−d with d∈{ℓ,ℓ+1,ℓ+2,ℓ+3} by the same four-choice argument and divide the residual by 3. For the last j=1, the needed congruence is a−2^S_1≡3 mod 9, not simply a nonzero next trit. Choose the decrement in six consecutive values ℓ,…,ℓ+5; powers of 2 traverse all units mod 9. The reserved budget leaves S₁≥ℓ. The final unspent exponent S₁ is itself e₁. Reversing these congruences verifies ρ≡X modulo 3^r. For r=2, choose S₁ directly in [ℓ,ℓ+5] to give 2^S₁≡X−3 mod 9.

The largest initial exponent is (ℓ+3)r−ℓ−1, giving 4r−2 or 5r−3. For ℓ=2 the backwards weighted margin series satisfies

    ρ/2^S_m ≤ Σ_(j≥0)(3/4)^j = 4

strictly, because the sum for a finite prefix is finite. This is why the second mode pays one extra unit per level. For the minus completion bucket E choose X≡−2^E.

## Scope and scale

The cap has the elementary necessary counting constraint binomial(C,r−1)≥2·3^(r−1), so a universal cover needs C≥(κ−o(1))r, where κ log κ−(κ−1)log(κ−1)=log 3 and κ≈1.641794. The constructive constants 4 and 5 are not claimed optimal.

The construction was replayed for every unit target at every depth 2 through 10, in both modes. Standalone Python:

    def bank(r,x,l):
        if r == 2:
            return [next(s for s in range(l,l+6)
                         if (x-(1<<s)-3)%9==0)]
        start=(l+3)*(r-3)+2*l+5
        s=next(s for s in range(start,start+4) if (x-(1<<s))%9 in (3,6))
        w=[s]
        x=(x-(1<<s))//3
        for j in range(r-2,0,-1):
            d=next(d for d in range(l,l+(6 if j==1 else 4))
                   if (x-(1<<(s-d)))%9 in ((3,) if j==1 else (3,6)))
            s-=d
            w.append(s)
            x=(x-(1<<s))//3
        return w[::-1]

    for r in range(2,11):
        M=3**r
        for x in range(1,M):
            if not x%3: continue
            for l in (1,2):
                w=bank(r,x,l)
                assert all(b-a>=l for a,b in zip([0]+w,w))
                assert w[-1]<=(l+3)*r-l-1
                rho=1
                for s in w: rho=3*rho+(1<<s)
                assert rho%M==x
                if l==2: assert rho<2**(5*r-1)
