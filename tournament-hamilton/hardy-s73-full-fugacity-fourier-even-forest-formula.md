# S73 — the OCF–Fourier bridge holds at every fugacity

Source [KPS S73](https://github.com/eliottcassidy2000/math/commit/d5f8d899ae21d0f4ee1fbfec9eb2925e386386c9). For actual directed odd-cycle packing polynomial P_T(z), use independent orientation signs and the standard normalized Fourier coefficients. The archive's n=5 identity follows because no disjoint odd cycles fit. The following coefficient formula works for every n and every z.

Let E be the selected edge mask, e=|E|. If E is not a linear forest of even-length paths, its coefficient vanishes identically in z. Indeed every selected edge must belong to some selected cycle since the product of indicators of the pack depends only on its cycle edges. A vertex of degree ≥3 cannot occur in a cycle pack. An entire selected cycle must be odd and has canceling opposite orientations. Otherwise each selected component is a path. Group pack terms by contracted order; reversing the direction of any forced path component is a bijection between original directed cycle words, and reverses its Fourier sign iff that path has odd edge length. Other unselected edges only contribute their constant factors. Thus odd paths cancel, separately from the global converse symmetry.

If E is an even-path forest, let c be its number of nontrivial components and r=n−e−c the number of isolated sites. Contract each forced path to one labeled object, leaving r singleton sites. A selected cycle of contracted length l has original length l plus an even number, so must have l odd. Contracted length 1 is allowed exactly when that object is a forced path (the original cycle closes by its endpoint arc); l≥3 allows any objects. Every forced path must occur in a cycle; unused singleton objects are allowed. If a contracted cycle has l sites and consumes e' forced edges, its indicator contributes 2^(−l−e') and fugacity z. Each oriented forced path gives factor 2; their signs agree because its length is even. Fix a reference traversal of each even path and let ε(E) be the product of its signs against the chosen arc coordinate convention.

It follows from the labeled directed-cycle exponential generating function that
```
P_hat(E; z) = ε(E) 2^(c−e) c! r!
 [u^c v^r] exp(v + zu/2 + z Σ_(l odd≥3) (u+v)^l/(l 2^l))
 = ε(E) 2^(c−e) r! [v^r] e^((1−z/2)v) B_z^(c)(v),
 B_z(v)=((1+v/2)/(1−v/2))^(z/2).
```
The derivative is in v, not in the fugacity. For the constant coefficient E empty take c=e=0. This is a formal series identity; unused singleton factors are what cancel the linear term precisely at z=2. Then B_2=(1+v/2)/(1−v/2); direct expansion gives for nonempty even forest ε(E)2^(c+1−n)(n−e)!, exactly the Hamilton coefficient. At other positive z, every such coefficient has strictly positive magnitude (there is at least the pack closing each forced path separately); thus the Fourier support itself is independent of positive fugacity. The minimal degree in z for a nonempty forest is 1 except when c is even and r=0, in which case it is 2. In the latter case contracting all forced components into one would have even length; two odd contracted cycles always suffice.

## Exact replay at z=3
[
  {
    "n": 3,
    "N": 8,
    "supports": 4
  },
  {
    "n": 4,
    "N": 64,
    "supports": 13
  },
  {
    "n": 5,
    "N": 1024,
    "supports": 91
  },
  {
    "n": 6,
    "N": 32768,
    "supports": 511
  }
]
For each orientation mask enumerate actual odd cycles by smallest-site rooted DFS and disjoint packs by subset recurrence. Apply the full Walsh-Hadamard transform and compare each coefficient magnitude to the generating formula. Compute B coefficients b_l with b0=1,b1=z/2, (l+1)b_(l+1)=(z/2)b_l+(l−1)b_(l−1)/4. All 33864 coefficients agree, including zero coefficients. Signs follow directly by block orientation.

This retains the number of components, which the archive's later level-only conjecture misses. It connects to [Littlewood's positive two-fugacity conflict union](https://github.com/eliottcassidy2000/each-problem/commit/0f049955440701b94e8b0e0dcc272e3d5edf9015), through a different operation: averaging over orientation signs, not choosing two packs in one board. No partition function zeros or path homology equivalence is asserted.
