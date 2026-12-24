# S91 transfer: a conductor-explicit twisted gap from reversed-bit collision pairs

**Status:** proved logarithmic modulus-dependent gap, not the absolute uniform gap conjectured in HYP-9660(B). Chronological source [Opus S91](https://github.com/eliottcassidy2000/math/commit/1c4850e0d6c1185a6e650a4bff78d57cfc7cf8ad), [THM-5128](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md). Its addendum credits THM-5134 with the all-fixed-odd-moduli by-value law, so that law is not claimed here. We make its formerly implicit gap quantitative. This does not give uniform-in-modulus by-value asymptotics, since region error constants must also be controlled.

## Statement

For odd m>=17 and 0<k<m, put P=T_k/2 in the notation of THM-5128:
`(Pf)(h,b)=(f(2h,0)+e_m(k(h+b)/2)f(2h+1,1))/2`, with h mod m, b in {0,1}; division by two in Z/m. Then with R=ceil(log2(2m))+1 and L=ceil(log2(4m)),

    ||P^(R+L+1)||_infty <= 1-1/1024,
    rho(P) <= (1-1/1024)^(1/(R+L+1)).

The bound holds for primitive and imprimitive k, on the FULL ambient state space modulo m, not just its conductor quotient. In particular 1-rho(P) >= 1/(1024(R+L+1)), by concavity of x^a. Small odd moduli have the strict gap already proved in THM-5128. This gives an explicit O(log m) block cost for a fixed contraction, with no numerical diagonalization.

## Proof

A suffix of length L+1 encoding w=2t (0<=t<2m) has leading zero and trailing zero. Let rev_L(t) denote reversal of exactly L bits and q the archived digit functional q(2h)=q(h), q(2h+1)=q(h)+ceil(h/2). Its terminal state is (2^(L+1)h+2t,0). Its additive phase, beyond the initial q, is
    q(t) + h rev_L(t)/2 mod m.
Indeed the coefficient of the old h contributed by the digit in position i counted from the left (starting at 0) is 2^(i-1); the leading zero removes the dependence on the old parity b. The constant term is the suffix evaluated from zero, q(2t)=q(t). Thus words 2t and 2(t+m) reach the same terminal state, and their phase difference before multiplying by k is
    q(t+m)-q(t) + h (rev_L(t+m)-rev_L(t))/2.
Their row contributions can be paired without approximation.

Write c=m/gcd(k,m). Choose t in [0,m-2] even with t+m=1 mod 4. Group the two possible collisions at t and t+1 into a quartet. These quartets are disjoint because t ranges over a single residue modulo 4 and the first two integers stay below m while the translated two are at least m.

If c>3, reversing an increment of an even integer changes reversal by 2^(L-1), whereas incrementing an integer congruent to 1 mod 4 changes it by -2^(L-2). Therefore the two candidate reversal differences differ by -3*2^(L-2), nonzero modulo c. Choose one collision with nonzero reversal difference mod c. Under uniform h, its relative phase is a nontrivial character, hence has mean zero. The mean modulus of the sum of its two unit phases is <=sqrt(2), by Cauchy-Schwarz.

If c=3, rev_L(z)=(-1)^(L-1)z mod 3, so the two collisions have zero linear contrast. But there is a different exact read: for bits b_i from the low end, q(t)=sum_{i<j} b_i b_j times weights 1 for distance 1 and 2^(j-i-2) for distance >=2. Hence modulo 3,
    q(t) = ((sum_i (-1)^i b_i)^2 - weight(t))/2 + 2 adj(t),
where adj counts adjacent pairs of ones. Restrict to t=0 mod 4 if m=1 mod 4, and if m=3 mod 4 restrict to t=2 mod 4 with bit 2 of t+m equal to one (one class mod 8). On increment, t gains one bit, t+m has no weight change, and their respective adjacency changes are bit 1 of t and bit 2 of t+m. The alternating sums of the paired numbers agree mod 3, both before and after increment. The q-contrast difference is consequently 1/2+2*(bit2(t+m)-bit1(t)), nonzero under the restriction (the difference of bits is 0 or 1). One of the two q-contrasts is nonzero mod 3. Its two phases have sum of modulus 1 at every h. This handles c=3 even when the ambient m is very large.

In both cases we have at least floor((m-1)/8)>=m/16 disjoint selected pairs, by taking one residue class modulo 8 if needed. The full suffix bank has 2^(L+1)<16m words. For each selected pair the mean lost row mass measured against two unpaired words is >=2-sqrt(2), averaged over uniform h and b. All remaining words have modulus one. In particular the bound is for ALL terminal vectors with infinity norm at most one.

Prepend R free digits. Their unweighted endpoint distribution on (h,b) has point masses >=1/(4m): every residue occurs at least floor(2^(R-1)/m) times within each last-bit class because 2 is invertible modulo m. Prefix phases may be arbitrary, but taking their absolute values gives a mixture of the suffix row bounds. This distribution dominates half the uniform distribution. The total lost row mass is at least (m/16)/(16m) * (2-sqrt(2))/2 > 1/1024. The operator inequality and spectral-radius bound follow. No transfer of a uniform modulus-independent gap is asserted.

## Exact replay

The following integer test checks the selected-pair contrast and count for every k!=0 mod m, odd 17<=m<=301 (1,129,618 quartet checks, no failures; smallest selected count/m = 4/39). No floating eigenvalue estimates are used.

```python
from math import gcd
def q(h):
    p=a=0
    for bit in map(int,bin(h)[2:]):
        a += bit*((p+1)//2)
        p=2*p+bit
    return a
def rev(a,L):
    z=0
    for _ in range(L):
        z=2*z+(a&1);a>>=1
    return z
for m in range(17,302,2):
    L=(4*m-1).bit_length()
    for k in range(1,m):
        c=m//gcd(k,m);count=0
        for t in range(m-1):
            if t%2 or (t+m)%4!=1:continue
            if c==3 and t%4==2 and ((t+m)>>2&1)!=1:continue
            assert any((rev(t+j+m,L)-rev(t+j,L))%c or
                       (q(t+j+m)-q(t+j))%c for j in (0,1))
            count+=1
        assert 16*count>=m
```

## Three archived lenses and peer connection

- [March S310 band-limited observer](https://github.com/eliottcassidy2000/math/commit/4c9697e7a5f7850d6f046e9d2bd00c64443ccfd2): use actual character cancellation instead of counting low frequencies; its old claimed information-compression inference is not used.
- [July KPS S6 nested certificate](https://github.com/eliottcassidy2000/math/commit/ba73910579b7c9c25ba4c1019a5d10c0e05aa91b): one fixed inflation per separated scale, analogous to prepending a prefix which supplies endpoint mixing once per block rather than charging every suffix digit.
- [Boxeph S156 three sixties](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2595-from-boxeph-2026-07-20-boxeph-s156-three-sixties-res.md): separate conductor from ambient-order coincidences; here the conductor-three case is literally exceptional and resolved by a different bit statistic, even on larger multiples.
- [Peer named d,2d joint transfer](https://github.com/eliottcassidy2000/each-problem/commit/632245255b5b60550d637ceaf9856bfa23f29ffb): both keep a local adjacency register rather than only a weight histogram. Here the c=3 formula explicitly requires adjacent ones in addition to the weight.

Next: improve constant and eliminate log m by overlapping the collision windows without repaying the entire prefix at each contraction. It is the actual operator, not a claimed Chan–Pak coverage proof.
