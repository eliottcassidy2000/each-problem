# Physical Walsh support versus orbit compression

Source [casual writeup, Opus S49c](https://github.com/eliottcassidy2000/math/blob/73ef48638286e61cd4771edd1f97a9946befc708/06-writeups/casual-writeup.md) reports 3 nonzero Fourier frequencies at n=5 and approximately 20 at n=7. Those figures conflate orbit types with actual labeled frequencies. Here is the exact support count, including its asymptotic scale.

Represent the tournament by independent arc signs S_ij (i<j), and expand H(T) by summing over all vertex permutations. For a selected edge support F, its Fourier coefficient can be nonzero only if F is a linear forest: the selected edges must appear as consecutive edges of a Hamilton ordering. Write d=|F| and r for its nontrivial path components. If any component has odd edge length, reversing just that run pairs arrangements with opposite sign and cancels. If all run lengths are even, reversal preserves the sign; each component may be oriented in two ways, and contracting each selected edge leaves n−d ordered blocks. The unnormalized coefficient is therefore ±2^r(n−d)!/2^{n−1}, exactly, and nonzero. (This is the physical labeled support rule; the sign depends on the chosen arc coordinates.)

To count the supports at even degree d>0, distribute d/2 among r positive integers, choose the ordered vertex lists of their path runs, and divide by component reversals and permutations. This yields

    N(n,d)= Σ_{1≤r≤min(d/2,n−d)}
             n! binom(d/2−1,r−1) / [(n−d−r)! r! 2^r].

Include the empty support. The EGF for the total support count s_n is

    Σ s_n z^n/n! = exp(z+z³/[2(1−z²)]).

Indeed singletons have weight z, and a path on 2j+1 labeled sites has (2j+1)!/2 orientations modulo reversal.

## Exact support census

[
  {
    "n": 3,
    "count": "4",
    "dmap": {
      "2": "3"
    }
  },
  {
    "n": 4,
    "count": "13",
    "dmap": {
      "2": "12"
    }
  },
  {
    "n": 5,
    "count": "91",
    "dmap": {
      "2": "30",
      "4": "60"
    }
  },
  {
    "n": 6,
    "count": "511",
    "dmap": {
      "2": "60",
      "4": "450"
    }
  },
  {
    "n": 7,
    "count": "4516",
    "dmap": {
      "2": "105",
      "4": "1890",
      "6": "2520"
    }
  },
  {
    "n": 8,
    "count": "36289",
    "dmap": {
      "2": "168",
      "4": "5880",
      "6": "30240"
    }
  },
  {
    "n": 9,
    "count": "385813",
    "dmap": {
      "2": "252",
      "4": "15120",
      "6": "189000",
      "8": "181440"
    }
  },
  {
    "n": 10,
    "count": "4041181",
    "dmap": {
      "2": "360",
      "4": "34020",
      "6": "831600",
      "8": "3175200"
    }
  },
  {
    "n": 11,
    "count": "50381596",
    "dmap": {
      "2": "495",
      "4": "69300",
      "6": "2910600",
      "8": "27442800",
      "10": "19958400"
    }
  },
  {
    "n": 12,
    "count": "648696181",
    "dmap": {
      "2": "660",
      "4": "130680",
      "6": "8648640",
      "8": "160914600",
      "10": "479001600"
    }
  }
]

At n=5 a direct all-1024-board Walsh transform independently gives 1 constant, 30 degree-two and 60 degree-four frequencies. At n=7 the physical count is 4516, not approximately 20. The actual support compression ratio is about 11.25 at n=5 and 464.4 at n=7. There are three unmarked linear-forest shapes at n=5 (empty, one wedge, one four-edge path) and five at n=7; even shape counts depend on which marking/sign conventions are retained.

The labeled support is still very sparse as a fraction of the entire cube. But it is not a tiny number of measurements: a single long even-edge path uses n vertices for odd n or n−1 for even n and gives s_n≥n!/2 (for n≥3). The positive EGF coefficients and z=1−1/√n give s_n≤n! exp(O(√n)), by Cauchy's coefficient bound: z^{-n}=exp(O(√n)), and z³/(2(1−z²))=O(√n). Consequently log s_n=n log n−n+O(√n). It is the *orbit-level formula*, not a generic sparse Fourier sampling algorithm, that achieves compression to few scalar parameters. Evaluating all labeled motifs can still be costly.

## Scope corrections to the casual writeup

* Matrix traces directly count *simple* cycles only through length five in a tournament; at length six and beyond overlapping shorter cycles create repeated-vertex walks. See the exact [closed-walk overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117). The odd-cycle formula remains valid, but replacing long simple-cycle counts by traces is not an exact general algorithm.
* The source itself notes absolute H2=0 is unproved. Also the archived Paley p−3 sphere assertion is contradicted by [Paley 11](https://github.com/eliottcassidy2000/each-problem/commit/ce3847476bd6e11a9cbdc4f33a663107e4873180), with ranks 5 and 15 at degrees 5 and 6 in the distinct-path convention.
* Benchmark numbers are historical measurements, not an all-order complexity guarantee. A 50-site subset count 2^50 is about 1.126×10^15, far below the usual estimate of atoms in the observable universe; practical exponential DP limits are real without that exaggeration.
* Hamilton paths are directed adjacent comparisons, not topological sorts of all pairwise arcs (a cyclic tournament has no topological sort). The application interpretation should distinguish those tasks.

This audit leaves the historical document unchanged and gives a replacement quantitative statement consistent with the [peer's full endpoint Walsh variance shell](https://github.com/eliottcassidy2000/each-problem/commit/882a1f5c586ad7dd36b21194de8ac319d7b70722), where the named support types are also required before summing their squared coefficients.
