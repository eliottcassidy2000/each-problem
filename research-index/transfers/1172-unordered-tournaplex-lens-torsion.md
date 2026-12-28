# Transfer 1172 — unordered tournaplex quotient has a first prime torsion rung

Source: [Opus March 22 S178](https://github.com/eliottcassidy2000/math/commit/0f700a8e2aefd4bf9444da70d3e55f953a43789c), pinned index 908. The archive's unsigned deletion multiset is not a signed boundary. [Gauss's transfer 1222](https://github.com/eliottcassidy2000/each-problem/commit/79a30a1a2acf7836b631b20ec61fe64e098f9c200) proves contractibility of the ordered H-capped complex, even modulo converse, but explicitly distinguishes the unordered version. Here the unordered geometric quotient has genuinely different *finite-stage* homology, including odd torsion invisible to the oriented one-generator-per-class complex.

## Three different objects

For every tournament T on n labeled sites take its standard simplex Δ^(n−1). Identify its faces with the corresponding induced tournaments, and additionally identify vertex relabelings with their affine maps of simplices. Denote the size-at-most-N realization by Y_N; its stratum of a given isomorphism class is the interior of Δ^(n−1)/Aut(T). This is the genuine unordered geometric quotient. It is not obtained just by replacing every ordered boundary face with an unoriented isomorphism class. It is also not the path complex of a fixed graph.

A second object is the complex of oriented isomorphism-class chains: identify [T,ordering] with sign(σ)[T,σordering]. Its chain groups are free of rank A000568(n) in simplex dimension n−1: all tournament automorphisms have odd order as a group. Indeed an involution would exchange two vertices and reverse the unique edge between them; Cauchy's theorem excludes even group order. In particular all vertex permutations in an automorphism group are even. The alternating deletion boundary respects the orientation relation by the ordinary orientation-induced face signs. It squares to zero. This is a legitimate algebraic substitute for unsigned deletion but in general not the integral cellular chains of Y_N.

Add a new source at position zero, denoting the operation S. The identity ∂S+S∂=id holds on the augmented oriented chains, including the empty tournament. Because a relabeling extends by fixing the new position and has exactly its old sign, this contraction descends integrally. In a finite truncation the oriented complex has reduced homology only in its top dimension, with free rank given by the alternating sum of isomorphism class counts less the augmentation. The same source construction on the geometric realization gives a nullhomotopy of inclusion Y_(N−1)→Y_N; it sends barycentric coordinates u to (t,(1−t)u) on the new source extension. It respects all face identifications and affine relabelings.

There is even an explicit converse-equivariant contraction of the entire unordered unbounded realization: adjoin both a universal source and a universal sink, with barycentric weights t/2 each and old weights (1−t)u. Converse exchanges the two new sites, harmless in the relabeling quotient. At t=1 the result is the midpoint of the unique two-site class, fixed by converse. Thus the full unordered realization, its converse quotient, and its converse fixed locus are contractible. The finite-size version of this homotopy maps Y_N to Y_(N+2). These assertions also hold under any hereditary Hamilton cap, since adding universal endpoints preserves H. Heredity follows by inserting a deleted vertex into each old Hamilton order, as in Gauss's proof.

## Actual torsion at five sites

The relative pair Y_N,Y_(N−1) is built from one quotient simplex per size-N isomorphism class, with each boundary attached to the earlier stage. Equivariant triangulation makes the boundary inclusion a cofibration. Collapsing the earlier stage gives the wedge of the individual quotient simplex/boundary quotient pairs, hence
```
H_i(Y_N,Y_(N−1); Z) = ⊕_[T:|T|=N]  H_i(Δ^(N−1)/Aut(T), ∂Δ^(N−1)/Aut(T); Z).
```
Radial projection from the barycenter identifies the quotient simplex with the cone on the sphere link S^(N−2)/Aut(T). Each relative summand is the reduced homology of this link shifted up one.

For N≤4 every automorphism is trivial or C3 acting by rotation of one triple and fixing the rest. Centered radial projection splits its standard representation into a 2-plane rotated by 120 degrees and a fixed complement. Multiplying the polar angle of that plane by three gives a homeomorphism of its ball quotient with a ball, respecting norm and boundary. Thus all strata give the usual top-dimensional relative group. With the source nullhomotopy and long exact sequence one obtains
```
Y_1: reduced homology zero;
Y_2: H_1=Z;
Y_3: H_2=Z;
Y_4: H_3=Z^3,
```
no other positive homology, since the counts by order are 1,1,2,4.

At N=5 the exact automorphism census is seven trivial, four C3, and one C5 classes. The first eleven have ball quotient. The last one is the cyclic regular five-tournament (lex upper-edge mask 76). Its C5 acts on the centered real four-dimensional coordinate space by the two rotation characters of weights 1 and 2. Every nonidentity element acts freely on the sphere S³. The boundary quotient is the lens space L(5;1,2), an orientable closed 3-manifold with universal cover S³. Its homology is H_1=Z/5, H_2=0, H_3=Z. Thus this quotient cell contributes Z/5 in relative dimension 2 as well as its top relative Z in dimension 4.

Hence H_2(Y_5,Y_4)=Z/5, H_4(Y_5,Y_4)=Z^12, all other positive relative groups zero. Since H_1(Y_4)=H_2(Y_4)=0, the exact sequence gives the absolute Z/5 in degree 2. The source contraction of Y_4 inside Y_5 implies the H_3(Y_4)→H_3(Y_5) map is zero, and H_3 of the pair vanishes. Thus H_3(Y_5)=0 and H_4(Y_5) is the kernel of a surjection Z^12→Z³. Finally H_1(Y_5)=0. The exact result is
```
H_0(Y_5)=Z,  H_2(Y_5)=Z/5,  H_4(Y_5)=Z^9,
all others zero.
```
The oriented deletion complex at five sites has only the free top rank 9. It misses the entire 5-torsion. This is a real distinction even though rational Betti numbers and the Euler characteristic agree. The class dies already under Y_5→Y_6 by the source nullhomotopy.

## Every prime p≥5 has its first p-torsion exactly at p sites

Work over Z_(p). At N<p every tournament automorphism order is coprime to p. Barycentrically subdivide each boundary simplex equivariantly, so stabilizers of a flag act trivially on its vertices. The quotient chain complex is the coinvariant chain complex; since the group order is invertible in Z_(p), averaging makes taking coinvariants exact. The link is therefore a Z_(p)-homology sphere: the original sphere has just its bottom and top homology and the odd-order group preserves orientation. (The empty link at N=1 is handled separately.) Every relative pair below stage p consequently has free relative homology only in the top dimension. Induction via the source nullhomotopy and the long exact sequence shows Y_N for N<p has no p-torsion and has no reduced homology below its top dimension.

At order p take the cyclic interval tournament on Z/p, with arrows i→i+j for 1≤j≤(p−1)/2. A vertex's out-neighborhood is transitive, and its unique source is the cyclic successor i+1. Every automorphism preserves that successor, so the full group is exactly C_p. The centered standard representation of C_p on R^(p−1) has no nonzero fixed vector for any nonidentity element, since p is prime. Thus its link S^(p−2)/C_p is a genuine higher-dimensional lens space with universal cover S^(p−2) (simply connected since p≥5). Its H_1 is Z/p. The corresponding relative H_2 summand is Z/p. All groups from the other cells enter as a direct sum in the relative pair. Since Y_(p−1) has vanishing H_1 and H_2 over Z_(p) (top dimension p−2≥3), absolute H_2(Y_p;Z_(p)) is isomorphic to H_2 of this relative pair. This gives a direct summand Z/p, not merely a mod-p rank discrepancy, at precisely the first possible order. It dies under the next inclusion. No claim is made about the number of other order-p summands or the first 3-torsion rung.

## Census replay

Enumerate all labeled masks through n=5, lexicographic edge bits. For each not in a previously seen isomorphism orbit, enumerate all n! permutations, count the original mask hits to get |Aut|, and mark the other images seen.
```
[
  {
    "n": 1,
    "hist": {
      "1": 1
    },
    "reps": [
      {
        "z": 0,
        "aut": 1
      }
    ]
  },
  {
    "n": 2,
    "hist": {
      "1": 1
    },
    "reps": [
      {
        "z": 0,
        "aut": 1
      }
    ]
  },
  {
    "n": 3,
    "hist": {
      "1": 1,
      "3": 1
    },
    "reps": [
      {
        "z": 0,
        "aut": 1
      },
      {
        "z": 2,
        "aut": 3
      }
    ]
  },
  {
    "n": 4,
    "hist": {
      "1": 2,
      "3": 2
    },
    "reps": [
      {
        "z": 0,
        "aut": 1
      },
      {
        "z": 2,
        "aut": 3
      },
      {
        "z": 4,
        "aut": 1
      },
      {
        "z": 5,
        "aut": 3
      }
    ]
  },
  {
    "n": 5,
    "hist": {
      "1": 7,
      "3": 4,
      "5": 1
    },
    "reps": [
      {
        "z": 0,
        "aut": 1
      },
      {
        "z": 2,
        "aut": 3
      },
      {
        "z": 4,
        "aut": 1
      },
      {
        "z": 5,
        "aut": 3
      },
      {
        "z": 8,
        "aut": 1
      },
      {
        "z": 9,
        "aut": 1
      },
      {
        "z": 10,
        "aut": 1
      },
      {
        "z": 11,
        "aut": 3
      },
      {
        "z": 12,
        "aut": 1
      },
      {
        "z": 40,
        "aut": 3
      },
      {
        "z": 41,
        "aut": 1
      },
      {
        "z": 76,
        "aut": 5
      }
    ]
  }
]
```

## Cross-index

* [Classical carry Smith law and lens spaces](https://github.com/eliottcassidy2000/math/commit/fd08b9691d7d6f4707b37b0c9e4a22e2a950e8ba): there the lens-space K-theory supplied a matching integral presentation. Here a lens space is literally the link of the prime cyclic tournament cell, not merely an arithmetic analogy.
* [Anisotropic strip contact creates unread odd torsion](https://github.com/eliottcassidy2000/math/commit/55f0102ddbb00274d54749bdcef356fbfc7463e2): projecting names can introduce torsion absent from a naive coarse inventory. The quotient-cell topology is what the free oriented deletion groups forget.
* [Marked deletion and converse naturality](https://github.com/eliottcassidy2000/abstract-structures/commit/12a66dee445c1c9b7f8223919f0c57a85d9f2848): the two endpoint cone is natural only when the geometric relabeling identifies the exchanged new endpoints. None of these complexes is the GLMY chain complex of an individual tournament.
* Gauss's ordered theorem above is compatible: its ordered cells have spherical links, so only a top free group remains after size truncation. Quotienting by automorphism actions is precisely the operation that changes this.

Next: classify the relative p-primary H₂ summands from other order-p tournaments, and compute which fixed-locus torsion persists under the additional converse quotient. No global path homology claim.
