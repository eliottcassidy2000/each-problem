# Six rails: physical height with a growing suffix bank

2026-12-31. Extends [the fixed suffix obstruction](https://github.com/eliottcassidy2000/each-problem/commit/d0dfcdd68749bde1fa71447a39e8eafddec15e85). Here allow *arbitrary* even runs, not just finitely many suffixes. Use the accelerated odd map U(x)=(3x+1)/2^v2(3x+1), and the six odd seeds S={1,5,11,13,23,31}. Starts are odd. A rail after r odd steps amounts to U^r(x) in S, even if there were additional forward halvings before the named seed. All conclusions concern this particular bounded-odd-depth witness scheme.

## Exact count by physical height

For any fixed r>=1 and odd 3-unit seed s, let N_r(s,X) count positive odd x<=X with U^r(x)=s. Then
    N_r(s,X) = (log_2 X)^r / (2*3^(r-1)*r!) + O_{r,s}((1+log X)^(r-1)).
The inverse child is (2^k y-1)/3, k>=1. For each unit y exactly one parity of k works (all give positive odd children). In each block of six consecutive k, exactly two choices give another unit: mod 9 there are three admissible powers and exactly one gives child divisible by 3. A child divisible by 3 cannot have a further inverse child. At the final inverse step all three choices are legal. The inverse word is unique given x and r, since the valuations on its forward path are uniquely determined.

Write F_r(y,H) for the count with total k at most H. F_1(y,H)=H/2+O(1) uniformly in unit y; for r>1 sum F_(r-1)(child,H-k) over the two live residues mod 6. Summing powers over these progressions gives the leading term H^r/(2*3^(r-1)*r!) and error O_r((1+H)^(r-1)), uniformly in y, by induction (integral comparison over each progression). This is a word count, not an independent-random-orbit assumption.

For a legal word of total K and start x, 2^K s is the product of the r real multiplicative factors (3+1/current odd input) times x, so
    3^r x < 2^K s <= 4^r x.
Thus F_r(s,floor(log_2(3^r X/s))) <= N_r(s,X) <= F_r(s,floor(log_2(4^r X/s))).
For fixed r these budgets differ by O(r), proving the formula. Different seeds give disjoint starts at fixed r. For the union of depths <=r the lower depths contribute only O(log^(r-1) X); no disjointness across depths is required.

## The marked seventh lane: exact leading constant

The previous note fixes the first odd step and residue 1 mod 7. Permit arbitrary even runs between the three odd departures (two repairs). The larger bank of depth <=3 has
    #{x<=X: x odd, x=1 mod 7, U^j(x) in S for some j<=3}
        = (2/243)(log_2 X)^3 + O((1+log X)^2).
For fixed depth r use L=lcm(ord_(3^r)(2),3); every exponent k is one of 1..L plus L times a nonnegative integer. The inverse integrality and final residue mod7 depend only on this tuple of residues: start modulo 7*3^r and divide the working modulus by 3 after each inverse step. For a legal residue tuple with sum h, the number of lifts with total exponent <=H is exactly binom(floor((H-h)/L)+r,r), interpreted as zero if H<h. At r=3,L=18 the aggregate seven-bin tuple count for S is
    [288,288,216,288,288,288,288].
Thus the coefficient in the lane is 288/(18^3*3!)=2/243. The total coefficient agrees with the preceding theorem. This is an exact finite periodic certificate, not an estimate of independence. The actual counts at K<=24,48,96,192 in that lane are 104,864,7082,57428 respectively (441080 distinct physical starts across the four depth-three full banks).

To cover a fixed fraction f>0 of the Q/7 target classes in the lane, Q=3^d 7^b, b>=1, requires at least fQ/7 distinct starts. Hence log_2 X >= (243 fQ/14)^(1/3)(1-o(1)). Adding arbitrary intervening even runs relaxes the previous exponential-in-Q obstruction to an exponential-in-Q^(1/3) lower bound. It does not establish the matching covering upper bound, and duplicate residues can increase the price.

## A repair depth growing with Q is necessary

For arbitrary R and X>=2, every start of depth r<=R has K<=floor(log_2 X)+2R, since s>=1. Ignore all divisibility restrictions and count positive compositions:
    # covered residue classes <= 6 sum_{j=0}^R binom(floor(log_2 X)+2R,j).
In particular for X<=Q^C with constant C>0, R=o(log Q) gives Q^o(1) starts, hence vanishing relative coverage, even with all suffixes at those depths. To see this, put H=floor(C log_2 Q)+2R; for R>=1 bound the sum by (R+1)(eH/R)^R (R<=H/2), whose logarithm is o(log Q). R=0 is immediate. Thus every polynomial-height scheme covering a fixed positive fraction using these six fixed rails must permit **Omega(log Q) odd departures** along its covering sequence (otherwise a subsequence would have R/log Q ->0). This does not restrict arbitrary convergent starts with unbounded odd depth nor prove Collatz.

## Exact residue replay

```js
const S=[1,5,11,13,23,31], r=3,L=18, M=7*27, bins=Array(7).fill(0);
for(const s of S){
 function rec(y,m,j){
  if(j===r){bins[y%7]++;return}
  let z=y;
  for(let k=1;k<=L;k++){
   z=2*z%m;
   if(z%3===1)rec((z-1)/3,m/3,j+1)
  }
 }
 rec(s%M,M,0)
}
if(String(bins)!=="288,288,216,288,288,288,288")throw Error(bins);
```

## Archive connections

- [Height-adaptive inverse fibers](https://github.com/eliottcassidy2000/math/commit/a00e92698bda7211663e12cc0954e5331f64ddc2) use distinct orbit endpoints rather than random valuations; here uniqueness of the inverse word is the corresponding mark.
- [Exact composition entropy](https://github.com/eliottcassidy2000/math/commit/6c835029e07a0191c5cb21007db591705c90c1c1) controls the rounding count by binomial entropy; here that same count yields the necessary logarithmic repair depth.
- [Inverse-height Mellin register](https://github.com/eliottcassidy2000/math/commit/1dd714eaf48755c91068c5765c07fd8876daf234) separates height and dyadic phase in a random model; the seventh lane here keeps the exact arithmetic phase and literal physical-height coordinate.
- [Honeycomb dimer compiler](https://github.com/eliottcassidy2000/abstract-structures/commit/b6d37d5b614c39f55d916af1624b27bd735eb24d) embeds the tree with separately charged wire length; a small graph-depth bound alone cannot certify small integer height here.
