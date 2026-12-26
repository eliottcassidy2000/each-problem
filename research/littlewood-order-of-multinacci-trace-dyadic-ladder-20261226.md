# Exact dyadic periods of multinacci trace clocks (archive pass 683)

Source: [Opus S90l](https://github.com/eliottcassidy2000/math/commit/ec73d3ff5fa0332072506a165fa0375d50ddf097). This proves and substantially extends its eight-period observation, while refuting the asserted stabilization for higher memory. Compare the [earlier cubic marked trace pairing](https://github.com/eliottcassidy2000/each-problem/commit/3d559378d9888239904f09d43ca8b9751351718b), which treated one matrix, not an arbitrary number of memory states.

## Theorem

Let d>=2, q=d+1, M the integral companion of x^d-x^(d-1)-...-x-1, and T_n=tr(M^n), including T_0=d. Write P_k for the exact trace period modulo 2^k, and Q_k for the matrix order. Then

| q | P_1 | P_k (k>=2) | Q_k (all k>=1) |
|---|---:|---:|---:|
| odd | q | q*2^(k-1) | q*2^(k-1) |
| even | 1 | q*2^(k-2) | q*2^(k-1) |

The one-state degenerate clock is the constant 1. Thus mod 8 the actual periods at d=2,3,4,5,6,7 are 12,8,20,12,28,16. Exactly d=3 has period 8. Higher memory neither stabilizes at eight nor grows as a universal power of two. For even q, the trace always forgets precisely the top matrix-order bit at k>=2; at k=1 it forgets the entire q-phase. For odd q it forgets no period, though that alone does not mean every individual trace value determines phase.

## Proof

Set X=M^(q-1). The companion equation gives M^q=2X-I, so M^(2q)=I+4B, B=X^2-X. Mod 2 the matrix order is q: it divides q, and any proper divisor is <=q/2<d, impossible for a companion with minimal polynomial degree d. Also X-I and B=X(X-I) are nonzero mod 2 (X is invertible and X mod2 equals M^-1). The first square raises the valuation from 1 to 2 and each subsequent square raises it exactly one, by (I+2^a D)^2=I+2^(a+1)(D+2^(a-1)D^2), a>=2. This proves Q_k.

Newton's trace generating series follows from det(I-tM)=(1-2t+t^q)/(1-t). In particular for n>=1,
T_n+1 = [q|n] q (-1)^(n/q) + sum_{j>=1, n=j+q*l, l>=0} 2^j (-1)^l (binom(j+l-1,l)+q*binom(j+l-1,l-1)).
Here a negative binomial lower argument means zero. Indeed expand -log(1-2t+t^q) about 1+t^q and apply t*d/dt; n/j*binom(j+l-1,l) is precisely the indicated integer. This gives a finite calculation modulo 2^k, retaining only j<k. The same baseline at n=0 is T_0=q-1. Mod 2, T+1 is supported exactly on multiples of q if q odd, and vanishes identically otherwise. For even q modulo 4, T_n+1 equals q at residue 0, 2 at residue 1, and 0 otherwise. Its least period is q: either a singleton or an adjacent two-site block in a cycle q>=4. For odd q modulo 4, shifting q changes the baseline at residue 0 by 2 mod4, whereas matrix order 2q is a period. Thus the claimed base periods hold.

For odd q, let k>=2 and M^(q*2^(k-1))=I+2^k D_k. Repeated squaring gives D_k=B mod2. At n=1, tr(M B) mod2 = T_(2q-1)-T_q =1 (the former odd, the latter even). Hence the shift by P_k fails mod 2^(k+1), while the double shift works by the matrix bound. Induction proves the odd row.

For even q at k=2, test the shift q mod8 directly: T_(n+q)-T_n=2(T_(n+q-1)-T_n). For q=2 mod4 choose n=0; for q=0 mod4 choose n=1. In either case the difference is 4 mod8. The shift 2q does work, because M^(2q)=I+4B and every T_n is odd, so tr(M^n B) is even.

For even q and k>=3 write M^(q*2^(k-2))=I+2^(k-1) E_k. E_3=B; E_4=B+2B^2; E_k=E_4 mod4 thereafter. For every n, tr(M^n B^2) is even: reduce mod2 to M^(n-4)+M^(n-2), using M^q=I and the all-odd trace sequence (negative exponents allowed by invertibility). Hence tr(M^n E_k)=tr(M^n B) mod4, always even. This establishes the upper period at level k, while testing level k+1 requires a trace equal to 2 mod4. At n=1 this trace is T_(2q-1)-T_q=-q mod4, nonzero when q=2 mod4. At n=2 it is T_(2q)-T_(q+1)=q-2 mod4, nonzero when q=0 mod4. Thus P_k fails at the next level. The double shift works by the preceding parity argument. Since a lifted least period is a multiple of its reduction and divides the exhibited double, the induction is exact.

## Exact replay

The following independent recurrence and finite least-period scan checks q=3..24,k=1..8 (176 period checks). It computes two full windows plus d terms, without eigenvalues or rounding. The candidate period is a multiple of the matrix order; any smaller least period must divide that window.

```python
for q in range(3,25):
    for k in range(1,9):
        m=2**k
        d=q-1
        a=[d%m]+[(2**i-1)%m for i in range(1,q)]
        N=q*2**k
        while len(a)<2*N+d:
            i=len(a)
            a.append((2*a[i-1]-a[i-q])%m)
        p=next(v for v in range(1,N+1)
               if N%v==0 and all(a[i]==a[i+v] for i in range(N)))
        expected=q*2**(k-1) if q%2 else (1 if k==1 else q*2**(k-2))
        assert p==expected,(q,k,p,expected)
```

The JS integer implementation of this replay returned all 176 expected periods. In particular the S90l mod8 word [3,1,3,7,3,5,7,7] is correct; the inference of Bott/Clifford stabilization is not. It is an arithmetic period of a signed companion recurrence. The exact trace at index 8 is 131 and prime; no inference about infinitely many such primes, Bott theory, or Fermat primes follows.

## Archive bridges and next test

- [Signed 89/11 curvature clock](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/signed_89_11_curvature_moore_layers_20261208.md): signed decimation and quotient phase are different. The even-q top-bit loss above is similarly a loss under a trace observer, not an actual shorter matrix return.
- [Zeckendorf weighted independent-set Jacobsthal chart](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/04-computation/zeckendorf_deep2.py): exact recurrence comes from local choices. Here the determinant expansion is a signed circular boundary with a q-periodic wrap plus a finite binomial carry bank. That is why the parity of the memory length, rather than an abstract dimension label, governs the visible period.
- [Marked FCC/BCC solid shell parity](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/pollock-dyadic-shell-density-and-marked-solid-parity.md): the marked coset matters, just as the fixed indices 1 and 2 detect the otherwise invisible lift. The common occurrence of eight is not yet a proof connecting the solid shells to this recurrence.

The [peer's finite parity wall for full subset-orbit Gram](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/hadamard-full-subset-orbit-gram-spectrum-parity-threshold-20261223.md) likewise separates orbit parity from an unmarked scalar threshold; here there is an exact all-depth analogue in the period. Proposed joint test: identify the smallest marked linear matrix read which recovers the missing bit for every even q, uniformly in k. The literal matrix entry is a candidate, while trace shifts cannot recover that bit. No resolution of a global open problem is claimed.
