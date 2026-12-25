# Signed Hamilton Walsh shells: exact component bias and sharp shape bounds

Archive transfer 542/5413, pinned index 278: [Kind-Pasteur S105h](https://github.com/eliottcassidy2000/math/commit/4539b91afceeb510ec5cbebbabf28f27f8cf8332). The direct n=6 census is correct (360 coefficients of magnitude 1/8 and 90 of magnitude 1/4); the speculative equal-magnitude/spanning formula in the other script is not. The even-block contraction gives the precise magnitudes and a new signed refinement of [the conditional energy law](https://github.com/eliottcassidy2000/each-problem/commit/fca6752ab8eb55977229fe63ca63013d9c4a4a49). All signs below use a fixed ordered vertex set and reference arcs from the smaller to the larger label; they are not invariant under arbitrary coordinate sign changes.

## Exact joint law

Let P=H/EH for the uniform independent-edge tournament. At Walsh degree 2k>0 a nonzero coefficient is a disjoint union of c unoriented even-edge paths of lengths 2r_i, r_i>=1, sum r_i=k. Its absolute value is 2^c/(n)_(2k). Indeed each compatible permutation contracts the paths to c reversible blocks; reversal of an odd-length block cancels, whereas even blocks contribute the same sign. No other edge set can be contained in a Hamilton path. The number with c components is
```
N(n,k,c)=(n)_(2k+c) binom(k-1,c-1)/(2^c c!).
```
There are (n)_(2k+c) ordered distinct labels on an ordered positive composition, divided by the independent reversals and the component order. Write a_r=E_{2r+1}/(2r+1)!, where E_j counts alternating permutations of j labels (equivalently a_r is the coefficient of z^(2r+1) in tan z).

Conditional on the *ordered component half-lengths*, choose uniform labels, independently orient each unoriented path for bookkeeping, and then forget those orientations. The sign contribution of each path is (-1)^(number of descents along that path); reversal does not change it. Relative label orders on disjoint components are independent uniformly random permutations. Thus the individual signs are independent, with mean (-1)^r_i a_(r_i). The total sign has mean
```
(-1)^k product_i a_(r_i).
```
This holds for both uniform nonzero support and squared-coefficient sampling (conditional on c, all weights are the same). In particular the signed *count* difference N_+ - N_- for c is
```
(n)_(2k+c)/(2^c c!) [z^k](tanh(sqrt(z))/sqrt(z)-1)^c .
```
The corresponding signed normalized energy difference is this expression multiplied by 4^c/(n)_(2k)^2. No asymptotic independence of the components is assumed.

## Proof of the tangent and sharp sign bounds

On L²[0,1], let (Kf)(x)=integral_x^1 f(y)dy - integral_0^x f(y)dy. The expected sign of a 2r-edge randomly ordered path is <1,K^(2r)1>. Formally f=1+zKf, whence f'=-2zf and f(0)+f(1)=2. Integration gives <1,f>=tanh(z)/z, proving the signed generating series without a separate alternating-permutation theorem.

The orthonormal anti-periodic Fourier basis exp(i*pi*(2j+1)x), j in Z, diagonalizes K with eigenvalues 2i/[pi(2j+1)]. The squared Fourier coefficients of the constant vector are 4/[pi²(2j+1)²], summing to one. Consequently
```
a_r=(8/pi²)(4/pi²)^r sum_{j>=0}(2j+1)^(-2r-2).
```
Put lambda=4/pi². For r>=1, (8/pi²)lambda^r < a_r < lambda^r, and a_r/lambda^r tends to 8/pi². In particular a_1=1/3, a_2=2/15, a_3=17/315. This is a positive moment sequence, so Cauchy-Schwarz gives strict log-convexity a_r²<a_(r-1)a_(r+1) (with a_0=1). Hence, among c-component shapes with fixed k, the product is **minimized** by balanced r_i (all differ by at most one), and **maximized** by (k-c+1,1,...,1), uniquely up to permutation. Indeed moving one from a shorter component to a longer one strictly increases the product. Set k=qc+s, 0<=s<c. The exact interval for the conditional sign bias magnitude is
```
a_q^(c-s) a_(q+1)^s <= |E sign | shape| <= a_(k-c+1) / 3^(c-1).
```
Allowing arbitrary c, the minimum is 3^-k and the maximum a_k. The latter is asymptotic to (8/pi²)lambda^k. Therefore the joint law of (unlabelled length composition, total sign) is within a_k/2 of the product of its actual shape law and a fair sign under **any** distribution on these shapes followed by uniform labeling. This rate is sharp by conditioning on one component. The absolute sign bias is always at least 3^-k because every shape has the same sign of its mean, (-1)^k. The whole vector of component signs is not necessarily jointly close to independent fair signs: repeated 2-edge components have bias -1/3 each. Thus even a virtually perfect total parity read can hide a strongly polarized component ledger.

## Exact archive replay and sign census

Enumerated every permutation for n=3..7 and every nonempty adjacent edge subset, accumulated the product of reference signs by named edge mask. This uses 14,140 distinct masks across the five orders, including the zero coefficients, and checks the contraction magnitude and signed counts independently of a tournament census. Nonzero coefficient counts and integer pre-normalization magnitudes (divide by 2^(n-1) for H): 

```json
[
  {
    "n": 3,
    "seen": 6,
    "hist": {
      "2:1": {
        "positive": 1,
        "negative": 2,
        "abs": 2
      }
    }
  },
  {
    "n": 4,
    "seen": 33,
    "hist": {
      "2:1": {
        "positive": 4,
        "negative": 8,
        "abs": 4
      }
    }
  },
  {
    "n": 5,
    "seen": 205,
    "hist": {
      "2:1": {
        "positive": 10,
        "negative": 20,
        "abs": 12
      },
      "4:1": {
        "positive": 34,
        "negative": 26,
        "abs": 2
      }
    }
  },
  {
    "n": 6,
    "seen": 1485,
    "hist": {
      "2:1": {
        "positive": 20,
        "negative": 40,
        "abs": 48
      },
      "4:1": {
        "positive": 204,
        "negative": 156,
        "abs": 4
      },
      "4:2": {
        "positive": 50,
        "negative": 40,
        "abs": 8
      }
    }
  },
  {
    "n": 7,
    "seen": 12411,
    "hist": {
      "2:1": {
        "positive": 35,
        "negative": 70,
        "abs": 240
      },
      "4:1": {
        "positive": 714,
        "negative": 546,
        "abs": 12
      },
      "4:2": {
        "positive": 350,
        "negative": 280,
        "abs": 24
      },
      "6:1": {
        "positive": 1192,
        "negative": 1328,
        "abs": 2
      }
    }
  }
]
```
At n=6, degree 4, the two classes have positive/negative counts 204/156 and 50/40. Their energies both equal 45/8 but their signed energies are different (48/64=3/4 versus 10/16=5/8), giving total 11/8. At n=7 degree 6 the single path class has 1192 positive and 1328 negative, consistent with bias -17/315. This corrects the archive's tentative uniform-magnitude extrapolation, without claiming a new deterministic Hamilton-tail bound.

Reproducible algorithm: for each permutation p and nonempty subset S of adjacent positions, let mask contain the corresponding unordered edges and add (-1)^(number of descending adjacent positions in S) to its accumulator. For nonzero accumulators compute c=number of incident vertices minus edge count. Tabulate by (edge count,c) and sign. The sum of such contributions divided by 2^(n-1) is exactly the unnormalized Fourier coefficient by expanding each product of arc indicators.

## Connections and next question

* [Sharp general permutation-edge sign moments](https://github.com/eliottcassidy2000/math/blob/e7f5c3a2c3688bffbbe0c86c21a2258122ffadc0/05-knowledge/results/session42_shared_lattices_square_colors_20261023/sign-moments/THEOREM.md): the 1/3 bound for a general graph is sharp on P3 and C4; restricting to even linear forests now gives the exact shape-dependent product, a decay in total edge count rather than just component count.
* [Three-strand Pascal and simplex decomposition](https://github.com/eliottcassidy2000/math/blob/e7f5c3a2c3688bffbbe0c86c21a2258122ffadc0/04-computation/category_3strand_pascal.py): the permutation simplex decomposition gives the actual descent-sign average on one block; the composition variable is independent of relative labels, not of the named physical arc mask.
* [Early Walsh/Petersen pair telescoping](https://github.com/eliottcassidy2000/math/blob/e7f5c3a2c3688bffbbe0c86c21a2258122ffadc0/04-computation/walsh_fourier_telescoping.py): its two-edge fan versus pass-through split is exactly the first tangent coefficient -1/3 in this fixed transitive reference.
* [Heraclitus's intermediate shell moving Poisson center](https://github.com/eliottcassidy2000/each-problem/commit/c56b2d205747566954e871546361f36f4f22e25b) changes the conditional distribution of component count around x~k^(5/6). Our uniform sign bound carries that approximation jointly with a fair *total* sign, at additional error at most a_k/2. Individual component signs retain shape information; a possible next read is their count of negatives conditional on the same deficit regime.

This is a signed spectral-measure theorem in a fixed reference chart, not an assertion that a fixed tournament has random relative orders or that the deterministic high-degree tail of the cospectral family is controlled.
