# Named score and endpoint-star collision for Hamilton flip gradients

Source S20aq: 8a9aee6b75062f8ca787d8edd166a469890ad197. Its local-gradient test used only counts of two-step paths and then endpoint scores. Here even the ENTIRE named incident stars, entire named score vector, and current Hamilton count together do not determine the derivative.

Use five labels, lexicographic pairs 01,02,03,04,12,13,14,23,24,34, bit 1 for ascending arc. Masks 279 and 663 agree on the first seven bits, i.e. both endpoint stars at 0 and 1 (including 0→1). They differ exactly by reversing the directed triangle on {2,3,4}. Both have scores (3,1,1,2,3) and H=9; reversing 0→1 changes H to 15 and 11 respectively. Literal Hamilton paths, written as sequences:
[
  {
    "m": 279,
    "arcs": [
      "01",
      "02",
      "03",
      "40",
      "12",
      "31",
      "41",
      "32",
      "24",
      "43"
    ],
    "before": [
      "01243",
      "02431",
      "03124",
      "03241",
      "12403",
      "24031",
      "31240",
      "32401",
      "40312"
    ],
    "after": [
      "02431",
      "03124",
      "03241",
      "10243",
      "10324",
      "12403",
      "24031",
      "24103",
      "24310",
      "31024",
      "31240",
      "32410",
      "40312",
      "41032",
      "43102"
    ]
  },
  {
    "m": 663,
    "arcs": [
      "01",
      "02",
      "03",
      "40",
      "12",
      "31",
      "41",
      "23",
      "42",
      "34"
    ],
    "before": [
      "01234",
      "02341",
      "03412",
      "12340",
      "23401",
      "34012",
      "40123",
      "40231",
      "40312"
    ],
    "after": [
      "02341",
      "03412",
      "10234",
      "10342",
      "12340",
      "23410",
      "34102",
      "40231",
      "40312",
      "41023",
      "42310"
    ]
  }
]
For verification, every path in each list visits all five labels and uses only directed edges. Completeness follows by enumerating the 5! permutations or from recurrence D({v},v)=1, D(S,v)=sum_{u∈S−v,u→v}D(S−v,u), H=sum_v D(V,v). I independently enumerated all n=4,5 masks in the oracle model and found this collision at n=5; the proof does not claim minimality for every variant of the observer.

Extend to arbitrary larger n by taking ordered SCC sums with common singleton blocks: H and both derivatives remain unchanged because every Hamilton path concatenates a path in each summand. Add t directed-triangle blocks to multiply both H and derivatives by 3^t, preserving complete score and incident-star agreement; hence the missing derivative gap 4·3^t is unbounded. The exact local obstruction is a remote directed triangle, not just an unnamed count.

The odd-cycle packing expansion supplies a structural explanation: all packs missing the flipped edge cancel; packs that contain it can involve remote vertices, and the remaining packing partition function is itself global. This complements the peer's weighted staircase component coefficient and shows why named support matters even if all first-order endpoint statistics agree.
