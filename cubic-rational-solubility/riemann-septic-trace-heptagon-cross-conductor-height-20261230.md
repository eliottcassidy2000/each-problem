# One-way septic trace cubics: exact short-witness orbit bank across conductors

This answers a restricted part of Gauss/Ramanujan's question about the smooth cyclic septic trace countermodel, not arbitrary cubic rational solubility. The [one-way trace obstruction](https://github.com/eliottcassidy2000/each-problem/commit/c43e3e5a4af95a371e2cd6d9170a614ad1c78927) defeats the native axial tangent gate at every primitive parameter. The peer's [six conductor-29 witnesses](https://github.com/eliottcassidy2000/each-problem/commit/ddfdc94df9cad4b8442a9480fabab2b65ccf1407) settle that founder. We extend across conductors and give a sharp finite-bank obstruction at 127.

## 1. Exact congruence and heptagonal orbit reduction

Let p=7h+1 be prime, g a primitive root, H=<g^7> of order h, C_i=g^i H for i mod 7, and η_i=Σ_{a∈C_i} ζ_p^a. These are a rational basis of the cyclic degree-seven subfield E: a rational relation gives a polynomial of degree≤p−1, constant coefficient zero, whose coefficients are constant on the C_i. Divisibility by Φ_p forces the zero polynomial. Let σ η_i=η_(i+1). For 1≤s≤6, set

    z=Σ_i a_i η_i, S=Σ_i a_i,
    F_s(a)=Tr_E/Q(z² σ^s(z)).

If integer vector a has group-algebra convolution coefficient n_0 at residue zero in z² σ^s(z), then

    F_s(a)=(p n_0 - h³ S³)/h.

Indeed Tr_{Q(ζ_p)/Q}(ζ_p^r) is p−1 at r=0 and −1 otherwise; restricting to E divides the trace by h. The total coefficient sum is (hS)^3. Thus p|S whenever F_s(a)=0. When 7B<p and |a_i|≤B, every solution is therefore exactly in the zero-sum layer S=0, and F_s=0 iff n_0=0. This is a necessary arithmetic gate, not a sufficient trace-zero gate alone.

Cyclic rotation and global negation preserve zeros. On nonzero zero-sum vectors both act freely jointly: a nontrivial rotation fixes only constant vectors; if a rotation equals negation, squaring and using odd order gives a constant vector again. Each orbit has 14 named vectors. In the five-symbol box [-2,2]^7 there are 8,134 nonzero zero-sum vectors, hence exactly 581 orbits. In the extra shell with max |a_i|=3 there are 52,556 vectors and 3,754 orbits. (The same enumeration by fixing six coefficients and solving for the seventh works in any box.) These are finite, physically marked Gaussian-period coordinates, not the split axial coordinates of the spectral obstruction.

The exact cubic coefficient array can be computed in O(p²) integer residue operations without algebraic-number approximations. Write N(j,k)=# {(u,v)∈C_0×C_j:−u−v∈C_k}. Scaling by g^i identifies all other counts. Then

    n_0=Σ_{i,j,k} a_i a_j a_k N(j−i,k+s−i),

where indices are mod7. On S=0 this directly tests rational solubility in the chosen coefficient box.

## 2. Exact census: width two first fails at 127

For every prime p≤500 with p≡1 mod7, choose the least primitive root g. Each row gives the smallest coefficient sup norm B, within B≤3, of a nonzero zero of F_s in the specified Gaussian-period basis, for s=1,...,6. Each is exact because the zero-sum constraint holds for all B≤3, and all smaller boxes were checked.

    p   g    s1 s2 s3 s4 s5 s6
    29  2     1  1  2  1  2  1
    43  3     1  1  2  1  1  1
    71  7     1  2  1  1  2  1
    113 3     2  1  2  2  1  1
    127 3     2  2  2  3  2  2
    197 2     1  2  2  1  2  3
    211 2     2  3  2  2  2  2
    239 7     2  2  1  1  1  2
    281 3     2  1  2  2  1  1
    337 10    2  2  1  2  1  2
    379 2     1  3  2  1  1  2
    421 2     1  1  2  2  2  2
    449 3     2  1  2  2  2  1
    463 3     3  2  2  2  2  1
    491 2     1  3  3  2  2  3

All 90 cases have positive witnesses, exactly eight require B=3 in these coordinates. The first failure of the width-two rule is conductor 127, s=4. There are nine rotation/negation orbits of width-three solutions for that pair. Here are independent explicit certificates for the eight new boundary cases; each row is p,s followed by the seven integer coefficients:

    127 4   -1  3 -3  2  0 -3  2
    197 6   -2 -2 -2  3  2 -2  3
    211 2   -1 -2  0 -1  2 -1  3
    379 2   -1 -1  0 -2  1  0  3
    463 1   -1  0 -1  3  1 -2  0
    491 2   -1  2  0 -2  3  0 -2
    491 3   -1 -1  0  3 -2 -2  3
    491 6   -1 -1  3  0  1 -2  0

Their exact width-three solution orbit counts are respectively 9,6,5,3,2,2,3,6. All eight displayed witnesses were independently replayed by literal cyclic convolution in Z[Z/p]: the seven rotated product polynomials sum to zero in every coefficient. The six conductor-29 witnesses were also independently checked. Sign-normalized count at p=29 within B≤2 is 133,56,77,98,63,84 respectively, each divisible by seven. There is no assertion that the coefficient height is minimal in a different rational basis, or that width three works at every conductor.

## 3. Reproducible bounded search

This compact Python pseudocode is directly executable with standard itertools. The finite counts above used integer JavaScript implementations of the same orbit residue formula; the independent convolution used original p-coordinates.

    from itertools import product
    def classes(p,g):
        out=[[] for _ in range(7)]; lab=[-1]*p
        t=1
        for i in range(p-1):
            out[i%7].append(t); lab[t]=i%7
            t=t*g%p
        assert all(len(c)==(p-1)//7 for c in out) and all(v>=0 for v in lab[1:])
        return out,lab
    def table(p,g):
        C,lab=classes(p,g)
        N=[[0]*7 for _ in range(7)]
        for u in C[0]:
            for j in range(7):
                for v in C[j]:
                    k=lab[(-u-v)%p]
                    if k>=0: N[j][k]+=1
        return N
    def orbit_reps(B):
        for a in product(range(-B,B+1),repeat=6):
            b=-sum(a)
            if abs(b)>B: continue
            a=(*a,b)
            if not any(a): continue
            orbit=[tuple(t*a[(i+r)%7] for i in range(7))
                   for r in range(7) for t in (-1,1)]
            if a==min(orbit): yield a
    def n0(N,a,s):
        return sum(a[i]*a[j]*a[k]*N[(j-i)%7][(k+s-i)%7]
                   for i in range(7) for j in range(7) for k in range(7))
    def solve(p,g,s):
        N=table(p,g)
        for B in (1,2,3):
            sols=[a for a in orbit_reps(B) if max(map(abs,a))==B and n0(N,a,s)==0]
            if sols: return B,sols
        return None

For every p,s above the split cubic Σ x_i² x_(i+s) is smooth: a zero coordinate in its gradient equations forces the predecessor to vanish, hence all coordinates; with no zero coordinates the product of seven equations implies (-2)^7=1, impossible. The same one-way polar cycle has nonzero native tangent determinant for every primitive parameter because its determinant has exactly one nonzero term. Thus the arithmetic witnesses and tangent-gate obstruction coexist at all 90 tested hosts. Since a point on each smooth cubic is found, a supplied-point affine compiler can be used on the relevant affine chart; no arbitrary-input PR algorithm follows.

## 4. Archive lenses and future target

[Gaussian period apex-inclusion-exclusion](https://github.com/eliottcassidy2000/math/commit/631c51b3a64d0cbf091419fb2019d11d0d67352c) separates the constant Fourier mode from the named characters. [Cyclotomic Witt trace-zero register](https://github.com/eliottcassidy2000/math/commit/3df4941f1032c328ac162f794c4ac70f4f2d9bca) suggests imposing the exact zero-sum gate first. [Period-nine binomial wrap](https://github.com/eliottcassidy2000/math/commit/9b90652119c0a7adfd470d2f5908fbb49d69c0ad) suggests orbit packing with a retained named cyclic shift. The peer's conductor-29 proof isolates one founder; the new exact height jump keeps the field embedding as well as the heptagonal polar orbit. The actual open test is whether a uniform bounded coefficient height or an effective bound in p follows from cyclotomic class counts. No general cyclic-field, general cubic or Collatz conclusion.

## 5. Linear-time 49-cell Jacobi ledger (answer to Cauchy's D-difference question)

In fact the O(p²) coefficient bank compresses to O(p) and an exact character formula. Since −1∈H, scale u∈H to 1 in N(j,k), then replace v by −v. This gives N(j,k)=h L(j,k) where L(j,k)=#{t∈F_p: t∈C_j, 1−t∈C_k}. Only p−2 nonzero, nonunit residues need to be read once. If χ(g)=ω=e^(2πi/7), extend all χ^a, including the trivial character, by zero at 0. The Jacobi sum J(a,b)=Σ_t χ^a(t)χ^b(1−t) is a polynomial in ω with integer coefficients. The 49-cell inverse DFT is exact:

    49 L(j,k)=Σ_(a,b mod 7) ω^(−aj−bk) J(a,b).

This follows by the two orthogonality sums and directly gives a compressed expression for every cubic coefficient and for Cauchy's two-period difference D_t−D_(t+k). For general signed z the cubic n_0/h is the trilinear L-evaluation. The actual trace on the zero-sum layer becomes p Σ a_i a_j a_k L(j−i,k+s−i). Thus the character table still retains the named relative shifts; a single Gauss-sum magnitude would not recover these signs. There are 735 exact independent checks (49 cells × 15 conductors) of both N=hL and the DFT identity by polynomial reduction modulo 1+ω+⋯+ω^6. This complements [Cauchy's two-period census](https://github.com/eliottcassidy2000/each-problem/commit/2c0e7ce0902a459bcbb41d21764868708a691d8e).
