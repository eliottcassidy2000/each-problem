# S14b root-gap audit: cubic far-edge scaling and three residue clocks of the Tribonacci gas

Historical source [March 5 S14b](https://github.com/eliottcassidy2000/math/commit/013ae53ffe2d9db518b2737aaffaa372c2ec53b1), T065 multivariate real-root barrier, T069 root separation. A positive first-root gap does not imply all roots real; prior [THM-020 refutation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-020-real-roots.md) already rules this out generally. Here the special full-tiling polynomial is real-rooted by [the previous phase-grid theorem](https://github.com/eliottcassidy2000/each-problem/commit/c0747ceba8f9af44f7c1a66352753fde6d71b21c). The [low edge](https://github.com/eliottcassidy2000/each-problem/commit/48ee6aba644b1a80ee2f750ed242577e20447590) lies at -pi²/(2n²). We now prove the opposite end scales as n³ with three different constants, thus give genuine separation laws and mod3 phase data.

## Boundary scaling
Let d=floor(n/3), r=n mod3, and lambda=- (s-1)(s+1)². Write R²=s²+s-1, cos theta=(s+1)/(2R), complex characteristic root z=R exp(i theta), A=(z+1)/(3z+1), a=(s-1)/(3s-1). Exact decomposition:
Z_n(lambda)/R^n = 2 Re(A exp(i n theta)) + a(-s/R)^n.
Set x=n/(2s), keeping x in a compact positive interval while n tends to infinity with fixed r. Since
theta=pi/3-1/(2sqrt(3)s)+O(s^-2),
A=1/3+O(s^-1), a=1/3+O(s^-1),
(s/R)^n=exp(-x+O(n^-1)),
we obtain locally uniform convergence
3(-1)^d Z_n(lambda)/R^n -> 2 cos(r*pi/3-x/sqrt(3)) + (-1)^r exp(-x).
This is not the bulk phase limit: the real characteristic root survives in this far-edge scale and supplies the exp(-x) term. Omitting it would change the leading constant.

## Every fixed largest-root rank
For j>=1 let x_(r,j) be the unique root of the limiting function in
((r+3(j-1))*pi/sqrt(3), (r+3j)*pi/sqrt(3)).
At interval ends the cosine is (-1)^(j-1),(-1)^j and the exp perturbation is at most1, ensuring opposite signs. At any interior root,
|sin(r*pi/3-x/sqrt(3))|=sqrt(1-exp(-2x)/4) > sqrt(3)/2.
The derivative of the cosine term has magnitude >1, exceeding the exponential derivative magnitude; its sign is constant inside that half-wave. Thus every crossing is simple and has the same direction, giving uniqueness. For r0,j1, lower endpoint x=0 gives positive value3, so no origin ambiguity. For r1,2 the x=0 vanishing of the limiting expression lies outside the first band and is not a physical root.

The exact phase bands of the preceding theorem imply the jth largest-magnitude root corresponds to the jth interval from theta=pi/3. On fixed x subintervals in the limiting band, uniform convergence and opposite signs around its simple zero yield one nearby zero for large n. Its phase is strictly interior to the corresponding finite band by the uniform expansion of theta, so uniqueness in that finite band identifies it as the desired root. Therefore
|lambda_(n,d-j+1)|/n³ -> 1/(8 x_(r,j)^3)
along n congruent to r mod3. Labels order all roots by increasing magnitude. For fixed j the convergence also has error O_j(1/n) in x by the locally uniform Taylor expansion and nonzero derivative, giving the same error in the scaled magnitude. The largest/nearest ratio is asymptotic to n^5/(4pi² x_(r,1)^3). The three residues are genuinely different; phase intervals themselves are disjoint for the first zero only partially, but the cosine crossing determines distinct values.

Limiting constants (numerical bisection; defining equations above are exact):
```json
[
  {
    "r": 0,
    "j": 1,
    "x": 2.774719198785215,
    "C": 0.005851307145434726
  },
  {
    "r": 0,
    "j": 2,
    "x": 8.161850032535494,
    "C": 0.000229902757818296
  },
  {
    "r": 0,
    "j": 3,
    "x": 13.603496302307367,
    "C": 0.00004965447384182659
  },
  {
    "r": 1,
    "j": 1,
    "x": 4.525116318126118,
    "C": 0.001349027402006024
  },
  {
    "r": 1,
    "j": 2,
    "x": 9.975936778361273,
    "C": 0.00012590673108121684
  },
  {
    "r": 1,
    "j": 3,
    "x": 15.417294421454962,
    "C": 0.000034110298081135753
  },
  {
    "r": 2,
    "j": 1,
    "x": 6.349810788658434,
    "C": 0.00048823359523704577
  },
  {
    "r": 2,
    "j": 2,
    "x": 11.789689301027309,
    "C": 0.00007627863850636332
  },
  {
    "r": 2,
    "j": 3,
    "x": 17.231093988680264,
    "C": 0.00002443269980330057
  }
]
```
Illustrative finite checks for largest magnitude:
```json
[
  {
    "n": 120,
    "x": 2.6514445646626292,
    "C": 0.006988649634308259
  },
  {
    "n": 121,
    "x": 4.2116459424038855,
    "C": 0.0017810321846074592
  },
  {
    "n": 122,
    "x": 5.814073937347008,
    "C": 0.0006903083048663416
  },
  {
    "n": 300,
    "x": 2.722130941914987,
    "C": 0.006307403890105398
  },
  {
    "n": 301,
    "x": 4.387951705270028,
    "C": 0.001521375080245313
  },
  {
    "n": 302,
    "x": 6.108463092338653,
    "C": 0.0005696728055350452
  },
  {
    "n": 900,
    "x": 2.7566369548734455,
    "C": 0.006003538570190926
  },
  {
    "n": 901,
    "x": 4.477292399717653,
    "C": 0.0014064220506275014
  },
  {
    "n": 902,
    "x": 6.264254124969851,
    "C": 0.0005154764475498815
  }
]
```
At fixed r,j the leading root phase is maintained by exponential correction, not treating the dominated bulk root as negligible. Connections: old root-gap question, S13 near-edge pi²/2, S14 full phase law, and Hardy's [primitive p-adic phase clock](https://github.com/eliottcassidy2000/each-problem/commit/d996af039a69431b0182b3fe3871fcc1f94bb05a) as a separate exact residue-index register. No unrestricted Omega real-rootedness claim, no new Chan–Pak or prime-gap proof.
