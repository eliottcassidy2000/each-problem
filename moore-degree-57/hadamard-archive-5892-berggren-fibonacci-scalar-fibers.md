# The Berggren–Fibonacci ray has two decimal scalar sheets

Archive record 5892; source [Petersen/Berggren 89 chambers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/petersen_berggren_89_chambers_20261208/README.md). Extend the full-state period and 89/−11 comparison by calculating the fibers of the actual scalar coordinate. Neighboring honeycomb and Fermat/Pollock packets motivate retaining the sheet rather than only the signless scalar.

## Theorem (all decimal depths)
Let Q=[[1,1],[1,0]], B=Q³=[[3,2],[2,1]], (y_k,x_k)=B^k(2,1)=(F_{3k+3},F_{3k+2}). For s≥3 the full period mod 10^s is P_s=10^s/2. Every x≡1 mod4 occurs exactly twice per period, once at an even k and once at an odd k; no other x occurs. The single additional bit y/2 mod2 is both necessary and sufficient to reconstruct the phase from x modulo 10^s. At s=1 the image is the five odd residues, each four times in period20; at s=2 it is the 25 residues 1 mod4, each four times in period100.

Proof. B²=I+4B, B≡I mod2. Inductive squaring gives B^{2^{j+1}}≡I+2^{j+2}I mod2^{j+3} for j≥0: the 2-adic order is 2^{s−1} for s≥2. (Mod2 it is 1.) The recurrence preserves x≡1 mod4 and toggles y≡2,0 mod4. For each fixed parity of k, stepping by 2^{j+1} toggles exactly the next 2-adic digit of x, since x is odd. Starting at mod4, binary lifting proves the x coordinate bijects each parity of the index modulo 2^{s−1} to the residues 1 mod4.

At 5, Q⁴=I+N mod5 with N=[[4,3],[3,1]], N²=0; the eigenvalue 3 has order4. Thus Q has order20 mod5. Also Q²⁰=I+5C with C≡N mod5. Odd-prime binomial lifting proves order 4·5^s for Q and B. For fixed k mod4, step k+=4 is Q¹²≡I+3N mod5. The lower row (3,1) of N is a left eigenvector of Q, eigenvalue 3; its value on Q^k(1,0) is never zero. Thus every x mod5 occurs once per k mod4, and Q^{60·5^{r−1}}≡I+3·5^r N mod5^{r+1} supplies the nonzero digit derivative at each subsequent lift. Every x mod5^s occurs once per k mod4 phase modulo 4·5^s. CRT joins the two separate 2-adic index classes to the unique 5-adic class sharing that phase at s≥3. At s=1,2 all four phase classes are allowed. The matrix order is the full state period because (2,1) and Q(2,1)=(3,2) are a unimodular basis and B commutes with Q. This also proves the image counts and the one-bit lower bound.

The exact norm y²−yx−x²=(-1)^k exhibits the missing bit as a signed Cassini sheet. At x=89, k=3 gives y=144 and norm −1; the even alias is always present modulo 10^s, but the positive sheet has discriminant 5·89²+4=39609 strictly between 199² and 200². Hence the compatible local companion is not an integral point with that fixed coordinate. Do not conflate the two norm sheets with the scalar multiplicative order of 89.

## Independent exact checks
Enumerate every state in each full period for s=1,...,6 (555,620 iterations). Image sizes 5,25,250,2500,25000,250000. For s≥3 verify two representatives per scalar with opposite parity and opposite y mod4, and verify return to (2,1). Reproducible pseudocode:
```python
for s in range(1,7):
    M=10**s; P=2**max(s-1,2)*5**s
    y,x=2,1; D={}
    for k in range(P):
        D.setdefault(x,[]).append((k%2,y%4))
        y,x=(3*y+2*x)%M,(2*y+x)%M
    assert (y,x)==(2,1)
    assert len(D)==(5 if s==1 else M//4)
    for x,a in D.items():
        assert x%2==1 and len(a)==(4 if s<=2 else 2)
        if s>=2: assert x%4==1
        if s>=3: assert sorted(a)==[(0,2),(1,0)]
```
The even companion index for x=89 at s=3,...,12 is 192,3692,38692,488692,988692,5988692,155988692,155988692,5155988692,155155988692. Iteratively test the ten lifts k+jP_s by binary matrix powering. This is a local compatible family, not an integral solution.

## Structural dictionary
[Phase-only receiver](../pi-digits/hadamard-archive-5881-cyclotomic-phase-only-digit-receiver.md), [Mathieu pairing read](../absolute-shtuka/hadamard-archive-5882-mathieu-pairing-orbital-read.md) and [odd trace versus matrix return](../fermat-primes/hadamard-archive-5888-odd-trace-vs-matrix-return-census.md) all distinguish the aggregate from the named physical state. Fermat's peer result on shared-address carry histories similarly distinguishes scalar decoding from the physical continuation. Here CRT restores exactly one mark, the integer norm obstruction survives all local scalar matches. No inference about a degree-57 Moore graph, Fermat-prime finiteness or integer Collatz descent follows.
