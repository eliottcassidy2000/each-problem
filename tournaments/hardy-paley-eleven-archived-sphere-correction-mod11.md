# Paley 11: exact correction to the archived sphere assertion

Source [Opus S42](https://github.com/eliottcassidy2000/math/commit/23f9620b3aae0781335bd04214fe973be17b0d38) and its [theory summary](https://github.com/eliottcassidy2000/math/blob/23f9620b3aae0781335bd04214fe973be17b0d38/05-knowledge/results/paley_path_homology_theory.md). It correctly records all Ω dimensions but asserts β8=10. This is not supported by the alternating sum: two adjacent degrees may contribute equal and opposite amounts. In fact the [exact S40 transfer](https://github.com/eliottcassidy2000/each-problem/commit/ce3847476bd6e11a9cbdc4f33a663107e4873180) gives rational β5=5, β6=15, and β8=0. The discrepancy with the archived nontrivial-sector rank list is at degrees 7 and 8: its values 391,299 differ from the verified 390,300. The trivial-sector ranks also matter. No archive edits were made.

We now independently check the *ramified* characteristic, where an ordinary diagonalization of the translation action is unavailable. Use group-ring root-normalized allowed boundary columns rather than substituting a root of unity. Record a face's coefficient in F11[C11] as ±g^h where h is its first-vertex shift. Forbidden rows have h=0. Carry these group-ring columns through the same integer unit elimination of J. This gives a free integral basis of Ω over the group ring, reducing to the actual Ω over F11. Expand the unpivoted retained columns at the eleven cyclic shifts, using coefficient coordinate 11·row+h. Then ordinary sparse F11 elimination gives:
[
  {
    "k": 0,
    "omega": 11,
    "rank": 0
  },
  {
    "k": 1,
    "omega": 55,
    "rank": 10,
    "nnz": 10
  },
  {
    "k": 2,
    "omega": 220,
    "rank": 45,
    "nnz": 70
  },
  {
    "k": 3,
    "omega": 770,
    "rank": 175,
    "nnz": 444
  },
  {
    "k": 4,
    "omega": 2255,
    "rank": 595,
    "nnz": 2341
  },
  {
    "k": 5,
    "omega": 5060,
    "rank": 1660,
    "nnz": 8331
  },
  {
    "k": 6,
    "omega": 7700,
    "rank": 3395,
    "nnz": 15842
  },
  {
    "k": 7,
    "omega": 7590,
    "rank": 4290,
    "nnz": 16566
  },
  {
    "k": 8,
    "omega": 4950,
    "rank": 3300,
    "nnz": 9821
  },
  {
    "k": 9,
    "omega": 1980,
    "rank": 1650,
    "nnz": 2920
  },
  {
    "k": 10,
    "omega": 330,
    "rank": 330,
    "nnz": 330
  }
]

Here omega is the full eleven-root dimension and nnz is the number of retained group-ring coefficients before expansion. Rank computation uses a row-incidence set; take any nonzero pivot column and select a nonzero row of minimum current incidence, normalize its coefficient in F11 and eliminate that row from every other incident column. Each elimination deletes one pivot column and clears the pivot row. The output ranks are exact, with no spectral tolerance.

Thus the characteristic-11 Betti vector is **[1,0,0,0,0,5,15,0,0,0,0]**, also agreeing with rational ranks and F23. In particular the F11 ranks at d8,d9 are 3300 and 1650, whose sum equals Ω8=4950. This directly eliminates β8 over F11; the universal dimension and rank lower bound eliminate it over Q too. By the universal coefficient theorem and the integral free Ω groups, there is no 11-primary torsion in the integral distinct-path homology. Likewise F23 gives no 23-primary torsion. A full integral Smith certificate at all primes is not yet available. The module structure of H5 and H6 under the translation g at characteristic eleven is also not determined just by these ranks.

This exact calculation corrects the dimension extrapolation, not just an omitted Euler term. Compare Cauchy's [Paley-7 integral affine classification](https://github.com/eliottcassidy2000/each-problem/commit/9f786fa399f6ce1f125610c9222519b044448d7b): that has one nonzero positive degree and a simple cyclotomic module; this has two. Consequently a general statement about Paley higher homology must retain both the degree and the ramified action. No claim about repeated-vertex GLMY or geometric homotopy type is made.
