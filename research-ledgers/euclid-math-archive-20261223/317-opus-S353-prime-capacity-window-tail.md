# Rotation 317 — prime-factor fractional moment bank for a common shifted window

Source [Opus S353](https://github.com/eliottcassidy2000/math/commit/897716d7341aa12d51a9b1fa3aec2e8a24ef16003e9f) proves the aligned single-comb counting lemma. [Pass315](https://github.com/eliottcassidy2000/each-problem/commit/57428848a28fa1885c86ae5c2fb32fa4ed8a0df5) proves lcm covariance filtering; [Parmenides' follow-up](https://github.com/eliottcassidy2000/each-problem/commit/beac3922578a736c617df8701ef76b9c7b063594) establishes conditional independence for pairwise-coprime effective moduli and asks about coloring the overlap graph. Here is a fractional prime-factor bound stronger than ordinary or fractional graph coloring on some banks.

Let window length L=r/s in lowest terms, let x be uniform mod1, and keep the tooth density ρ in (0,1). Write x=U+K/s, with U uniform in [0,1/s) and K uniform in {0,...,s−1}, independently. Define the centered window masses W_a=integral_x^{x+L} 1[||at||<ρ/2] dt−ρL. For speed a, W_a given U depends only on K mod m_a=s/gcd(a,s), because shifting K by m_a shifts the phase by an integral number of periods. Its conditional expectation is exactly zero: summing the s shifted window integrals counts r copies of each elementary interval in a full circle. If m_a=1 the variable is identically zero. Its range (maximum minus minimum over all phases) is
    R_a=min(ρ,1−ρ,{aL},1−{aL})/a
by splitting off floor(aL) periods and varying the residual arc against an arc of width ρ. This is an exact unconditional range, also an upper bound on every conditional range.

## Prime-capacity moment inequality

Remove the deterministic variables m_a=1. Let weights w_a be real. For each remaining speed choose an exponent α_a in (0,1] satisfying
    Σ_(a:p|m_a) α_a <=1
for every prime p dividing s. Then for all real t,
    E exp(t Σ_a w_a W_a) <= exp[ (t²/8) Σ_a w_a² R_a²/α_a ].

Consequently either one-sided tail at height η>0 is bounded by
    exp(−2η² / Σ_a w_a²R_a²/α_a).
If all w_aR_a vanish the sum is exactly zero. Minimize the denominator over the positive α variables to obtain a computable convex bound for the actual bank. A simple admissible value for each α_a is 1/max_{p|m_a} |{b:p|m_b}|. It retains named prime supports, not just their pairwise intersections.

Proof: CRT decomposes K mod s into independent uniform prime-power coordinates K_p. Given U, W_a is a function of the coordinates whose primes divide m_a. For any nonnegative functions f_a on those supports, generalized Hölder on independent product coordinates gives
    E ∏_a f_a^α_a <= ∏_a(E f_a)^α_a.
For completeness, integrate one coordinate p first; factors not depending on p pass through. Apply Hölder with exponents 1/α_a to the factors involving p and add a constant factor 1 if the sum of α is less than 1. Replace each affected f_a by its integral over that coordinate. Continue by induction on remaining coordinates; all exponent conditions are unchanged. Apply this inequality with f_a=exp(t w_a W_a/α_a). Conditional centering and the standard bounded-range mgf lemma yield E(f_a|U)<=exp(t²w_a²R_a²/(8α_a²)). Multiplying and averaging U proves the claim. Optimize Markov's parameter for the tail.

This is a prime-incidence fractional packing, not a claim of unconditional independence. Every independent set of the modulus-overlap graph is a disjoint-support family, so ordinary coloring with C colors gives α_a=1/C. Fractional coloring also provides feasible α=1/χ_f via the weighted collection of independent sets. But the prime-capacity constraints can be weaker than all clique constraints, yielding an improvement.

Example s=30, L=1/30, speeds (5,3,2) give moduli (6,10,15). Their dependency graph is a triangle, hence χ=χ_f=3. Yet α=1/2 for each is legal: each of 2,3,5 occurs in exactly two moduli. For normalized weights w_a R_a=1, the graph-color denominator is 9 while the prime-capacity denominator is 6. The corresponding tail exponent improves by factor 3/2. It is a sufficient bound, not an assertion the actual triple is independent. For unweighted banks one simply plugs in the literal ranges.

## Exact finite controls

3324 choices (a,r,s) with a=1..12, 2<=s<=30, 1<=r<s, gcd(r,s)=1, ρ=1/7 and u=1/(13s); 67200 conditional residues. Checked period m_a, zero conditional mean, and range bound via exact BigInt fractions. Equivalent Python:
~~~python
from fractions import Fraction as Q
from math import gcd
rho=Q(1,7);lam=rho/2
def frac(z):return z-z//1
def primitive(a,t):
    z=a*t;y=frac(z)
    return (rho*(z//1)+min(y,lam)+max(0,y-(1-lam)))/a
def W(a,x,L):return primitive(a,x+L)-primitive(a,x)-rho*L
n=rows=0
for s in range(2,31):
    for a in range(1,13):
        for r in range(1,s):
            if gcd(r,s)!=1:continue
            L=Q(r,s);u=Q(1,13*s);m=s//gcd(a,s)
            v=[W(a,u+Q(k,s),L) for k in range(s)]
            assert all(v[k]==v[k%m] for k in range(s))
            assert sum(v)==0
            t=frac(a*L);R=min(rho,1-rho,t,1-t)/a
            assert max(v)-min(v)<=R
            n+=1;rows+=s
assert (n,rows)==(3324,67200)
~~~

Archive lenses:
- [Prime exponent registers](https://github.com/eliottcassidy2000/math/commit/cd2be2de34ac23d8435848b09ad6ff0871e46eb0) suggests factoring the actual carrier into prime supports.
- [Weighted reflected strip capacity](https://github.com/eliottcassidy2000/math/commit/05f9e577449c6edfe82773d490541bf46b55c931) suggests retaining incidence capacity rather than a color count.
- [Literal contact constraints](https://github.com/eliottcassidy2000/each-problem/commit/f69b29fd6c8748f921d237f79e42e3cbb289e886) warns that equal aggregate interactions do not determine physical overlaps.
- [Source finite rank pencil](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/session201/rank-pencils/SOURCE-CONTEXT.md) distinguishes independent carriers from repeated reads.

This improves common-shift bounds for a sum of single-comb masses. Applying it to an actual core requires the relevant phase law and a margin large enough relative to the bound; the true union and chosen predecessor window remain separate. No full LRC claim or uniform repair of Klein's variance-peel failure.
