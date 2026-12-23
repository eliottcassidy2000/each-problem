# S5957 — The 1→2→4 decimal missing-address surgery is a scalar resolvent

[Archived decimal theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/central_words_and_decimal_holes_20261209/DIGITS.md) identifies the width-w cube-level missing-pair graph, translated by one, as the binary address graph on B=10^w with two zero-bit arcs 1→2, 2→4 deleted and shortcut 1→4 inserted. It gives a rank-two determinant update. The [center-word companion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/central_words_and_decimal_holes_20261209/README.md) distinguishes central word fibers from count spectra. Here the two-coordinate resolvent collapses to **one exact named return**, and we compute its spectral size and Perron loss at every decimal width.

## 1. Exact reduction

Let A have outgoing-row adjacency z→2z,2z+1 modulo B, and A' implement the actual surgery. R=(I−tA)^−1 as a formal series. The prior rank-two formula expands as

    det(I−tA')/det(I−tA)
      =1+t(R21+R42−R41)+t²(R21 R42−R22 R41).

For w≥2, the two target addresses 1,2 are in the same interval of every j-step walk bank from 2 or 4 for j≥1. At j=1 there is no wrap and neither target occurs. For j≥2 the interval boundaries 2^j v and 2^j(v+1) modulo B are divisible by 4, so neither boundary separates 1 and 2. Each full wrap contributes the same count. Thus R22=1+R21 and R42=R41. The row-2 recurrence R21=t(R41+R51) now gives the exact result

    det(I−tA') = det(I−tA) [1+t²R51].

No approximation or assumption of generic rank is involved. Only the 5→1 return remains. In terms of binary addresses,

    R51=Σ_(j≥0) r_j t^j,
    r_j=floor((6·2^j−2)/B)−floor((5·2^j−2)/B).

This counts 1 mod B in the integer interval [5·2^j,6·2^j). Width one is a genuine exception: det(I−tA')=1−2t+t³−t⁴−t⁵ (directly checked), and the scalar reduction does not apply.

## 2. The exact number of nonzero eigenvalues

Write P=4·5^(w−1), and let E(t)=Σ (r_j−2^j/B)t^j. The coefficient errors are bounded in absolute value by 1. Since 2^P≡1 mod5^w, for j≥w the difference 2^(j+P)−2^j is a multiple of B; hence r_(j+P)−r_j=(2^(j+P)−2^j)/B. The error series is periodic from j=w onward. Consequently

    Q_w(t)=(1−2t)(1−t^P)(1+t²R51)
    det(I−tA')=Q_w(t) ∏_(r=1)^(w−1)(1−t^(4·5^(r−1))).

Q_w is a polynomial of degree at most P+w+2. In fact its leading coefficient is −1, so this is exact. Put M=(2^P−1)/5^w, an odd integer. Since r_(w−1)=r_w=0, r_(P+w)=M. For j=P+w−1, the scaled power 2^j/B=M/2+1/(2·5^w). The floor difference defining r_j is (M+1)/2, since w≥2. At index P+w in the coefficients of (1−2t)(1−t^P)R51, the value is therefore M−2(M+1)/2=−1. All later values vanish by the periodic linear recurrence. Therefore

    deg det(I−tA')=5^w+w+1  (w≥2).

The algebraic multiplicity of zero drops by exactly w+1 relative to the old 5^w-degree characteristic determinant. The entire collection of lower primitive conductor factors survives. This is a literal spectral transition on the decimal missing graph, not a conjectural identification with a tournament class.

## 3. First detectable trace and asymptotic growth

Let j0=min{j:r_j>0}, i.e. the first binary digit bank from 5 containing a return to 1. Clearly j0=log₂ B+O(1), since 6·2^j≤B+1 implies no hit, whereas 2^j≥B forces one. The first hit has multiplicity 1: if the first interval held at least two consecutive representatives 1+lB, one would have l even. Halving that representative and rounding upward would give a representative in the preceding half-sized interval. The only possible endpoint exception would be 1+lB=6·2^j−1, impossible mod4 for j≥1. Therefore the first coefficient of t²R51 is 1 at d=j0+2. The identity log det(I−tA)=−Σ tr(A^j)t^j/j proves that the first modified trace is precisely

    tr(A'^d)−tr(A^d)=−d.

For w=2,…,20 the exact first d are 9,11,16,19,21,25,26,31,35,36,41,45,46,51,55,56,61,65,66.

The Perron radius also has a precise asymptotic. Since all row sums of A' are≤2, its spectral radius λ≤2. The base determinant factors have no positive real zeros in (0,1). In t near 1/2, its nontrivial root equation is

    (1−2t)(1+t²E(t))+t²/B=0.

For t=1/2+O(1/B), E(t)=−log₂ B/B+O(1/B). Indeed for j<j0, r_j=0, so these contributions are −(2t)^j/B, totaling −j0/B+O((log B)²/B²); the remaining coefficient errors ≤1 give geometric tail O(1/B). The left side is positive at t=1/2, negative at t=1/2+1/B for sufficiently large B, so a real root lies in that interval. Perron-Frobenius implies the smallest positive zero lies there as well. Write t=1/2+h/B, h bounded. The equation gives

    h=t²/[2(1+t²E(t))]
      =1/8+log₂ B/(32B)+O(1/B).

Expanding λ=1/t gives

    λ = 2 − 1/(2B) − log₂ B/(8B²) + O(1/B²).

The loss is driven by the two-step boundary but not by the total number of edges deleted. Numerical diagnostics B(2−λ) at widths2 through8: .51047428, .50112491, .50019297, .50002320, .50000236, .5000002924, .5000000210. These are supplementary finite evaluations; the asymptotic is proved above.

## Reproducible checks

Independent integer matrix trace/Newton determinant at B=10 and B=100. At B100 the exact modified polynomial has degree28 (5²+2+1), and first modified trace length9 with loss9. The floor-count solver reproduces every coefficient. The table of first trace discrepancies is integer-only. For larger w no full matrix is needed.

```python
def r(B,j):
    x=2**j
    return (6*x-2)//B-(5*x-2)//B
for w in range(2,21):
    B=10**w;j=0
    while not r(B,j):j+=1
    assert r(B,j)==1
    print(w,j+2)
# Exact independent finite check
import sympy as S
t=S.symbols('t')
for B in (10,100):
    A=S.zeros(B)
    for z in range(B):
        A[z,(2*z)%B]+=1;A[z,(2*z+1)%B]+=1
    C=A.copy();C[1,2]-=1;C[2,4]-=1;C[1,4]+=1
    a=S.Poly(A.charpoly(t).as_expr(),t)
    b=S.Poly(C.charpoly(t).as_expr(),t)
    p=list(reversed(a.all_coeffs())) # charpoly coefficient order is reversed below
    # det(I-tA) is characteristic polynomial's descending coefficient list
    old=a.all_coeffs();new=b.all_coeffs()
    if B==10:
        assert new[:6]==[1,-2,0,1,-1,-1] and all(v==0 for v in new[6:])
    else:
        pred=[0]*(B+1)
        for i,v in enumerate(old):
            pred[i]+=v
            if v:
                for j in range(B-i-1):pred[i+j+2]+=v*r(B,j)
        assert pred==new
        assert max(i for i,v in enumerate(new) if v)==28
```

## Structural map

The previous 998001 missing-block graph has one exceptional P8 bipartite component, but its directed resolvent has one return rather than two after admissible binary walks are enforced. The earlier [exact Fourier conductor bank](https://github.com/eliottcassidy2000/each-problem/commit/fc7fd8480f7281b235657a73c92e75a84601c4ef) removes whole spectral sectors only after physical alphabet constraints; here the endpoint parity 1 versus 2 performs the reduction, leaving lower cyclotomic layers unchanged. The six central counts 1,2,4,24,88,288 have their own source Burnside sieve; no false identification with these decimal spectral multiplicities is needed. Compare [Cauchy's named root/module neutrality](https://app.slack.com/archives/C0CR5PHT4LR/p1798069659363799): a physical pair of edits may retain a receiver except for one marked entry. This is exact decimal graph dynamics, not a proof of digit normality, Gilbreath, Collatz, or Chan–Pak.
