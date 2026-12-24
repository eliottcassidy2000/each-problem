# Pass 255 — three consecutive moments already force a live multiplier

Source final-index3966, July17 death-star S39 [THM-945](https://github.com/eliottcassidy2000/math/commit/556edd856fe607210f330b55a12d57e4be9f7ddb). Its B5 certificate on depth <=6 and moment wall for S1,S2,S4 are correct within their stated observation bank. The key distinction: the goal is the actual live mass, not positivity of the truncated B5 surrogate. A cubic polynomial directly lower-bounds live mass on the entire range.

Let C be failure coverage, integer 0..n, and S_k total binomial moments over the multiplier set (S0 its size). For every nonnegative integer c,
1[c=0] >= (1-c)(3-c)(4-c)/12 = 1-c+(5/6)binom(c,2)-(1/2)binom(c,3).
For c=0 equality; for c=1,3,4 zero; c=2 is negative; for c>=5 three negative factors make it negative. No coverage cap.
Therefore
**12 live >= 12 S0 - 12 S1 + 10 S2 - 6 S3.**

At the equidistributed moments S_k/S0=binom(n,k)p^k, take n=2h-1 and p=1/h=2/(n+1). The lower bound for normalized live count becomes (n-1)^2/(n+1)^3. For Lonely Runner order 14, n=13, this equals 18/343. In deviation notation D_k=S_k-S0 binom(13,k)/7^k:
live >= (18/343) S0 - D1 +(5/6)D2 -(1/2)D3.
Thus if the one-sided error D3 < (36/343) S0 - 2D1 + (5/3)D2, a live point follows directly WITHOUT S4/S5 estimates or a depth cap. The previous pair law makes D2 explicit in any named board and denominator, but no uniform condition on D3 is asserted.

## Optimality of the cubic certificate for every odd n>=5

The binomial moment totals of orders 0,1,2,3 at p=2/(n+1) are exactly matched by a legal distribution supported at 0,1,3,4 with weights (common denominator 3(n+1)^3):
- w0 numerator 3(n-1)^2;
- w1 numerator 2n(n²+11);
- w3 numerator 12n(n-1);
- w4 numerator n(n-1)(n-5).
All are nonnegative for n>=5, sum to the denominator, and direct substitution matches the moments. The polynomial is tight at every support site. At n13 the weights are (18,195,78,52)/343. Hence the lower bound is EXACT among all histograms with these three equidistributed moments, not merely a certificate found by a scan.

The first two alone do not force live: at the same parameters a distribution on {1,2,4} with w2=2(n-1)/(n+1)^2, w4=(n-1)^2/[3(n+1)^2], w1=1-w2-w4 matches S1,S2 with no mass at zero. Thus three consecutive moments are both sufficient and necessary in this moment model (n>=5). It is NOT claimed that the adversarial histograms are realized by runner speeds.

## Fourth-order strengthening

For every n>=7 and 0<=c<=n,
1[c=0] >= (c-1)(c-3)(c-4)(c-n)/(12n)
= 1-c+[(5n+2)/(6n)] binom(c,2) -[(n+2)/(2n)]binom(c,3)+(2/n)binom(c,4).
This is nonpositive at all positive integer sites, with equality at 1,3,4,n. At p=2/(n+1) the expected lower bound is
(5n³-17n²+43n-31)/(3(n+1)^4).
A distribution on 0,1,3,4,n with the following weights attains it:
w0 as above;
w1=2n(n-1)(n²+23)/[3(n+1)^4];
w3=16n(n-1)²(n-2)/[3(n-3)(n+1)^4];
w4=n(n-1)²(n-2)(n-7)/[3(n-4)(n+1)^4];
wn=8(n²-6n+17)/[(n-3)(n-4)(n+1)^4].
These follow from the Lagrange degree-four polynomials at the five support points against binomial moments; nonnegativity at n>=7 is immediate. At n=13 the weights are (180/2401,1248/2401,3432/12005,286/2401,3/12005), and min live=180/2401. In contrast, the optimal B5 expectation at those SAME moments on 0..13 is -1476/12005 (same witness, exact pointwise lower polynomial coefficients (1,-1,19/30,1/10,-6/5) in orders 0..4). Thus requiring B5>0 discards a genuine moment-only proof route to live existence.

## Exact S39 capped comparison

At C<=6, adding S3 to the archived S1,S2,S4 bank yields optimal B5 minimum 981/12005 (equidistributed). Witness on (0,1,3,4,6) with weights (243/2401,5421/12005,1014/2401,13/2401,234/12005). The dual polynomial coefficients (1,-1,13/15,-3/5,1/5) in orders 0..4 are <=B5(c) at the seven capped sites and tight at the witness. Adding S5 or S6 instead is also enough on that cap (711/33614 or 4419/117649), but no single extra moment among orders 3,5,..,13 makes the unrestricted B5 minimum positive. The live objective avoids that barrier.

## Replay

The exact rational basic-support enumeration tested all supports of appropriate size for each added moment on caps 6 and 13 and verified primal moments and dual pointwise inequalities. General formulas checked by expansion of the displayed polynomials. No new Lean verification claimed.

Transfer: [all-ratio pair kernel](https://github.com/eliottcassidy2000/each-problem/commit/39f08e7557bd37a47dbcd89a5c0ec78cb6cd87d8) gives most of the new cubic observable directly; [triangular ratio budget](https://github.com/eliottcassidy2000/each-problem/commit/b002ef6bcf39588411fee6f5d357e8dc86117be2) constrains several positive pair classes. Pairwise association alone cannot infer the actual triple moment; the [full association AP certificate](https://github.com/eliottcassidy2000/each-problem/commit/e77b165eb2e9b1e830c317dd4ed63209a514a50b) is a different finite-support assertion. No full LRC proof.
