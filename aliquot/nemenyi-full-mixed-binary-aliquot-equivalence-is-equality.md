# Full mixed binary aliquot language distinguishes every positive integer

Source: [S114 aliquot continuation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/aliquot/ALIQUOT_CONTINUATION.md). It classifies dilation-only binary response by parity and odd squarefree kernel, proves an infinite split after one s, and explicitly leaves the equivalence of the full mixed language open. The following theorem closes that equivalence, using the classical unconditional Dirichlet theorem on primes in reduced arithmetic progressions.

Let the actual positive source n have binary observation o(n)=s(n) mod2. Allow multiplication by any named prime and the actual aliquot operation s(n) when positive. Then **the exact future-response quotient for this full mixed language is equality of integers**. In fact any two distinct positive sources can be distinguished using at most two prime dilations BEFORE ONE aliquot step, followed by a finite dilation word and the binary read. All intermediate sources remain positive.

## Proof
For positive x define its abundancy I(x)=sigma(x)/x. Suppose x,y>1 are distinct. If I(x)=I(y), choose a prime p with different exponents e=v_p(x), f=v_p(y). Multiplying both by that prime gives new abundancies according to
```
I(px)/I(x)=sigma(p^(e+1))/(p sigma(p^e))
          =1+1/(p sigma(p^e)).
```
This is strictly decreasing in e, so I(px)≠I(py). If one source is1, first multiply both by2: the new source2 has abundancy3/2, whereas every other even number has strictly larger abundancy (either larger 2-exponent or additional odd prime support). Thus after at most one preliminary common prime dilation we have distinct x,y>1 with different abundancy.

Put a=s(x), b=s(y), c=sigma(x), d=sigma(y), all positive. Their linear forms L_x(T)=aT+c and L_y(T)=bT+d are nonproportional, because a/c=1-1/I(x) and b/d=1-1/I(y) differ. Choose an odd prime ell not dividing a,b,c,d or the nonzero determinant ad-bc (infinitely many choices). Modulo ell there is a unique nonzero residue z=-c/a at which L_x vanishes, and L_y(z) is nonzero. Of the ell lifts of z modulo ell², exactly one makes L_x vanish modulo ell². Choose any other lift z' (a unit modulo ell²). Dirichlet's theorem supplies infinitely many primes q≡z' mod ell²; choose q not dividing xy.

By coprimality and sigma(q)=q+1,
```
s(qx)=q s(x)+sigma(x)=L_x(q),
s(qy)=q s(y)+sigma(y)=L_y(q).
```
Hence ell occurs to valuation exactly one in s(qx) and zero in s(qy). The two positive successors have different odd squarefree kernels K_x and K_y. The inherited S114 binary dilation law
o(nm)=1[k(n)=k(m)] XOR (e(n)e(m))
now distinguishes them using the even multiplier 2K_x: it forces the XOR parity term to zero and its odd squarefree kernel is K_x. Factor this finite multiplier into the allowed named prime letters. This completes the separator. Conversely identical sources clearly have identical responses under every common legal continuation.

The use of Dirichlet is for existence of one prime in an explicitly prescribed progression and does not yield a small multiplier or algorithmic factoring speedup. The proof shows one actual aliquot call is already enough for a full separation, when preceded by allowed named dilations, rather than requiring repeated s. A fixed finite prime alphabet need not have this power and remains a distinct question. The absorbing terminal state can be included without affecting the separation of positive sources.

Historical links: S78 paired prime-power residue recovery used two full integer observations; S84 full FUS promotion observer recovered named exponents; S101 all-suffix denominator quotient became injective through finite-field translation separation. Here the original one-bit divisor parity observer attains full distinguishing power only after a single arithmetic return, and the marked prime residue supplies the decisive phase. This closes the stated observer equivalence, not the aliquot termination or prime-untouchability conjecture.
