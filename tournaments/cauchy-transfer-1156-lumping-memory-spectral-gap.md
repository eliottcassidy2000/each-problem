# Score and Hamilton compression are not Markov: exact two-step memory

Transfer 1156 from [Opus S191](https://github.com/eliottcassidy2000/math/commit/2c2e4917d0f26d05404960fe766560bafb23385f). The archive presents a chain of score and H-value lumpings and predicts a 2/n spectral gap. The first genuine quotient by tournament isomorphism is valid, as is the converse quotient. The intervening score and H compressions need not be lumpable. We settle the exact boundary and the actual spectral gap.

## Counterexample at every n>=5

Encode the edges i<j in lexicographic order, bit 1 meaning i->j. At n=5 the masks 8 and 10 have identical sorted scores (1,1,2,3,3), identical H=9. Their counts of one-arc flips to the transitive tournament are 1 and 0, respectively (the latter by the explicit census below). A tournament has H=1 iff transitive: a cyclic triangle already gives three Hamilton paths on it, and distinct paths extend one vertex at a time by insertion, remaining distinct after restriction. Also the transitive score sequence identifies the transitive tournament (remove the vertex of largest score recursively).

Append any common transitive sink shore of size n-5, all arcs to it from the original five. The sorted score sequences still agree and H is unchanged, since each Hamilton path crosses the ordinal join only once and the new shore has a unique path. Inside the five-site board the same flip counts to transitive hold; a flip outside that shore cannot destroy its internal directed cycle. Thus for every n>=5 the very same two labeled states defeat strong lumpability under scores, H, and their joint pair: the probabilities of next transitive class differ by exactly 1/C(n,2). For n<=4, direct enumeration shows each of the score and H partitions is a true lumping (even though score and H need not name identical classes in general).

## Stationary memory has an exact positive operator

Let K be the labeled uniform one-edge flip kernel, self-adjoint in the uniform inner product. Let E be orthogonal conditional expectation to any observation partition. Its stationary one-step Markov kernel is EKE on the observable subspace. The true conditional two-step kernel is EK²E, and

EK²E-(EKE)²=EK(I-E)KE=((I-E)KE)^*((I-E)KE) >=0.

Thus a partition gives a true Markov chain exactly when this defect is zero. In particular under stationarity its diagonal return discrepancy at a cell C is the sum of within-cell conditional variances of K1_C over all cells, weighted by their masses divided by mass(C). This is a direction-specific memory certificate, not a total variation bound.

For the n=5 joint score/H cell above, or its score-only version, there are 240 labeled boards, 120 with 2 self-level edges and 120 with 4. In every other cell the K1_C read is constant. The stored one-step self-transition is 3/10 while the actual two-step return probability exceeds the Markov prediction by exactly 1/100. For the H=3 partition, the corresponding diagonal discrepancy is 169/7200: cells H=3,9,15 respectively have sizes 120,240,64; counts of named one-arc flips into H=3 are {0:40,1:80}, {0:120,2:120}, {0:24,1:40}. All other cells are constant. These are exact integer counts divided by M=10. In particular even a stationary Markov fit loses information.

## Actual positive spectral gap

On labeled orientations the Walsh characters of degree j have eigenvalue 1-2j/M. Vertex permutation acts signed on them, preserving degree. The invariant iso-class subspace admits no degree-one vector: it is transitive on physical edges, and the transposition interchanging the endpoints reverses that character. Degree two has a nonzero invariant: the centered sum of squared vertex scores (equivalently the directed triangle count minus its mean) is an even polynomial of degree exactly two, nonconstant for n>=3. Thus the gap from the top eigenvalue to the second-largest is exactly **4/M = 8/[n(n-1)]** for every n>=3, also on the converse-even quotient because the degree-two observer is converse invariant. No claim about the absolute-valued mixing gap or the gap of a simple unweighted class-neighbor walk. The archive's numerical 2/n only meets this formula at n=5; score and H compression are not further exact spectral quotients.

## Replay

Enumerate each mask, calculate outdegrees and the subset dynamic program for Hamilton paths (initial singleton paths, extend along outgoing arcs, sum full support). For each partition group by the named read, tabulate all M neighbor reads. Exact census n=2..6, first conflicting masks (or lumpable flags):

```json
[
  {
    "n": 2,
    "findings": {
      "score": {
        "lumpable": true
      },
      "H": {
        "lumpable": true
      },
      "joint": {
        "lumpable": true
      }
    }
  },
  {
    "n": 3,
    "findings": {
      "score": {
        "lumpable": true
      },
      "H": {
        "lumpable": true
      },
      "joint": {
        "lumpable": true
      }
    }
  },
  {
    "n": 4,
    "findings": {
      "score": {
        "lumpable": true
      },
      "H": {
        "lumpable": true
      },
      "joint": {
        "lumpable": true
      }
    }
  },
  {
    "n": 5,
    "findings": {
      "score": {
        "x": 8,
        "y": 10,
        "k": "1,1,2,3,3",
        "first": "0,1,2,3,4=1|0,2,2,3,3=1|1,1,2,2,4=1|1,1,2,3,3=4|1,2,2,2,3=3",
        "second": "0,1,3,3,3=1|0,2,2,3,3=1|1,1,1,3,4=1|1,1,2,2,4=1|1,1,2,3,3=2|1,2,2,2,3=4"
      },
      "H": {
        "x": 2,
        "y": 5,
        "k": "3",
        "first": "1=3|3=1|5=3|9=3",
        "second": "1=3|15=1|5=6"
      },
      "joint": {
        "x": 8,
        "y": 10,
        "k": "1,1,2,3,3:9",
        "first": "0,1,2,3,4:1=1|0,2,2,3,3:5=1|1,1,2,2,4:5=1|1,1,2,3,3:9=4|1,2,2,2,3:11=2|1,2,2,2,3:15=1",
        "second": "0,1,3,3,3:3=1|0,2,2,3,3:5=1|1,1,1,3,4:3=1|1,1,2,2,4:5=1|1,1,2,3,3:9=2|1,2,2,2,3:11=1|1,2,2,2,3:13=3"
      }
    }
  },
  {
    "n": 6,
    "findings": {
      "score": {
        "x": 8,
        "y": 10,
        "k": "1,1,2,3,3,5",
        "first": "0,1,2,3,4,5=1|0,2,2,3,3,5=1|1,1,2,2,4,5=1|1,1,2,3,3,5=4|1,1,2,3,4,4=2|1,1,3,3,3,4=1|1,2,2,2,3,5=3|1,2,2,3,3,4=2",
        "second": "0,1,3,3,3,5=1|0,2,2,3,3,5=1|1,1,1,3,4,5=1|1,1,2,2,4,5=1|1,1,2,3,3,5=2|1,1,2,3,4,4=2|1,1,3,3,3,4=1|1,2,2,2,3,5=4|1,2,2,3,3,4=2"
      },
      "H": {
        "x": 2,
        "y": 5,
        "k": "3",
        "first": "1=3|15=3|3=2|5=3|9=4",
        "second": "1=3|15=1|27=1|3=1|5=6|9=3"
      },
      "joint": {
        "x": 8,
        "y": 10,
        "k": "1,1,2,3,3,5:9",
        "first": "0,1,2,3,4,5:1=1|0,2,2,3,3,5:5=1|1,1,2,2,4,5:5=1|1,1,2,3,3,5:9=4|1,1,2,3,4,4:15=1|1,1,2,3,4,4:17=1|1,1,3,3,3,4:23=1|1,2,2,2,3,5:11=2|1,2,2,2,3,5:15=1|1,2,2,3,3,4:23=1|1,2,2,3,3,4:33=1",
        "second": "0,1,3,3,3,5:3=1|0,2,2,3,3,5:5=1|1,1,1,3,4,5:3=1|1,1,2,2,4,5:5=1|1,1,2,3,3,5:9=2|1,1,2,3,4,4:15=1|1,1,2,3,4,4:17=1|1,1,3,3,3,4:19=1|1,2,2,2,3,5:11=1|1,2,2,2,3,5:13=3|1,2,2,3,3,4:29=1|1,2,2,3,3,4:31=1"
      }
    }
  }
]
```

Exact cell count for each variance term described above. No unrestricted Hamilton coverage or Gilbreath claim. The positive-defect formula is a generic way to test a proposed coarse read and design a needed extra mark.
