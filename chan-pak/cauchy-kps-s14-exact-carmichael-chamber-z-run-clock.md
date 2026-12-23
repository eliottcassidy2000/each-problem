# KPS S14 extension: exact Carmichael candidate chamber enumeration by the named Z-run sidecar

Rotation 70/5413, kind-pasteur 2026-11-07 S14. [Source THM-4904](https://github.com/eliottcassidy2000/math/blob/a6c471c45a4395bc985dbd603a9b278cef5adb02/01-canon/theorems/THM-4904-root-change-word-fibers-carmichael-chamber-parity-law-sqrt-density.md) gives a necessary singleton chamber: a dagger-fixed prefix w=A c A^dagger, dagger reverses and swaps O/Z, c empty or J, exactly K root changes, no initial/final J and no factors JZ or OJ if K>=1. The height inequality F>=2^(#O/Z)+2 bounds its size. Here we count the whole STRUCTURAL chamber exactly by both letter counts. Not every candidate is a singleton, and the full K=2 no-singleton conjecture remains open.

Write K=2j or 2j+1 and let h be the number of non-J letters in A. Remove the j J letters of A, producing a binary base word B of length h. The only gaps where a nonempty J run may be inserted are the ZO transitions and the gap after the last letter if it is Z. The initial gap is forbidden. These eligible gaps are in bijection with the Z-runs of B (one at the end of each run). Several J letters may occupy one gap; their exact distribution determines A. For odd K the central J additionally forces B to end in Z, since A must end in Z or J (a trailing J run itself needs preceding Z). This includes h=0 boundary: even K=0 allows the empty half word; all other cases with h=0 are excluded.

## 1. Exact coefficient laws

Let t be the number of Z-runs. There are binom(h+1,2t) unrestricted bases with t runs: choose 2t distinct ordered run boundaries from positions 0..h. There are binom(h,2t-1) such bases ending in Z, since the last boundary h is prescribed. Once B is chosen, inserting the j J letters into its t eligible gaps costs binom(j+t-1,j) weak compositions (when t=0 this is [j=0]). Hence the exact candidate counts are

    C(h,2j)   = sum_t binom(h+1,2t) binom(j+t-1,j),
    C(h,2j+1) = sum_t binom(h,2t-1) binom(j+t-1,j).

No weight by tournament automorphism or actual H multiplicity appears: these are marked half words, not ordinary classes. Every word corresponds to precisely one base and one composition by removing the J-runs.

## 2. Rational bivariate clock

Let z mark h and u mark j. Summing weak composition coefficients over j gives (1-u)^(-t), so with s=(1-u)^(-1/2) the h-polynomials are ((1+s)^(h+1)+(1-s)^(h+1))/2 for the even chamber and s((1+s)^h-(1-s)^h)/2 for the odd chamber. Summing h by geometric series and simplifying gives

    E(z,u)=sum C(h,2j) z^h u^j=(1-u+zu)/[1-2z-u(1-z)^2],
    O(z,u)=sum C(h,2j+1) z^h u^j=z/[1-2z-u(1-z)^2].

Thus for fixed j the exact univariate series are

    E_0(z)=1/(1-2z),
    E_j(z)=z(1-z)^(2j-1)/(1-2z)^(j+1) for j>=1,
    O_j(z)=z(1-z)^(2j)/(1-2z)^(j+1).

In particular K=1 has 2^(h-1) candidates for h>=1. K=2 has exactly (h+1)2^(h-2) at every h>=1. The central parity halves the leading coefficient, not the exponent.

## 3. Effective leading constant for the structural singleton boundary

For fixed j and h→infinity, expand each numerator around the dominant pole z=1/2. Its top pole coefficient is 2^(-2j) in E_j and 2^(-2j-1) in O_j. Consequently

    C(h,2j)   ~ 2^h h^j/(4^j j!),
    C(h,2j+1) ~ 2^(h-1) h^j/(4^j j!).

The j=0 statements are exact at positive h. Summing h<=H multiplies the leading asymptotic at h=H by 2 (geometric summation with fixed polynomial degree). Writing H=floor((log2(X-2))/2), the source height bound therefore gives the following explicit structural upper boundary on the number of singleton VALUES up to X:

    sum_{h<=H} C(h,2j)   ~ 2^(H+1) H^j/(4^j j!),
    sum_{h<=H} C(h,2j+1) ~ 2^H H^j/(4^j j!).

The left sides here are upper bounds, not asymptotic equivalents for the number of singleton values. Keeping the dyadic H floor prevents an unjustified continuous constant; compare the new #142 thread's distinction between dyadic oscillatory coefficient and scale-to-scale doubling. For K=2 the exact cumulative bound for H>=1 is H*2^(H-1), obtained by summing (h+1)2^(h-2). It does not prove that any K=2 singleton exists.

## Exact controls and crosswalk

93,951 enumerated half words h=0..7,j=0..4, expanded with both central parities; 80 exact count comparisons to the binomial formulas, including empty and one-letter boundaries.

Three archive roots: S199 physical adjoint involution; S200 root-weighted height; S206 fixed O/Z converse obstruction (https://github.com/eliottcassidy2000/each-problem/commit/b079d86bdb9405558032b8ec58c2a0c5a174ad20 gives the quantitative residue lens). Peer S132's wrapper count Gaussian law connects to the run-count combinatorics here, while Hardy's #151 cone odd-run tariff (https://github.com/eliottcassidy2000/math/commit/ac784a5eea28307402ecf57606cabdb3f9cff24c) also needs a complete run sidecar, not just total parity. The present chamber explicitly inserts J runs only at named Z-run endpoints. This is a different physical carrier from totient preimages and does not settle Carmichael's conjecture or Chan–Pak.

Next: show a second physically legal collision map on the remaining K=2 chambers, or improve height constraints using actual run positions rather than length alone.
