# The low ternary phase costs only bounded fixed-grid information

Use the fair affine model and exact [solenoid phase decomposition](https://github.com/eliottcassidy2000/each-problem/commit/634bde2681d19e33dd9dbb70675346938a484c8e). Let U=-V_3 be Haar on Z_3 and independent of the fair h-bit word W carrying C and K odd steps. The integer phase representative is a_K = U mod 3^K in [0,3^K), N=C+a_K, and the fixed grid reads
  Q=(floor(N/m), N-U mod 3^q),
where m=2^(h-a). Write U=L+3^r B for 0<=r<=q, with L uniform on the 3^r low-digit values, independent of B and W.

Then
  I(L;Q | B) <= log(2+3^r/m) + r log(3) P(K<q).
If 3^r<=m, the following localized estimate also holds:
  I(L;Q | B) <= log(2) (3^r/m + 3^(r-q)) + r log(3) P(K<q).

Proof: Since W is independent of (L,B), revealing W can only increase I(L;Q|B), and the resulting information is H(Q|W,B), as the output is deterministic given W,B,L. If K>=q, the second coordinate equals C mod 3^q for all L. For fixed W,B the first coordinate ranges over the cells intersecting a single block of 3^r consecutive integers, hence at most ceil((3^r-1)/m)+1 possibilities. If K<q use the unrestricted r log(3) bound. For the localized estimate, when K>=q and 3^r<=m the first coordinate has entropy zero unless the block straddles a multiple of m, and otherwise at most log 2. Conditional on W, as B varies, these blocks partition C+[0,3^K) uniformly. The crossing fraction is at most (3^K/m+1)/3^(K-r), giving the bound. No independence between the carry and the odd count is assumed.

On matched-area isotropic grids m is comparable to 3^q and q/h approaches log(2)/(2 log(3)) < 1/2. The binomial lower tail P(K<q) is exponentially small. Taking r=q proves
  I(U;Q) = I(floor(U/3^q);Q) + O(1),
where floor(U/3^q) denotes the 3-adic high-digit quotient, not a real floor. Taking r=q-s proves the contribution of the lower q-s digits conditional on all remaining ones is O(3^-s)+O(h exp(-c h)). Thus the entire phase term can still be nonconstant, but any unbounded contribution must be in the *high* ternary phase, above the grid's own ternary resolution. This neither bounds that remainder nor transfers the smoothed law to the stationary grid.
