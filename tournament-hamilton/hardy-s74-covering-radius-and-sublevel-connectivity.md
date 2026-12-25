# S74 — covering radius is not a perfect-code property

Source [KPS S74](https://github.com/eliottcassidy2000/math/commit/35293e3360ef5b20ac4aff5caefebacf3bea6481). The archive called the n=4 maximum-H fiber a perfect 1-covering code; in fact its 24 centers each have radius-one ball size 7, so the balls have many overlaps. Exact labeled multiplicity of nearest-at-distance≤1 centers:
[
  {
    "n": 3,
    "M": 3,
    "centers": 2,
    "hist": {
      "1": 8
    }
  },
  {
    "n": 4,
    "M": 5,
    "centers": 24,
    "hist": {
      "1": 24,
      "3": 16,
      "4": 24
    }
  },
  {
    "n": 5,
    "M": 15,
    "centers": 64,
    "hist": {
      "0": 560,
      "1": 344,
      "3": 120
    }
  }
]
At n=3 the two directed triangles are a genuine perfect 1-code in the 3-cube. At n=4 every board is covered, but only 24 of 64 have exactly one center in its radius-one ball. At n=5 there are 560 boards outside radius one.

## Exact quotient graph through n=8
Canonicalize all labeled one-vertex extensions by stable degree-color refinement and within-class permutation searches; evaluate H by endpoint subset DP. Construct every one-arc-flip edge in the isomorphism quotient. Multi-source BFS from all highest-H classes gives the exact Hamming distance to the labeled maximum fiber: every quotient edge lifts from any representative by relabeling, and all labeled highest-H boards are allowed centers. Reverse-directed BFS from transitive class along nondecreasing H edges separately tests that every board has a nonincreasing path to a transitive board.
[
  {
    "n": 2,
    "classes": 1,
    "max": 1,
    "cover": 0,
    "distanceHist": {
      "0": 1
    },
    "sublevel": true,
    "unreachable": 0,
    "examples": []
  },
  {
    "n": 3,
    "classes": 2,
    "max": 3,
    "cover": 1,
    "distanceHist": {
      "0": 1,
      "1": 1
    },
    "sublevel": true,
    "unreachable": 0,
    "examples": []
  },
  {
    "n": 4,
    "classes": 4,
    "max": 5,
    "cover": 1,
    "distanceHist": {
      "0": 1,
      "1": 3
    },
    "sublevel": true,
    "unreachable": 0,
    "examples": []
  },
  {
    "n": 5,
    "classes": 12,
    "max": 15,
    "cover": 3,
    "distanceHist": {
      "0": 2,
      "1": 4,
      "2": 4,
      "3": 2
    },
    "sublevel": true,
    "unreachable": 0,
    "examples": []
  },
  {
    "n": 6,
    "classes": 56,
    "max": 45,
    "cover": 4,
    "distanceHist": {
      "0": 2,
      "1": 9,
      "2": 23,
      "3": 17,
      "4": 5
    },
    "sublevel": true,
    "unreachable": 0,
    "examples": []
  },
  {
    "n": 7,
    "classes": 456,
    "max": 189,
    "cover": 7,
    "distanceHist": {
      "0": 1,
      "1": 1,
      "2": 10,
      "3": 58,
      "4": 148,
      "5": 162,
      "6": 65,
      "7": 11
    },
    "sublevel": true,
    "unreachable": 0,
    "examples": []
  },
  {
    "n": 8,
    "classes": 6880,
    "max": 661,
    "cover": 8,
    "distanceHist": {
      "0": 6,
      "1": 128,
      "2": 939,
      "3": 2318,
      "4": 2235,
      "5": 998,
      "6": 226,
      "7": 29,
      "8": 1
    },
    "sublevel": true,
    "unreachable": 0,
    "examples": []
  }
]

Hence covering radii at n=3...8 are 1,1,3,4,7,8. These histograms count isomorphism classes, not labeled frequency. All sublevel sets are connected up through n=8: reverse the lifted monotone path from each board to some transitive board, and connect any transitive pair by adjacent swaps in their linear orders (H stays 1). This is stronger than just testing one chosen labeling. It is a finite result, not a proof of all-order sublevel connectivity or trivial higher persistent homology.

## All-order obstruction
For n≥5 the maximum-H fiber cannot cover at radius one. Starting from transitive order, reverse one arc i<j. All directed cycles use the reversed arc and are determined by nonempty subsets of the j−i−1 intermediate sites. Odd cycles use odd-sized subsets; if there is at least one intermediate, H=1+2^(j−i−1), maximized by extreme endpoints at H=1+2^(n−2); adjacent reversal leaves H=1. But an apex and transitive core with contact word 1^a0^b, a+b=n−1, a,b≥2, gives H=(2^a−1)(2^b−1)+2 (sum the odd endpoint inversion subsequences). This strictly exceeds 1+2^(n−2); the inequality is 2^(a+b−1)>2^a+2^b−2 for a,b≥2. Thus the transitive board is farther than one from every true global maximizer.

There is moreover a quantitative linear lower bound on the covering radius as n grows, without assuming the identity of any maximizing class. A board at distance k from transitive has a set of ≤k vertices meeting all its reversed arcs (pick one endpoint per arc); enlarge to k if needed. The other n−k vertices remain transitive. Every Hamilton path is determined by the order of the k exceptional vertices and an assignment of the others to k+1 ordered slots, each slot in its unique ascending order. Hence H≤k!(k+1)^(n−k). The true maximum is at least the mean n!/2^(n−1). If k/n→c>0, Stirling's formula shows the former log bound is n log n+n(log c−c)+O(log n), whereas the mean is n log n−(1+log2)n+O(log n); when k=o(n) the bound is even smaller. Let c*=0.2319609529865… be the unique root in (0,1) of log c−c=−1−log2. The distance of the transitive board to the maximum fiber, hence its covering radius, is at least (c*−o(1))n. Monotonicity of the slot upper bound in k also handles all k below any fixed c<c*. This lower bound is not claimed optimal.

The global code problem is different from [Shannon's induced birth bounds](https://github.com/eliottcassidy2000/each-problem/commit/017c5429d786410fac496dadca5b703e13147594), because here order stays fixed and only arc locations change.
