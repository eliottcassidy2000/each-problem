# Strong rooted phase supply: an all-word shared-root terminal cap

30 December 2026. Follow-up to [the physical ordered-join factor-20 construction](https://github.com/eliottcassidy2000/each-problem/commit/43df8dc58ce25bc785587ae75cceb89af4ebee6a) and [Euclid's strong one-return 11-adic debt](https://github.com/eliottcassidy2000/each-problem/commit/555cbc5dae1a7c7cd3eb8967f3f4a4162c339c08). A different natural strongification, *shared-root fusion*, has a sharp kind of all-word obstruction: a finite alphabet of factors cannot give unbounded integral ray parameters at the shared root. No valuation hypothesis is necessary. This clarifies which construction architectures to replace, not a general negative theorem about strong tournaments.

## 1. The source's matrix carrier

Use the exact [S264 fusion law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/fusion/PROOF.md) and the peer's [seven-query response lattice](https://github.com/eliottcassidy2000/each-problem/commit/e20386af1eed5d3f5f44ef872efafc15a65872df).

A⋆B identifies the distinguished root z and directs all nonroot cross-edges from A to B. A word of such objects has one literal shared root. Denote the full Hamilton count by H, deletion count by h0=H(T-z), and U,V the rooted start/end split counts of S264 (U is the Chan–Pak R in the earlier construction). Q0 is the ordered two-cover count of T-z; d,e the odd-minus-even rooted start/end weighted counts. The ray parameter here is q=3U/H, NOT Q0.

For each nontrivial rooted factor normalize its matrix by h0:

    [[1, b, delta, x],
     [0, rho, 0, c],
     [0, 0, 0, eta],
     [0, 0, 0, 1]]

where b=(U-h0)/h0, c=(V-h0)/h0, x=(H-h0)/h0,
delta=(d-h0)/h0, eta=(e-h0)/h0, rho=Q0/h0.
The middle zero is S264's exact signed deletion identity; remove singleton identities from words. We use h0>0, rho>=2 (both empty-slot covers), b,c>=0, x>=0 by the odd-cycle packing identity, |delta|<=b, |eta|<=c.

## 2. Terminal-pair cap valid for every word

Let T=T_1⋆...⋆T_n, n>=2, and suppose c_n>0. Then

    U(T)/H(T) <= max { rho_n/c_n,
                       U(T_(n-1)⋆T_n)/H(T_(n-1)⋆T_n) }.

Proof: multiplying the upper triangular matrices, normalized by product h0_i, gives

    U_norm=1+sum_i b_i prod_(j>i) rho_j,
    H_norm=1+sum_i x_i
             +sum_(i<j) b_i c_j prod_(i<k<j) rho_k
             +sum_(i=1)^(n-1) delta_i eta_(i+1).

The adjacent mixed pair is b_i c_(i+1)+delta_i eta_(i+1)>=0, so every contribution after grouping is nonnegative. Partition U into the two-factor terminal portion

    U_tail=1+b_n+b_(n-1)rho_n

and all earlier terms. The terminal H portion is

    H_tail=1+x_(n-1)+x_n+b_(n-1)c_n+delta_(n-1)eta_n,

positive and exactly the normalized H of the two-factor tail. Each earlier term b_i prod_(j>i)rho_j for i<=n-2 is rho_n/c_n times the corresponding nonadjacent term b_i c_n prod_(i<j<n)rho_j in H. All other H contributions are nonnegative. Charge U_tail against H_tail and the earlier U terms against those distinct earlier H terms; the ratio bound follows by a weighted average.

If the entire fusion is strong, its last nontrivial factor must contain an in-neighbor of the shared root. Otherwise all its vertices beat no earlier nonroot vertex or root, so cannot return to the earlier board. Hence c_n>0: the two-vertex path from such an in-neighbor to z has positive complement H. This argument allows nonstrong intermediate factors.

**Corollary.** Fix ANY finite alphabet of nontrivial pointed tournaments, not necessarily all strong. Among every strong word of arbitrary length in that alphabet, q=3U/H is bounded by three times a finite maximum over the last-letter ratios rho/c and the one- and two-letter U/H ratios with last c>0. In particular the qualifying integral q's lie in a finite set. Therefore no finite shared-root fusion alphabet can supply dense dyadic phases of integral q or the arbitrary-width alias construction established for ordered joins. Even mixing the four new strong founders with root-source and root-sink factors cannot circumvent this cap. Changing the observed root away from the shared root is not covered.

For a concrete bank take Euclid's four eight-site founders (listed below), the rooted triangle, and rooted transitive two-site source and sink. The exact maximum from these terminal tests is 1424/123; hence q<=4272/123<35, so strong words in this seven-letter grammar can give at most the positive integer parameters 1..34. This is an upper bound, not a claim of attainment of every integer or sharpness of the global supremum.

## 3. Exact repeated-founder integer-ray horizon

For a fixed nontrivial strong factor, b,c>0. In n copies the previous source gives

    U_norm=B rho^n+1-B,
    H_norm=D rho^n+Kn+C,
    B=b/(rho-1), D=bc/(rho-1)^2,
    K=x-bc/(rho-1)+delta*eta,
    C=1-D-delta*eta.

Hence q_n -> q_inf=3(rho-1)/c, and exactly

    q_n-q_inf=(a n+g)/(D rho^n+Kn+C),
    a=-q_inf K, g=3(1-B)-q_inf C.

If q_inf is nonintegral, there is an explicit finite integer-qualification horizon. Let epsilon=distance(q_inf,Z)>0. Choose n0 so

    D rho^n0 > (|K|+|a|/epsilon)n0 + |C|+|g|/epsilon.

All larger n obey it (rho>=2; RHS grows at most by a factor two each step). This gives |q_n-q_inf|<epsilon, excluding every integer for n>=n0. If q_inf is integral instead, use epsilon=1: after the analogous horizon only q_inf itself is possible, so integrality beyond that point occurs exactly at a zero of the linear polynomial an+g, or everywhere if that polynomial vanishes identically. This is a finite exact decision for each fixed founder, not a census over all founders.

For Euclid's explicit strong eight-site founders, independently compute the S264 state by subset path DP (h0 is root-deletion count):

    original q | H   | h0  | Q0   | U    | V   | d  | e
       5       | 513 | 79  | 1184 | 855  | 663 | 45 | 63
      10       | 309 | 77  | 1108 | 1030 | 314 | 18 | 72
      15       | 259 | 127 | 1532 | 1295 | 280 | 13 | 106
      17       | 219 | 109 | 1424 | 1241 | 232 | 9  | 96

Their limits are respectively 3315/584, 1031/79, 1405/51, 1315/41, all nonintegral. The above rational inequality holds respectively at n0=2,3,3,4. Exact arithmetic at smaller n yields just n=1 for each. Thus **none of the four strong founders has ANY qualifying repeated shared-root power beyond the first copy**. This is all indices, not a finite sample of repetition lengths.

As another example, for T=C3, q_n=9(2*4^n+1)/(4^(n+1)+6n+5) increases from 3 toward 9/2. For n>=2 it lies strictly between 3 and 9/2 by direct inequalities. The only possible later integer 4 would require 2*4^n=24n+11, impossible by parity. So the triangle tower also has only its first qualifying rung.

## 4. Exact verification

The four founder rows and roots are the explicit ones in Euclid's cited note. Compute subset Hamilton counts, rooted start/end counts, then sum against the complementary H over each root-deletion subset; sign by (-1)^(subset size) for d,e. Exact rational arithmetic establishes all four displayed horizons and the finite remaining checks. Repeated-fusion calculations use the actual normalized matrix formula, not a direct exponential-size tournament enumeration.

16,806 exact BigInt matrix-product checks on words of lengths 1..5 over all seven letters with terminal c>0, using the exact rational cap 1424/123. Independently the 3,905 all-strong words pass that cap too. Four-state integer matrices were multiplied directly; the theoretical proof covers every length.

Three archive lenses:
- [THM-3220 oriented-discriminant central carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3220-root-four-jet-schwarzian-heisenberg-transgression-and-oriented-discriminant-holonomy.md): retain the cross-channel before projecting. Here the mixed terms can be charged positively rather than inverted as a group.
- [THM-3449 noncommuting Hensel cutoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3449-noncommuting-smooth-hensel-heisenberg-orbit-law.md): a finite observer has a precise domain of applicability. The finite fusion alphabet is not a general strongification operation.
- [S264 retained endpoint position consumer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/filters/PROOF.md): moving away from the shared root retains new endpoint structure and may evade the terminal-pair cap.

The next positive target is a moving-root or growing-alphabet construction; simply repeating a fixed set of strong rooted pieces cannot suffice. No unrestricted Chan–Pak, strong phase density or Collatz conclusion claimed.
