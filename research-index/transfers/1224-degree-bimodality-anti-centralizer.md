# Transfer 1224 — conditional degree bimodality and exact maximum SC degree

S20db manifest raw 961/index 960 [pinned receipt](https://github.com/eliottcassidy2000/math/commit/05f32fa259865b9991b98380059ff933ca1ba8ea) changes only session bookkeeping. Its substantive preceding same-session [n7 profiling commit](https://github.com/eliottcassidy2000/math/commit/b226c68dc07024d024f49e2e55d62df49bff553a) records bimodal simple folded degree with a gap at 13–15. The explorer and score-label bugs are corrected in transfers [1222](https://github.com/eliottcassidy2000/each-problem/commit/07a0b7d874b34067bf48a1374c35fe56a82bd97e) and [1223](https://github.com/eliottcassidy2000/each-problem/commit/5d524b45f8fb630fbfa2de76e259d16150976057). Its Aut check is circular (H/fiber inferred then tested against H/fiber); our census independently counts automorphisms.

## Deterministic degree ceilings

Let M=binom(n,2), m=floor(n/2). The folded simple degree is at most the number of arc-coordinate orbits under the extended stabilizer of the tournament. Every SC board admits a reversing involution J; on unordered arcs it has m fixed mate arcs and (M-m)/2 two-cycles. Hence
deg(SC)<= (M+m)/2.
For ANY nontrivial ordinary automorphism group, its odd order gives a prime-order automorphism p>=3. If k>=p vertices are moved, no unordered pair of them is individually swapped, so the number of moved arc positions is k(2n-k-1)/2>=3n-6. Each cycle has length p; hence at least (1-1/p)*(3n-6)>=2n-4 positions are lost after orbit counting. Thus
deg(nontrivial Aut)<= M-2n+4.
The two upper bounds are independent of the quotient's additional silent flips or collisions.

## Exact finite degree banks

[
  {
    "n": 5,
    "hist": {
      "SC:trivial": {
        "4": 1,
        "5": 4
      },
      "NS:nontrivial": {
        "3": 1
      },
      "NS:trivial": {
        "7": 1
      },
      "SC:nontrivial": {
        "2": 1,
        "3": 2
      }
    }
  },
  {
    "n": 6,
    "hist": {
      "SC:trivial": {
        "6": 2,
        "7": 5,
        "8": 2
      },
      "NS:nontrivial": {
        "3": 1,
        "5": 1,
        "6": 3,
        "7": 1
      },
      "NS:trivial": {
        "9": 1,
        "10": 1,
        "11": 8,
        "12": 3,
        "13": 3
      },
      "SC:nontrivial": {
        "2": 1,
        "3": 2
      }
    }
  },
  {
    "n": 7,
    "hist": {
      "SC:trivial": {
        "8": 1,
        "9": 1,
        "10": 6,
        "11": 21,
        "12": 42
      },
      "NS:nontrivial": {
        "4": 1,
        "5": 1,
        "6": 1,
        "7": 1,
        "8": 2,
        "9": 3,
        "10": 7,
        "11": 4
      },
      "NS:trivial": {
        "16": 5,
        "17": 10,
        "18": 12,
        "19": 59,
        "20": 56,
        "21": 22
      },
      "SC:nontrivial": {
        "1": 1,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 2,
        "7": 6
      }
    }
  }
]
At n7 the 88 SC classes lie at degree<=12, the 18 NS classes with nontrivial automorphism at degree<=11, and all 166 NS classes with trivial automorphism have degree>=16. This identifies the two modes; it does not assert a universal exact three-degree gap. The observed n7 gap is stronger than the deterministic ceilings alone. In particular class-level SC/NS and ordinary automorphism information are different registers.

Replay: enumerate fixed-spine boards, canonicalize using score-compatible permutation groups, count the number of permutations attaining the canonical minimum (Aut), separately canonicalize the converse and merge. For each mask and free chord flip include the resulting distinct class in the neighbor set, exclude self loops. Count by SC and Aut==1; the fixed-spine support result in [transfer 1217](https://github.com/eliottcassidy2000/each-problem/commit/1ad32bb1b862ab09ab0e19cae7c56b3acc3f9128) justifies that these are all simple edges.

## All-order conditional concentration on the two degree maxima

For a uniformly chosen NS merged class, degree M with probability tending to one follows from the [local cube-radius theorem](https://github.com/eliottcassidy2000/math/commit/b41f34c175c49efc59f6ba1146ad3cde21ff15ad): its ordinary signed group separation is >2 with high probability. The usual free-orbit comparison transfers this statement to uniform classes and conditioning on NS (SC class fraction tends zero).

For uniform SC class, degree (M+m)/2 with probability 1-O(poly(n)2^-m). We use the earlier [near-involution estimate](https://github.com/eliottcassidy2000/each-problem/commit/1f9c044301958c21a60ade96f76937f098189b10), in the uniform SC class form used in [transfer 1213](https://github.com/eliottcassidy2000/each-problem/commit/1b832660ac66231bff33b0bdbed8c664cdd6525f): except with probability O(poly(n)2^-2m), J is unique and no distinct reversing involution reverses the parent up to four arc errors. Here is the additional close-ordinary-automorphism exclusion needed for degree, which does not follow merely from the earlier coherent-edge argument.

Suppose g is ordinary and d(T,gT)<=2. Then gJg^-1 reverses T up to at most four errors, since it reverses gT exactly and acts isometrically on arc bits. Away from the above exceptional set, gJg^-1=J, so g commutes with J. We bound nonidentity close g inside C(J) by the fixed-J chart, whose independent bits are internal mate bits, two between-pair orbit bits per unordered pair of pairs, and (in odd order) one center-contact bit per pair.

An element of C(J) specifies a permutation pi of pair indices and sign swaps. If it swaps at least two individually fixed pairs, all four arcs between those two pairs reverse, so distance already >=4. Therefore at most one of the individually fixed pairs is sign-swapped.
* If pi is identity, the only nonidentity possibilities at distance <=2 are single pair swaps. Across its m-1 other pair contacts, each pair of independent orbit bits is interchanged (possibly with both signs complemented), enforcing one independent fair equality per other pair to have zero distance there. At most one such equality can fail if the physical distance is <=2. The chance is <= O(m)2^(-(m-1)), and sum over choices retains a polynomial times 2^-m bound. (The swapped internal mate arc itself is also reversed, making this bound deliberately loose.)
* If pi moves k>=2 pair labels, at least L=k(2m-k-2)/2 unordered pairs of labels are moved, each carrying two independent orbit bits. The signed permutation of these 2L or more bits has at most half as many coordinate cycles, so its zero-distance probability is at most 2^-L. To allow <=2 physical arc discrepancies, one may allow up to two arbitrary erroneous independent chart bits (an upper bound), multiplying by O(m^4). Choose pi in at most m^k ways, signs in at most 2^k(m+1) ways by the individually-fixed-pair restriction. Sum using L>=k(m-2)/2: the resulting geometric bound starting at k=2 is O(poly(m)2^-m).

This bounds both the fraction of labeled fixed-J chart points having any nonidentity close ordinary centralizer element, and the summed fixed probabilities of nonidentity centralizer elements. It transfers to uniform SC classes as follows. SC classes are orbits of the chart under C(J), by conjugacy of their anti-involutions. Orbits with trivial stabilizer all have equal size |C(J)|. Nontrivial stabilizer orbits are bounded by twice the summed number of fixed points of nonidentity elements divided by |C(J)|: each such orbit contributes |C(J)|(1-1/|stabilizer|) >= |C(J)|/2 to that sum. Since the total orbit count is at least chart-size/|C(J)|, their proportion is O(poly(m)2^-m). The same bound holds for trivial-stabilizer orbits with a close ordinary element, by their equal sizes. Combining with the prior near-involution estimate gives no ordinary nonidentity g within two arc errors on the typical SC class.

Any extended anti map h=g times converse has d(T,hT)=d(T,gJT), because J maps T to its converse. Thus in this good regime the only extended elements of distance <=2 are the identity and the reversing generator J times converse, both fixing T. In particular none of the one-flip neighbors is in the parent class. If two one-flip neighbors collapse then a group element bringing one to the other is at distance <=2 from T and must belong to this stabilizer; hence they collapse exactly when the corresponding coordinates are in the same J orbit. This proves degree = (M+m)/2.

Both concentration assertions concern separately uniform class populations, not equally weighted modes under a global uniform draw (the SC population is extremely rare). They are not a claim of exact finite-order bimodality or a spectral expansion theorem.

## Archive lenses

* [Grid-symmetry pairing all orders](https://github.com/eliottcassidy2000/math/commit/a05d23c480c8ef30fbc513299c0ae127d4229c57): the literal pair action is the degree-ceiling mechanism.
* [Random local edit quotient radii](https://github.com/eliottcassidy2000/math/commit/b41f34c175c49efc59f6ba1146ad3cde21ff15ad): distance two is the relevant collision threshold, not the mean H.
* [Group-to-tournament twin separator](https://github.com/eliottcassidy2000/math/commit/30003192fbd196f5b86c93007adcbae8c42c3df5): ordinary automorphisms and near symmetries are distinct constraints.
* [Ramanujan's prime-degree anti-centralizer subset homology](https://github.com/eliottcassidy2000/math/commit/9cda00e43b93622ee2f0126b409625b7f1ed7459): both computations use actual pair-coordinate action; homology of the signed subset chains is not the simple folded degree.

No unrestricted Hamilton, Chan–Pak, or Collatz result.
