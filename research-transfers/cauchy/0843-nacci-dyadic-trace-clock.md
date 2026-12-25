# Transfer 843 — exact dyadic trace clock of every k-nacci matrix

Historical source: [Opus S90u] (https://github.com/eliottcassidy2000/math/commit/dae91a72472d1f553d9bf3c2673210f200cad964) observed the pentanacci mod 8 period 12 and speculated an eigenangle/logarithm generation law. The actual all-k structure is arithmetic rather than an approximate angle match.

## Theorem
Let k>=2, L=k+1, M the companion matrix of f(X)=X^k-X^(k-1)-...-1, and s_n=tr(M^n), n>=0. For a>=1 the least period of s mod 2^a is
* even k: L*2^(a-1);
* odd k: 1 at a=1, and L*2^(a-2) at a>=2.

In particular the period observed at k=5 is exact and extends to all dyadic depths. The trace is one bit less demanding than the generic matrix clock at odd k.

Proof: (X-1)f(X)=X^L-2X^k+1, hence M^L=2M^k-I and M^(2L)=I+4B, B=M^(2k)-M^k. Newton identities give s_0=k and s_i=2^i-1 for 1<=i<=k (derive by successive substitution in the power sum identities). Mod 2 the matrix has period dividing L; the trace block consists of one zero and L-1 ones for even k, or constant one for odd k.

For odd k, s_(n+L)-s_n=2(s_(n+k)-s_n) is divisible by 4. Mod 4 its L-block has one 1 (n=1) if k=3 mod 4, and two adjacent 1s (n=0,1) if k=1 mod 4; all other entries are 3. Such a block has exact period L (L>=4). At n=2 the shift L difference is 2(s_(L+1)-s_2)=2(1-3) mod 8, nonzero.

For b>=1 expand
M^(2^b L)=(I+4B)^(2^(b-1)).
For even k the trace difference divided by 2^(b+1) is congruent to tr(M^n B) mod 2. At n=1 the two trace indices 1+2k and 1+k are respectively L-1 and 0 mod L, so the residue is 1. For b=0 the corresponding shift L already gives exact valuation 1 at n=1. Thus the full matrix upper period L*2^(a-1) is minimal, inductively from mod 2.

For odd k, tr(M^n B) is always even. For b>=2 the j=2 binomial term has coefficient divisible by 2^(b+2), and tr(M^n B^2) is even because B^2=M^(4k)-2M^(3k)+M^(2k) and each trace is odd. For j>=3, v2(binomial(2^(b-1),j)*4^j)>=b-1-v2(j)+2j>=b+3 (zero terms omitted). Consequently the trace difference is divisible by 2^(b+2) and divided by that power is congruent to tr(M^n B)/2 mod 2. The same statement follows directly for b=1. At n=3 the two indices 3+2k and 3+k reduce mod L to 1 and 2, so their traces differ by 2 mod 4. Thus each lift of the period after mod 4 is exactly a doubling. Since the proven period is an upper bound and the least period divides it and is a multiple of the previous least period, the non-half-period test proves minimality.

## Discriminant correction
The exact all-k discriminant is
`disc(f)=(-1)^(k(k+1)/2) [(k+1)^(k+1)-2^(k+1)k^k]/(k-1)^2.`
Indeed write g=(X-1)f. On each root r of g, g'(r)=r^(k-1)((k+1)r-2k). Multiply over all roots using the constant term of g and evaluate g at 2k/(k+1). Divide disc(g) by f(1)^2=(k-1)^2. This yields 5,-44,-563,9584,205937 for k=2..6. The archive's inconsistent -283 at k=4 is not correct. The formula does not imply primality of any odd factor at the next rung. The proposed universal angle law proportional to log(k-1) cannot hold for arbitrary k, since normalized arguments are bounded by 1 and the logarithm diverges.

## Exact replay
The following standalone Python reproduces the direct recurrence period check at k=2..20 and a=1..8 (152 parameter pairs); the proof above does not rely on it.
```python
for k in range(2,21):
    for a in range(1,9):
        mod=2**a
        L=k+1
        T=L*2**a
        s=[k%mod]+[(2**n-1)%mod for n in range(1,k+1)]
        for n in range(k+1,2*T+k):
            s.append(sum(s[-k:])%mod)
        p=next(d for d in range(1,T+1) if T%d==0 and s[d:d+T]==s[:T])
        expected=L*2**(a-1) if k%2==0 else (1 if a==1 else L*2**(a-2))
        assert p==expected
```

## Cross-connections and scope
The [Cayley filter](https://github.com/eliottcassidy2000/math/commit/6c5355885c7d23baaae8044fbdf31bf2da5585b9) separates stable modes, whereas the modular clock retains the full trace. The [topological rank toolkit](https://github.com/eliottcassidy2000/math/commit/164e6abc193731f5dddff98c1826691dfe0aa57e) separates a true named obstruction from aggregated comparison reads. The [archived Collatz parity investigation](https://github.com/eliottcassidy2000/math/commit/958f5c2d7f3318a3029d96bfb5638db980016b34) likewise needs higher-depth parity information, without an implication between the systems. Gauss's [Chebyshev torus order test](https://github.com/eliottcassidy2000/each-problem/commit/7179082c46a7f7cb735d0fd507ba08022be33604) measures actual multiplicative order; here it is the observable trace rather than a single state that has the shorter clock. No Fermat-prime, Collatz or Hamilton-spectrum conjecture is resolved.
