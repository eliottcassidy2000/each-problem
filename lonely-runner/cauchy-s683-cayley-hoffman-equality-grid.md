# S683 — equality in the Cayley spectral bridge, and its exact AP grid breakdown

Source [S683](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69058-L69064) and [actual spectral script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/distance_graph_unification_s683.py). Retain the finite Cayley Fourier analogy, but distinguish a known coloring from equality of its spectral lower bound.

## Marked subgroup equality
Let G be finite abelian with symmetric nonnegative weighted connection multiset S, no loops, degree d>0 and minimum Fourier eigenvalue λ<0. Let K≤G have index q≥2 with no S in K. The q cosets form an independent partition. Its Hoffman bound 1−d/λ equals q iff BOTH:
- the weight of S in every nonzero coset of K is d/(q−1);
- every character of G has eigenvalue at least −d/(q−1).

Proof: on the q quotient characters, the trivial eigenvalue is d and the sum of all q eigenvalues is zero, by the zero weight of K and orthogonality. Thus one nontrivial is at most −d/(q−1). If the global minimum equals that value, all q−1 quotient eigenvalues equal it, and inverse Fourier gives exactly the equal nonzero coset weights. Conversely those weights determine all quotient eigenvalues, and the remaining-character bound proves equality. This isolates the hidden leakage through characters not descending to the coloring quotient.

## Arithmetic progression: exact grid criterion
Let N=kn, n≥2, k≥1, on Z_N, with weighted connection multiset ±1,...,±(n−1). Multiplicity is retained when k=1 (this just doubles the complete graph). The chromatic number is exactly n: residue mod n colors, and the consecutive n-site block is a clique. The linear lonely time 1/n also survives on every grid.

The Hoffman bound is exactly n only for:
- n=2 and all k;
- all n≥3 with k=1 or 2;
- the three exceptions (n,k)=(3,3),(3,4),(4,3).

At ALL other multiples N of n its spectral bound is strictly below n, even though the same coloring and lonely witness persist.

Proof: the quotient distributes weight 2 per nonzero coset, so equality iff all eigenvalues ≥−2. For j=1,...,N−1, θ=π j/N,
    
    λ_j + 2 = sin((2n−1)θ)/sin θ + 1
             = 2 sin(nθ) cos((n−1)θ)/sin θ.

For k=1, sin(nθ)=0; for k=2, the even j give zero, the odd j give a nonnegative product: nθ=πj/2 and cos(nθ−θ)=sin(nθ)sinθ. For n=2 the cycle adjacency eigenvalues are bounded below by −2.

For n≥3, k≥3, take j=k−1. Then sin(nθ)>0 while cos((n−1)θ)<0 iff

    (n−1)(k−1)/(kn)>1/2, equivalently k(n−2)>2(n−1).

All remaining cases except the three listed obey this strict inequality. The three exceptions have λ_j+2≥0 for every j by the following finite integer sign check (no rounded trigonometric tests):
    
```python
def sin_sign(a,b):
    a%=2*b
    return 0 if a in (0,b) else (1 if a<b else -1)
for n,k in ((3,3),(3,4),(4,3)):
    N=n*k
    # cos(pi*(n-1)*j/N) = sin(pi*(2*(n-1)*j+N)/(2*N))
    assert all(sin_sign(j,k)*sin_sign(2*(n-1)*j+N,2*N)>=0
               for j in range(1,N))
```

This is an exact distinction between a finite rigid clique, a linear grid witness, and the global Fourier minimum. The source's Cayley analogue does not identify every chromatic coloring with a linear lonely-runner clock, nor does it imply measurable unit-distance coloring results. The subgroup criterion applies just as well to weighted Eisenstein quotient models when their connection multiplicities are explicitly known.
