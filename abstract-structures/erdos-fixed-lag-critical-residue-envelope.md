# Fixed-lag weak coupling: exact residue envelope, first odd three-mode transition at lag five

Source: [Fermat's lag-three model, section 3](https://github.com/eliottcassidy2000/each-problem/commit/de32ee711affaf63e265741e3ce2aa77a36e2b3d), read through the full note. This is an abstract graph-Laplacian result, not a psychological model or a theorem about physical Collatz descent.

## General critical law

Fix integer lag l>=2 and c>=0. On n cyclic names use L_l+(c/n^2)L_1 with L_j=2I-P^j-P^(-j). Let lambda_n be the minimum eigenvalue on the orthogonal complement to constants (zero allowed if disconnected). For n tending to infinity with n=r mod l, define d_j=dist(j*r,l*Z) for j=1,...,l-1. Then

n^2 lambda_n -> min(4 pi^2 l^2, min_{1<=j<l} [4 pi^2 d_j^2+4c sin^2(pi j/l)]).

Proof. The Fourier eigenvalue at k is 4sin^2(pi l k/n)+(4c/n^2)sin^2(pi k/n). The k=1 line gives limit 4 pi^2 l^2. Hence any minimizing k has distance of l k/n to an integer O_l(1/n); choose j in {0,...,l} nearest and write w=l k-j n. The integer w stays bounded. Pass to a subsequence of constant j,w. If j=0 or l, k or n-k is a positive integer, so |w|>=l, giving the first line. Otherwise w≡-jr mod l, hence |w|>=d_j, and k/n->j/l. The limit inferior is at least the displayed minimum. Conversely for each interior j choose k nearest j n/l, giving exactly |w|=d_j, and the k=1 line remains available. Every line is therefore attained in the limit. There are only finitely many lines for fixed l, and the same proof gives convergence uniform for c on bounded compact intervals: k=1 bounds w uniformly, and sin Taylor on finitely many w gives O_l,C(1/n) error. No uniform-in-growing-l assertion.

## Lag three and lag five

Lag three gives Fermat's two lines: the baseline 36 pi^2, and 3c plus 4 pi^2 times the indicator of r!=0.

For lag five on odd cyclic orders, let A=(5-sqrt(5))/2, B=(5+sqrt(5))/2. These are the two weak slopes 4sin^2(pi/5),4sin^2(2pi/5).

* r=0: min(100 pi^2,A c).
* r=1,4: min(100 pi^2,4 pi^2+A c).
* r=2,3: min(100 pi^2,16 pi^2+A c,4 pi^2+B c).

The final case has **three genuinely active linear branches**. At c_1=12 pi^2/sqrt(5) the minimizing alias switches from j=2 (or 3) to j=1 (or 4); at c_2=84 pi^2/A it switches to the long-wavelength k=1 mode. c_1<c_2. Thus lag five is the first odd lag with a three-mode envelope, contrasting the two-mode lag-three law. Even lag four can already have three branches at r=2 (not an assertion that five is first among all lags). This makes a 3-to-5 distinction in the actual spectral carrier, not a numerical coincidence; it does not identify that transition with the Moore-degree theorem.

## Reproducible finite check

```python
from math import pi,sin
for l in range(2,11):
    for r in range(l):
        n=10000*l+r
        for c in (0,1,10,50,100,500,1000):
            # finite exact eigenexpression in floating arithmetic
            band=min(4*n*n*sin(pi*l*k/n)**2+4*c*sin(pi*k/n)**2
                     for k in range(1,n))
            lim=min([4*pi*pi*l*l]+[
                4*pi*pi*min(j*r%l,l-j*r%l)**2+4*c*sin(pi*j/l)**2
                for j in range(1,l)])
            assert abs(band-lim)<1
```

The proof, rather than floating replay, establishes the asymptotic. Connections: [actual residue clock](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [separate arithmetic returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872).
