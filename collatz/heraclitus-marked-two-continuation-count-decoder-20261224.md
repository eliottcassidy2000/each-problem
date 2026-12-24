# Two marked continuations read the hidden odd-count clock with a logarithmic suffix

2026-12-24. Exact marked-register theorem, not an unmarked sampling or descent claim.

This extends the [common-source affine entropy bound](https://github.com/eliottcassidy2000/each-problem/commit/776a92ef0d9308dd65cf08877639ede3fd549de8) in the direction of the Lagrange critical-window count/entropy discussion and [3-free equality partition](https://github.com/eliottcassidy2000/each-problem/commit/0dedaded324e1cfe6a502d6b6801082b41b67da4). The actual [Plasma first-visit decoder L851–1050](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/decoding_first_visits.tex#L851-L1050) keeps the adjusted counts alongside the coalescent representatives; its rounding argument loses a small probability to bring the counts onto a grid. Here the experimental question is different: if we are allowed **one additional physically marked continuation of the same hidden prefix**, its odd count can be recovered exactly from much shorter suffixes.

## Exact marked result

Write T(x)=x/2 for even x and (3x+1)/2 for odd x, and J_g(x) for the count of odd steps within g shortcut steps. Let P(X)=aX+b with a odd, integral a,b. Observe the L-bit parity words after g steps for P(x) and P(x+2^g), where both starts are in the intended positive domain (the congruence also works on signed integers). Since the initial g words agree, J=J_g(P(x)) is common and
[
T^g(P(x+2^g))-T^g(P(x))=a3^J.
]
For an arbitrary odd perturbation multiple k of 2^g replace a by ka. The map from a site mod 2^L to its next L-bit parity word is a bijection: equal low j bits give equal first j parities, and changing bit j changes the next parity because the previous odd multiplier is odd. Therefore decode each word to its site residue, subtract, and multiply by a^{-1} mod 2^L. The result is exactly 3^J mod 2^L, independent of the unknown affine intercept.

For L≥3, ord_(2^L)(3)=2^(L−2); this follows from v₂(3^d−1)=1 for odd d and 2+v₂(d) for even d. Thus the marked difference reads J modulo M=2^(L−2), and is injective on any interval of M consecutive integer counts. For g≥2 the least worst-case L for this slope-only read is 2+ceil(log₂(g+1)); g=1 needs two bits. If all allowed counts are 0…g and the offset of an abstract affine chart is arbitrary, no number of further marked sites within the same chart can beat the bound: J and J+M give congruent slopes and equal offsets can be chosen. This lower bound does not assert indistinguishability when extra constraints on actual Collatz offsets are supplied.

All rows in a fixed bank can use the same second starting perturbation; read each row separately. Distinguish even when the first unmarked pair is almost independent, or when it has already coalesced. The new site is not an iid sample; deliberately preserving the original g-bit prefix is essential.

## Exact statistical read budget

For Haar input, any odd-affine row has J~Bin(g,1/2). For the residue-only observation, the maximum posterior mass in each residue is the binomial term nearest g/2 (arbitrary choice on a tie). The chosen representatives are M consecutive integers closest to g/2 when M≤g+1, clipped to 0…g if larger. Therefore the optimal probability is exactly the binomial mass of that central window. For M/sqrt(g)→c any c∈[0,∞], the CLT gives 2Φ(c)−1, since the half-window M/2 divided by the standard deviation sqrt(g)/2 tends to c. In particular L−(log₂ g)/2→+∞ gives probability tending to one, with Hoeffding error at most 2exp(−(M−2)^2/(2g)) for M≥2. For multiple rows no independence is assumed; apply the union bound. This proves an exact marked information threshold rather than relying on the unrestricted chart-intercept entropy.

## Actual odd powers, not just a manufactured affine chart

Let y≡1 mod 2^n, m fixed odd and positive, and perturb y by 2^(n+g). If n+g≥L then
[
((y+2^{n+g})^m-y^m)/2^{n+g}≡m y^{m-1}pmod {2^L}.
]
The two starts y^m and the perturbed power share their first n+g parities. When n≥L, the secant is congruent to m modulo 2^L. Hence their L-bit words after n+g steps give 3^(J_{n+g}(y^m)) after division by m. The first n count is the known count of the seed 1, the same for every row, so the decoder returns the hidden g-step count modulo M. If n≥g+L the frozen quotient as y varies is odd-affine modulo the needed precision (the higher powers have extra 2^n), giving the same binomial law for the hidden count on uniform quotient inputs.

This experimental read supplements, rather than replaces, the first-visit rounding argument; it neither determines the absolute terminal nor proves the Collatz conjecture.

## Distinct archive lenses

* [Four-digit Pell distributed payload](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/collatz-four-digit-sharp-two-reader-exact-payload.md): locally decode an exponent coset before sending its full residue; here the mod-dyadic group order determines the exact alias.
* [Gilbreath arbitrary pinned prefix](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/gilbreath-pascal-parity-arbitrary-prefix-pins.md): a perturbation that preserves the specified prefix but changes a later register. Here the transition stays affine because the prefix is preserved, rather than relying on preservation of a comparison sheet.
* [Secant raw edge fault register](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/heraclitus_secant_rooted_bank_raw_fault_weighted_register_code_20261215.md): distinguish fresh physical sidecar measurements from repeated corrupted readouts. Our second continuation is a fresh controlled input, not a second read of an unmarked orbit.

## Integer replay

Executed 12,683 literal affine and true-power two-continuation checks (g=2…10), with the parity-to-site bijection, common count, exact modular difference, and injectivity of the count table. Full reproducible equivalent Python:
```python
def T(x): return (3*x+1)//2 if x&1 else x//2
def run(x,g):
    j=0
    for _ in range(g): j+=x&1; x=T(x)
    return x,j
def word(x,L):
    b=0
    for i in range(L): b|=(x&1)<<i; x=T(x)
    return b
checks=0
for g in range(2,11):
    L=2+g.bit_length()
    M=1<<L
    D={word(x,L):x for x in range(M)}
    assert len(D)==M
    table={pow(3,j,M):j for j in range(g+1)}
    assert len(table)==g+1
    for x in range(1,1<<g):
      for a,b in [(1,0),(3,7),(5,-1),(9,2),(15,17)]:
        if a*x+b<=0: continue
        y,k=run(a*x+b,g); z,k2=run(a*(x+(1<<g))+b,g)
        assert k==k2
        r=(D[word(z,L)]-D[word(y,L)])*pow(a,-1,M)%M
        assert table[r]==k; checks+=1
    # Genuine powers on a frozen cylinder.
    n=g+L
    for u in range(1,min(1<<g,128)):
      x=1+(u<<n); x2=x+(1<<(n+g))
      for m in [1,3,5,9]:
        y,j=run(x**m,n+g);z,j2=run(x2**m,n+g)
        _,j0=run(x**m,n)
        assert j==j2
        r=(D[word(z,L)]-D[word(y,L)])*pow(m,-1,M)%M
        # total count includes initial common orbit starting 1
        assert table[r*pow(pow(3,j0,M),-1,M)%M]==j-j0
        checks+=1
print(checks)
```

The unresolved step is a comparator that reads a comparable register from a single unmarked finite positive orbit instead of a deliberately perturbed one.
