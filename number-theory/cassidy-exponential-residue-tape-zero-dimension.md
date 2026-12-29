# Cassidy residue observer: exact tail reconstruction and zero-dimensional value set

Corpus C056 (lines 22001–22400) gives the signed odd A000568 residue background with exponential generating function sin z, and the residual binary correction r_n. At z=pi, the background cancels identically; the proposed rho is 4e^-pi times the factorial-weighted binary residual tape. This note proves a new information property without claiming its particular numerical value transcendental.

Put a_j=pi^(2j+1)/(2j+1)!, j>=1. The initial k=1 bit is fixed in the corpus convention (n=3); start the varying residual tape at k=3. For j>=1,
```
a_(j+1)/a_j=pi²/((2j+2)(2j+3)) <= pi²/20 < 1/2.
```
Hence the entire tail after j is strictly smaller than a_j:
```
T_j=sum_{l>j} a_l <= a_j * q_j/(1-q_j), q_j=pi²/((2j+2)(2j+3)).
```
Therefore for two distinct binary tapes with same fixed first bit, the first differing variable bit at j dominates every later difference. Their real encodings are separated by at least 4e^-pi(a_j-T_j)>0. The exact rho is an injective observer of the full residual bit tape, *not merely* a finite integer polynomial. Given the earlier bits, threshold at a_j recovers the next bit greedily (or use midpoint between a_j and T_j for maximum noise margin). Uniform measurement error smaller than half the minimum cylinder gap through a prefix length suffices to recover that prefix. Exact real encoding is thus lossless while finite precision pays a factorial price.

The value set C={sum_{j>=1} b_j a_j : b_j in {0,1}} is compact and has Hausdorff dimension zero. After J bits there are 2^J cylinder intervals of length T_J; the factorial ratio gives -log T_J=Theta(J log J). For any s>0 the sum of the s-powers of their diameters is <=2^J T_J^s ->0. Hence dim_H C=0, despite the uncountably many tapes and the injective map. Rescaling by 4e^-pi and adding the fixed first coefficient preserves this property. In particular the natural epsilon-type boundary derived from 1-rho lives in an extremely thin address set, not a continuum of generic real encodings. This says nothing about whether the specific rho arising from the tournament residues is algebraic or transcendental; a zero-dimensional Cantor set can contain both.
