# Paley 7 integral path homology and ramified rotation

Source [Opus S39](https://github.com/eliottcassidy2000/math/commit/7b74ae785c7911bdd8317af02ec1312a586a64a1). In the distinct-vertex path convention the archive found six degree-four classes in nontrivial Fourier sectors. The integral calculation below proves that the same Betti groups hold over every field, and in characteristic seven the six classes form a single indecomposable rotation block, rather than six semisimple lines.

Let the vertices be Z/7 and allowable increments {1,2,4}. In degree k enumerate all directed paths with k+1 distinct vertices. Full matrix D_k has signed deletion faces as rows, including disallowed faces; J_k is its disallowed-row submatrix. Thus Ω_k=ker J_k and Z_k=ker D_k. A boundary landing in the allowed-row span is exactly D_{k+1} ker J_{k+1}. Since im D_{k+1}∩A_k= D_{k+1} ker J_{k+1}, if im D_{k+1} is saturated in the full row lattice then B_k is saturated in A_k as well, and in Z_k. This avoids choosing a nonprimitive Ω basis.

Exact unit elimination on all the raw matrices gave:
[
  {
    "k": 0,
    "all": {
      "r": 0,
      "rem": 0
    },
    "junk": {
      "r": 0,
      "rem": 0
    }
  },
  {
    "k": 1,
    "all": {
      "r": 6,
      "rem": 0
    },
    "junk": {
      "r": 0,
      "rem": 0
    }
  },
  {
    "k": 2,
    "all": {
      "r": 36,
      "rem": 0
    },
    "junk": {
      "r": 21,
      "rem": 0
    }
  },
  {
    "k": 3,
    "all": {
      "r": 111,
      "rem": 0
    },
    "junk": {
      "r": 84,
      "rem": 0
    }
  },
  {
    "k": 4,
    "all": {
      "r": 246,
      "rem": 0
    },
    "junk": {
      "r": 210,
      "rem": 0
    }
  },
  {
    "k": 5,
    "all": {
      "r": 294,
      "rem": 0
    },
    "junk": {
      "r": 273,
      "rem": 0
    }
  },
  {
    "k": 6,
    "all": {
      "r": 189,
      "rem": 0
    },
    "junk": {
      "r": 168,
      "rem": 0
    }
  }
]

Every nonzero pivot is 1 or −1 and the final residual has no entries. For reproduction: enumerate paths lexicographically (start, then next vertex 0..6), create rows in first-occurrence order by scanning paths and omissions 0..k; store each column as a sparse integer map. Pick the first remaining column containing ±1 and the first such entry in its insertion order. For every other column subtract that pivot column multiplied by its entry in the pivot row divided by the unit pivot. Discard the pivot column and repeat. The deletion row of that pivot is now zero in every remaining column; elementary row operations would also clear the rest of the pivot column. Thus the unit counts are a Smith certificate.

The allowed path counts are [7,21,63,147,273,315,189] and Ω dimensions [7,21,42,63,63,42,21]. Using β_k=|A_k|−rank D_k−rank D_{k+1}+rank J_{k+1} gives β=(1,0,0,0,6,0,0), with no torsion, because all actual boundary images are saturated. Independent finite-field elimination gives these same values for primes 2,3,5,7,11,13,101.

## The ramified action

Translation g:x→x+1 permutes allowed paths and faces. In F7 compute a basis of Z4 by ordinary kernel elimination on D4 (27 vectors). Obtain B4 by taking a basis of ker J5 and applying D5 (image rank 21). Apply Δ=g−1 on the path coordinate vector of each Z4 basis element; for each j juxtapose its j-th iterate with the boundary columns and take the rank minus 21. The rank sequence is

    [6,5,4,3,2,1,0]

for j=0..6. Therefore H4(F7) is one Jordan block of size six over F7[C7], isomorphic as an action module to F7[u]/(u^6), u=g−1. In particular the coinvariant space has dimension one, not six. Over fields of characteristic different from seven, extending scalars to contain seventh roots of unity instead splits the six nontrivial Fourier lines (the archived characteristic-zero statement). The modular action is not a contradiction: the cyclic group algebra is nonsemisimple at its own prime.

This is a finite integral computation at Paley 7 only, not a proof of higher Paley spheres or a general statement about integral GLMY path homology with nonconsecutive repeats. It complements Cauchy's [golden Walsh ramified rank collapse](https://github.com/eliottcassidy2000/each-problem/commit/87385d06bee3c16641e27845ec449c90b5ba1e3b): there the ramification is at sqrt(5); here the cyclic action has one nilpotent six-step register at 7. The next question is whether analogous unit-pivot and Jordan-block certificates hold at Paley 11.
