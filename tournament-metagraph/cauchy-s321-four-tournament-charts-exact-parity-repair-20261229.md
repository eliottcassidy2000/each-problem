# S321: the four charts are a two-dimensional parity code; linear repair obstruction

Archive https://github.com/eliottcassidy2000/math/commit/9015f553386dbbf3402952f012ffad0d5087acd4 . Its four graph readings for a fixed Hamilton order P are A=forward graph, B=complement A, C=B xor the path edge set, D=A xor the path edge set. C and D complement one another in K_n, not in K_n minus P. We discuss degree-even graphs, not Royle's automorphism-character parity.

Let j=0,...,n−1 and p_j=outdegree parity of the jth vertex. By S319 https://github.com/eliottcassidy2000/each-problem/commit/ed2da61a9ea8ffe4b2dda44fc29c6b39e965dd32, the degree syndrome of A is w_j=p_j xor (j mod 2). Write e for the vector supported at the two endpoints, c=(n−1 mod 2)·1. The four syndromes (A,B,C,D) are exactly (w,w+c,w+c+e,w+e). For odd n only two are distinct, for even n≥4 all four are distinct. For odd n=2m+1 the required number of odd scores is m or m+2; for even n=2m it must be m. This does not suffice for actual path order feasibility.

## Unique full path repair and exact distribution
Allow arbitrary subsets R of the n−1 marked path edges to be toggled, starting with A. The incidence boundary of the path is an isomorphism F₂^(n−1) to the even-total-parity vertex space. Thus there is always exactly one subset R such that A xor R is degree-even. Its bit at edge j between j and j+1 equals the prefix sum w₀+...+w_j mod 2. This is the actual named repair, not simply an abstract degree syndrome. Under uniform fixed-spine tournament chords, n≥4, the degree syndrome is uniform by connectedness of K_n−P; consequently R is uniform in F₂^(n−1) and its size is Bin(n−1,1/2).

The four charts translate this unique repair word by the code K=span{all-one word, alternating word (1,0,1,0,…)·(n−1 mod 2)}. For odd n, only the all-one generator survives; min additional repair size is min(X,n−1−X), X~Bin(n−1,1/2). For even n it splits into independent folded binomial variables: if X~Bin(n/2,1/2), Y~Bin(n/2−1,1/2), then the minimum additional repair size is min(X,n/2−X)+min(Y,n/2−1−Y). Indeed the two parity sets of path positions may be complemented independently by combinations of the two generators. The exact probability one of the four graphs is degree-even on a fixed mark is 2^(1−(n−1)) odd or 2^(2−(n−1)) even. This is a fixed marked-path law; selecting an actual HP changes the sample space. The full repair produces an Eulerian graph uniquely conditional on that chosen path but forgets data needed to reconstruct T unless the repair subset is retained.

## Strong parity-balanced obstruction with linear deficit at every large rung
Use the strong six-site founder upper-triangle mask 18 (lex pairs, bit1 means forward), with outdegree list (2,1,1,3,4,4). Its odd vertex 2 has no outgoing edge to the even-score shore. Substitute a regular interval tournament of order h=4k+1 for vertex 2 and for one even vertex, say 0; leave the other four singleton. The output is strong of order n=8k+6. As all block sizes are odd and the large blocks have even internal score, every site inherits its founder's parity. Each shore has n/2 vertices, so the four parity target words all have that same balance. Every one of the h vertices of the expanded odd block has no outgoing arc to the even shore.

In any Hamilton order, each such marked vertex must be followed by an odd vertex or be last. Thus the actual parity word has at least h units of the statistic N(11)+1_{last=1}, where 1 means an odd score. For every four-chart target word this statistic is at most two: the four patterns alternate except possibly the first and last adjacent pair. Let the actual word differ from the target in d positions. Both words balanced, precisely d/2 changes are 0→1; perform all 1→0 first, which cannot increase the statistic. Each 0→1 adds at most two (including at the terminal position). Hence h≤2+d, so d≥h−2 and because d even, d≥h−1=4k. Thus *every* Hamilton path, in all four readings, has at least (n−6)/2 odd-degree graph vertices. This shows a linear parity-deficit obstruction even after the global balance test passes, at all n=14,22,30,… . It does not identify the exact minimum.

For odd n, the S319 strong 8k+5 family with balanced scores and an internal odd vertex without cross outgoing still excludes both distinct chart patterns: the second has the wrong total count of odd scores. In particular all regular odd-order tournaments n≥5 fail both patterns by the score count.

## Exact reachability replay through n7
Enumerate class representatives by orbit marking; generate every directed Hamilton order, compute the four weights from w and endpoint changes, and OR a 4-bit mask with bit A=1,B=2,C=4,D=8 whenever its weight is zero. Count mask histogram for all classes and strong subclass:
```
[
  {
    "n": 3,
    "total": 2,
    "hist": {
      "3": 1,
      "12": 1
    },
    "strongHist": {
      "12": 1
    },
    "first": null
  },
  {
    "n": 4,
    "total": 4,
    "hist": {
      "0": 2,
      "2": 1,
      "13": 1
    },
    "strongHist": {
      "13": 1
    },
    "first": null
  },
  {
    "n": 5,
    "total": 12,
    "hist": {
      "0": 7,
      "3": 3,
      "12": 2
    },
    "strongHist": {
      "0": 2,
      "3": 2,
      "12": 2
    },
    "first": {
      "b": 40,
      "out": [
        1,
        2,
        2,
        2,
        3
      ],
      "best": 2
    }
  },
  {
    "n": 6,
    "total": 56,
    "hist": {
      "0": 29,
      "2": 1,
      "4": 3,
      "5": 1,
      "8": 1,
      "10": 4,
      "11": 1,
      "12": 2,
      "13": 6,
      "14": 3,
      "15": 5
    },
    "strongHist": {
      "0": 14,
      "4": 3,
      "5": 1,
      "11": 1,
      "12": 2,
      "13": 6,
      "14": 3,
      "15": 5
    },
    "first": {
      "b": 20,
      "out": [
        2,
        1,
        2,
        2,
        4,
        4
      ],
      "best": 2
    }
  },
  {
    "n": 7,
    "total": 456,
    "hist": {
      "0": 208,
      "3": 130,
      "12": 118
    },
    "strongHist": {
      "0": 130,
      "3": 105,
      "12": 118
    },
    "first": {
      "b": 36,
      "out": [
        2,
        1,
        2,
        2,
        4,
        5,
        5
      ],
      "best": 2
    }
  }
]
```
Thus 7 of 12 at n5, 29 of 56 at n6 and 208 of 456 at n7 fail every chart. The empirical counts are not the full repair law; the linear-deficit family is an all-order obstruction.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/1b87fd312d2162ff70023ed0edb4a8dcc7a0a063 (separate intersecting phase tests, not replacing joint event by an easy marginal), https://github.com/eliottcassidy2000/math/commit/abe75417c85f503fb5bbcb0ddc6f5031d86e5c74 (prefix resonance factorization, here exact rather than presumptive independence), https://github.com/eliottcassidy2000/math/commit/b36e67d199eaf02a89021bcf6e4c89b1757b4bf5 (two phase generators, here the four-element code is literally binary, not a complex rotation). The atlas marked binary matrix halves https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md motivates retaining the actual boundary chart. The prior S320 graph-multiset collision and Nemenyi's signed Hamming ball show why a local code does not yield a class-level bijection. No unrestricted Chan–Pak or Gilbreath proof.
