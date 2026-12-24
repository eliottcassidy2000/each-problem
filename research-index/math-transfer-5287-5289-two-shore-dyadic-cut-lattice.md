# Math transfer 5287–5289: the full dyadic row lattice of two-shore cuts

- [5287 / S237](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S237.md): sharp endpoint half-bound and the binary pair statistic that also appears in modular tail memory.
- [5288 / KPS S21](https://github.com/eliottcassidy2000/math/commit/e035e29e1e48316d403cc455b5fc6e4718609806): unit-offset rays and 65 complete 2-adic lines, not unrestricted Chan–Pak.
- [5289 / KPS S22](https://github.com/eliottcassidy2000/math/commit/b1be4d35486b100d6db494ab4eeb90bd546a9386): signed flip towers, with physical hypotheses and audit corrections retained.

[Weil's AP8 flux Smith bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798070791105591) makes a related distinction: the integral carrier has a phase-generation defect beyond rational rank. Here that defect can be described by an exact parity constraint on the physical cut vectors.

## Exact lattice

Let X be the edge-coordinate lattice of K_w over Z_2, I its unsigned incidence, K=ker I, and D the binary coboundary D(u)_(ij)=u_i+u_j. Let H denote the integral zero-sum vertex lattice. Fix a shore S₀ of size a, with 2≤a≤w−2, let r₀=δ(S₀) be its cut vector and y₀=Ir₀. Put z=w−2a, A=a(w−a), M=binom(w,2). In either case, membership of a vector x in the full cut-row lattice L requires y=Ix∈Y=Z_2 y₀+zH. In addition:

- If z≠0, let [y] be the class modulo the constant line in the vertex module. Then
      x mod 2 = D( ([y]/z) mod 2 ).
  Division is in a free quotient and is exact on Y. D does not see the choice of lift of that class.
- If z=0, write y=c y₀. Then
      (x−c r₀) mod 2 ∈ D(H mod 2).

These conditions are each necessary and sufficient. For unbalanced shores [K:K∩L]=2^(M−w) and
  v₂([X:L]) = M−w+(w−1)v₂(z)+v₂(A).
The valuation of the product of the nonzero Gram Smith factors is twice that expression. For balanced shores K∩L has index 2^(M−2w+2) in K. The individual dyadic Gram exponents are not determined here.

## Proof

Mixed double swaps give twice the signed rectangles e_ik−e_il−e_jk+e_jl. Rectangles generate K over Z_2: K is primitive of rank M−w, and mod 2 the annihilator of all rectangles consists of f_ij=t_i+t_j+C. To check this representation, fix vertices 1,2, note f_1i+f_2i=d is independent of i outside this pair, set C=d+f_12, t_1=0, t_i=f_1i+C for all i≠1, and use a rectangle for each edge avoiding 1 and 2. This space has dimension w: t is modulo constant and the additional constant edge weighting is independent of D, by its odd triangle sum. Thus the rectangles surject onto K/2K and lift by Nakayama. In particular 2K⊂L.

On each cut, the incidence is a·1+z·1_S and its parity is D(1_S mod 2). Shore swaps generate H in the vertex-mask bank, so the incidence image is exactly Y. When z≠0, the cut parity is therefore determined by [y]/z, proving necessity and giving L∩K=2K. If a candidate passes the test, subtract any linear combination of physical rows with the same incidence image. The difference is even and in K, hence in 2K, proving sufficiency. In the balanced case the cut incidence is constant, so differences of physical rows give all parities D(H mod 2) with zero incidence, and the same 2K argument proves sufficiency. Since w is then even, D(H mod 2) has dimension w−2.

The image I(X) is the even-sum vertex lattice: differences of two unit columns sharing a vertex realize e_i−e_j, and any column has sum two. For z≠0, Y intersects H in zH, and its sum image is 2A·Z_2. This gives the index above; taking a basis for L and splitting the surjection from physical row labels onto L yields the Gram determinant claim. For balanced shores, counting the parity subspace inside the M−w dimensional K gives the stated index.

## Controls

20 exact physical-row elimination controls modulo 1024 for all widths 4–11 and all non-star shore sizes through half width. At width 8, shores (2,6) and (3,5) have raw index valuations 36 and 27, hence Gram determinant valuations 72 and 54. Balanced shores have rank 21. These checks do not substitute for the parity proof.
