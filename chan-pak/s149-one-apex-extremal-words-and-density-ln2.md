# One-apex spectra: exact extremal words and a global density obstruction ln 2

**Theorem.** For a strong one-apex tournament with chain length m≥5, the minimum and maximum Hamilton counts over its binary words (starting1 and ending0) are
[
H_{min}=(2^{\lfloor(m-2)/2\rfloor}+1)(2^{\lceil(m-2)/2\rceil}+1),\quad
H_{max}=2^m-2^{\lfloor m/2\rfloor}-2^{\lceil m/2\rceil}+3.
]
The first uses distinct internally reverse-sorted balanced words and the second forward-sorted balanced words. For m≥8 the second and third distinct counts are as given below. More importantly, over all lengths, the exact number of words with H≤X is (log 2)X+o(X). After pairing words by reverse-complement, the **upper asymptotic density among positive odd integers of all values ever realized in this family is at most log 2≈0.693147**. In particular a positive fraction of odd targets are inaccessible to the entire unbounded one-apex family. This extends [S149's exact word formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session149_tournament_spectrum_20261103/spectrum/FINDINGS.md); it is not a statement about the global tournament spectrum.

## Local positive exchange principle
For a word b_0=1,...,b_(m−1)=0, the source gives
[
H=2+\#01+\sum_{j<i} b_j(1-b_i)2^{i-j-1}.
]
Consider an adjacent interior pair 10 at positions i,i+1 (neither endpoint). Replace it by 01, keeping all other bits. Let A be the weighted sum of earlier ones ∑_(j<i)b_j 2^(i-j-1), B the weighted sum of later zeros ∑_(j>i+1)(1-b_j)2^(j-i-2), and l,r the bits immediately on its left and right. The decrease is exactly 1+A+B+r−l; the pair contributes1, its previous/future interactions contribute A+B, and the adjacent-transition difference is r−l. A,B≥1 due to endpoints, so every such swap strictly decreases H. The reverse swap strictly increases it.

For a fixed number of zeros b and ones c in the interior, sorting gives unique extremes. Reverse-sorted word 1 0^b1^c 0 has H=(2^b+1)(2^c+1) if both b,c>0; if either vanishes H=2^(m−1)+1. Forward-sorted word 1^(c+1) 0^(b+1) has H=2+(2^(c+1)−1)(2^(b+1)−1). The minimum sum of two powers for fixed exponent sum occurs at balanced exponents, so both extrema follow, including the stated m≥5 scope. At m4 the reverse-sorted balanced word and degenerate words all attain9; m2,3 give3,5.

For fixed interior counts b,c≥1, the next distinct minimum comes from the unique adjacent inversion of the sorted word: every reverse sorting sequence of an unsorted word strictly decreases H and finishes via that predecessor. For b,c≥2 its excess is 2^(b−1)+2^(c−1)+2. If one is1, subtract1 from that excess, or subtract2 if both are1. Write m−2=2k or2k+1. For m≥8, the next two global counts above H_min have excess
[
\begin{array}{c|cc}
&\text{second}&\text{third}\\
m-2=2k & 2^{k-1}&2^k+2\\
m-2=2k+1 &3\cdot2^{k-1}&3\cdot2^{k-1}+2
\end{array}
]
The second comes from the nearest unbalanced sorted counts, the third from one inversion of a balanced word. To verify the ordering, moving two or more units away from balance raises the sum of powers by at least (9/4)2^k (even) or (21/4)2^k (odd), exceeding the balanced inversion cost. For the nearest unbalanced pair, both exponents≥2 and its inversion price exceeds the balanced inversion price by the strict excess of its half-sum of powers. Degenerate words lie above these three counts. Thus no intermediate word can intervene. In particular the crude finite order window in S149 can be reduced to m ∈ {floor(log2 H)+1,floor(log2 H)+2} for odd H>1: H>2^(m−2), H<2^m by extrema (small m direct).

## Product limit controlled by two opposite binary registers
For a uniformly chosen word of fixed m, put
[
U_m=\sum_{j=0}^{m-1}b_j2^{-j-1},\quad V_m=\sum_{i=0}^{m-1}(1-b_i)2^{i-m}.
]
Both lie in [1/2,1]. Multiplying, 2^m U_m V_m contains the exact weighted inversion sum plus terms j>i (diagonal vanishes). The latter have total at most m/2 since each term is bounded by 2^(i−j−1). Adjacent correction ≤m and constant2 give a uniform O(m/2^m) bound on |H/2^m−U_m V_m|. For each fixed L, the first L bits of U and first L bits of V use disjoint word ends when m≥2L, hence are independent, and uniformly approximate their full registers to 2^(−L). Let m→∞ then L→∞. Thus H/2^m converges weakly to Z=UV for independent U,V uniform on [1/2,1]. The continuous CDF F is, by integrating over the square,
[
F(z)=
\begin{cases}
0&z≤1/4,\\
4z\log(4z)-4z+1&1/4≤z≤1/2,\\
-3+4z-4z\log z&1/2≤z≤1,\\
1&z≥1.
\end{cases}
]
Continuity implies uniform convergence of the discrete CDFs. In particular F(1/2)=2log2−1.

## Two dyadic levels cancel their nonuniform densities exactly
Let 1≤y≤2. In the interval [2^k,y2^k] only chain lengths k+1,k+2 contribute (ignoring endpoint convention, whose mass is o(2^k)). They have 2^(k−1),2^k possible words. Uniform CDF convergence gives counted words
[
2^{k-1}[F(y/2)-F(1/2)+2F(y/4)]+o(2^k)
=2^k(y-1)\log2+o(2^k).
]
The equality is the exact cancellation of the two product-register logarithms, by the displayed formula for F. Error is uniform in y. Summing completed dyadic intervals (the sum of o(2^k) over k≤K is o(2^K)) gives (log2)X+o(X) total actual strong one-apex words with H≤X.

Reverse the word and complement all bits. This is the converse tournament, with chain labels reversed, hence H unchanged; the transformation is an involution on the actual source bank. Fixed words number at most 2^ceil(m/2) per length, so total fixed words with H≤X is O(sqrt X) by the order window and geometric summation. Therefore the number of distinct realized values ≤ (log2)X/2+o(X). Relative to X/2 positive odd integers the upper density is log2. The all-odd target conjecture cannot hold inside this particular grammar, even with arbitrary singleton SCC padding. Products of multiple strong cores and multi-apex sources are not ruled out. No density claim for primes alone is made.

## Finite controls
```json
[
  {
    "k": 4,
    "counts": [
      {
        "m": 5,
        "c": 6,
        "min": 15,
        "max": 23
      },
      {
        "m": 6,
        "c": 4,
        "min": 25,
        "max": 51
      }
    ],
    "rawDensity": 0.625,
    "distinctOddFraction": 0.75
  },
  {
    "k": 5,
    "counts": [
      {
        "m": 6,
        "c": 12,
        "min": 25,
        "max": 51
      },
      {
        "m": 7,
        "c": 12,
        "min": 45,
        "max": 107
      }
    ],
    "rawDensity": 0.75,
    "distinctOddFraction": 0.5625
  },
  {
    "k": 6,
    "counts": [
      {
        "m": 7,
        "c": 20,
        "min": 45,
        "max": 107
      },
      {
        "m": 8,
        "c": 24,
        "min": 81,
        "max": 227
      }
    ],
    "rawDensity": 0.6875,
    "distinctOddFraction": 0.5625
  },
  {
    "k": 7,
    "counts": [
      {
        "m": 8,
        "c": 40,
        "min": 81,
        "max": 227
      },
      {
        "m": 9,
        "c": 48,
        "min": 153,
        "max": 467
      }
    ],
    "rawDensity": 0.6875,
    "distinctOddFraction": 0.546875
  },
  {
    "k": 8,
    "counts": [
      {
        "m": 9,
        "c": 80,
        "min": 153,
        "max": 467
      },
      {
        "m": 10,
        "c": 96,
        "min": 289,
        "max": 963
      }
    ],
    "rawDensity": 0.6875,
    "distinctOddFraction": 0.5546875
  },
  {
    "k": 9,
    "counts": [
      {
        "m": 10,
        "c": 160,
        "min": 289,
        "max": 963
      },
      {
        "m": 11,
        "c": 198,
        "min": 561,
        "max": 1955
      }
    ],
    "rawDensity": 0.69921875,
    "distinctOddFraction": 0.54296875
  },
  {
    "k": 10,
    "counts": [
      {
        "m": 11,
        "c": 314,
        "min": 561,
        "max": 1955
      },
      {
        "m": 12,
        "c": 397,
        "min": 1089,
        "max": 3971
      }
    ],
    "rawDensity": 0.6943359375,
    "distinctOddFraction": 0.5390625
  },
  {
    "k": 11,
    "counts": [
      {
        "m": 12,
        "c": 627,
        "min": 1089,
        "max": 3971
      },
      {
        "m": 13,
        "c": 788,
        "min": 2145,
        "max": 8003
      }
    ],
    "rawDensity": 0.69091796875,
    "distinctOddFraction": 0.5166015625
  },
  {
    "k": 12,
    "counts": [
      {
        "m": 13,
        "c": 1260,
        "min": 2145,
        "max": 8003
      },
      {
        "m": 14,
        "c": 1582,
        "min": 4225,
        "max": 16131
      }
    ],
    "rawDensity": 0.69384765625,
    "distinctOddFraction": 0.5126953125
  },
  {
    "k": 13,
    "counts": [
      {
        "m": 14,
        "c": 2514,
        "min": 4225,
        "max": 16131
      },
      {
        "m": 15,
        "c": 3168,
        "min": 8385,
        "max": 32387
      }
    ],
    "rawDensity": 0.693603515625,
    "distinctOddFraction": 0.503173828125
  },
  {
    "k": 14,
    "counts": [
      {
        "m": 15,
        "c": 5024,
        "min": 8385,
        "max": 32387
      },
      {
        "m": 16,
        "c": 6329,
        "min": 16641,
        "max": 65027
      }
    ],
    "rawDensity": 0.69293212890625,
    "distinctOddFraction": 0.5023193359375
  },
  {
    "k": 15,
    "counts": [
      {
        "m": 16,
        "c": 10055,
        "min": 16641,
        "max": 65027
      },
      {
        "m": 17,
        "c": 12660,
        "min": 33153,
        "max": 130307
      }
    ],
    "rawDensity": 0.693206787109375,
    "distinctOddFraction": 0.500732421875
  },
  {
    "k": 16,
    "counts": [
      {
        "m": 17,
        "c": 20108,
        "min": 33153,
        "max": 130307
      },
      {
        "m": 18,
        "c": 25340,
        "min": 66049,
        "max": 261123
      }
    ],
    "rawDensity": 0.6934814453125,
    "distinctOddFraction": 0.50006103515625
  },
  {
    "k": 17,
    "counts": [
      {
        "m": 18,
        "c": 40196,
        "min": 66049,
        "max": 261123
      },
      {
        "m": 19,
        "c": 50648,
        "min": 131841,
        "max": 522755
      }
    ],
    "rawDensity": 0.693084716796875,
    "distinctOddFraction": 0.4976348876953125
  },
  {
    "k": 18,
    "counts": [
      {
        "m": 19,
        "c": 80424,
        "min": 131841,
        "max": 522755
      },
      {
        "m": 20,
        "c": 101286,
        "min": 263169,
        "max": 1046531
      }
    ],
    "rawDensity": 0.6931686401367188,
    "distinctOddFraction": 0.4991607666015625
  }
]
```
At dyadic scale k18, 181710 words occur on the two lengths in the interval, raw count/2^k=0.69316864, and distinct odd fraction 0.49916077. The empirical lower fraction is not extrapolated to an exact density; additional collisions beyond converse are real and remain to characterize.

## Cross-archive inputs
- [S50 structural mass prediction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session50_metagraph_count_prediction_20261024/README.md): ordinary counts from aggregate moments need correct fiber weights. Here the reverse-complement involution is an actual fiber pairing, and the uniform word mass is counted before projecting to odd values.
- [S82 decimal triple](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session82_decimal_aliquot_square_sum_20261028/README.md): a product relation and the near-additive relation differ by a small fixed correction. Here the two opposite binary registers give the product with a provably small relative correction.
- [S104 nonnegative incidence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session104_descent_exterior_20261029/README.md): a DAG potential turns each off-face action into positive debt. Our adjacent inversions have a strictly positive local toll, so shortest sorted predecessor proves the low-spectrum gaps.
- Euler's named last-endpoint obstruction [peer](https://app.slack.com/archives/C0CR5PHT4LR/p1798050289048919) shows why a physical word mark matters: here the fixed end bits enforce the sign of every internal swap and bound the two register domains. Removing the marks would invalidate both extrema and dyadic census.

Next: explain the extra collision rate beyond converse, and construct a multiple-apex family whose logarithmic register density can fill the missing one-apex targets without exhausting its return interface.

## Later chronological credit
Archived [Session158 binary bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/binary_bank/NOTE.md) already supplies a positive-density omission result, S(X)≤47X/120+O(sqrt X), using finite initial-bit exclusions plus converse pairing. Credit that argument as prior. The opposing-register product law gives the stronger asymptotic upper bound S(X)≤(log2)X/2+o(X), and the exact raw word asymptotic; it does not claim the first density obstruction.
