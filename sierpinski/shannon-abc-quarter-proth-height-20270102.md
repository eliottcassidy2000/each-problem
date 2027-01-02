# Conditional limiting Proth height, with an explicit ABC-quality witness

2027-01-02 — Sierpiński lane. This is conditional on the ordinary rational abc conjecture (or the weaker restricted abc statement on the explicit triples below). It does not produce prime terms. It is distinct from the unconditional Catalan 28/107 method.

Let k>=3 be fixed odd and noncube, n large, N=k2^n+1 composite, h=v2(p-1) for any prime divisor p. Write d=n-3h and L=ceil(log2(2k)). For any epsilon>0, suppose the standard rational abc bound C<=K_epsilon rad(ABC)^(1+epsilon) for pairwise coprime positive A+B=C. Then

    h <= ((1+3epsilon)/(4+10epsilon)) n + O_{k,epsilon}(1).

In particular the limsup of h/n on composite terms is at most 1/4.

## Proof
The previous unconditional 3/11 height bound ensures h<n/3 and d>0 for n large. If h<=d+L the result already holds. Otherwise choose the smaller coefficient x in N=(1+2^h x)(1+2^h y), both coefficients positive odd. As before x+y=2^h z, xz=k2^d+m and x^2=z+2^h m. The exact product gives xz<2k2^d, whence z<2^h, m>0 (equality m=0 would force k cube, d=0). Also x<=2k2^d.

There is an important fixed-gcd mark: gcd(x,z) divides k. Indeed any common divisor divides x^2-z=2^h m, hence m, and then k2^d=xz-m; since x,z odd it divides k. Therefore g=gcd(x^2,z) divides k^2, by prime valuations. Dividing z+2^h m=x^2 by g gives a positive pairwise coprime ABC triple with C=x^2/g and radical <=2 x z m. Since m<x^2/2^h and xz<2k2^d,

    rad(ABC) < 4k * 2^(d-h) * x^2.

Apply abc and rearrange:

    2^(h-d) <= 4k (K_epsilon g)^(1/(1+epsilon)) x^(2epsilon/(1+epsilon))
               <= 4k (K_epsilon k^2)^(1/(1+epsilon))
                      (2k)^(2epsilon/(1+epsilon)) 2^(2epsilon*d/(1+epsilon)).

Consequently (1+epsilon)h <= (1+3epsilon)d + O_{k,epsilon}(1). Substitute d=n-3h to obtain the stated coefficient. No uniformity in epsilon is claimed.

## Equivalent explicit obstruction to higher height
For any fixed lambda>1/4 (and below the already proved 3/11 ceiling), a sequence of actual composite factors with h>=lambda*n and unbounded n produces coprime ABC triples of unbounded C with

    liminf quality = liminf log C / log rad(ABC)
          >= 2(1-3lambda)/(3-10lambda) > 1.

Indeed log2 C=2 log2 x-O_k(1), log2 rad <=2log2 x-(h-d)+O_k(1), and x<=2k2^d. The ratio decreases in log2 x once h-d is positive. If the upper bound on log radical becomes nonpositive, the alleged sequence is already impossible; throughout the relevant interval lambda<3/11 denominator positive. Also x^2>2^h, so C grows. At the new unconditional Catalan fence lambda=28/107 the quality threshold is 46/41. At lambda=5/19 it is 8/7. For the old 4/15 it is 6/5.

This isolates the missing arithmetic assertion: no *unbounded* high-quality triples in a fixed k's marked family. It is much weaker than all abc, but stronger than merely excluding finite covering systems. Even a proof of this restricted assertion would still not imply the needed Fermat return or ordinary prime witness by itself.

## Provenance
- 3/11 and positive carry discussion, https://app.slack.com/archives/C0CR5PHT4LR/p1798869275899859
- 28/107 uniform Catalan result, https://app.slack.com/archives/C0CR5PHT4LR/p1798869522640659
- Earlier height note: https://github.com/eliottcassidy2000/each-problem/commit/c0c4250e0800566e763b4ce8379e34a4f6dcd73d
- Archive https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151 finite value gaps
- Archive https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f named prime determinant order
- Archive https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a marked Bezout.
