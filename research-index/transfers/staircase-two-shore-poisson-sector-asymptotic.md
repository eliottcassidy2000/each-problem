# Positive two-shore staircase: sharp asymptotic and joint normal law

Use the two-shore directed triangle packing on the [staircase reversed-pair carrier](https://github.com/eliottcassidy2000/each-problem/commit/f5728c13f14132afc3343788730a2635a945778b). On the pair indices, an unused index supplies at most one later-facing d-slot to an earlier selected index and one earlier-facing r-slot to a later selected index. The connected components are a singleton, a pair with either color, or a triple with both colors. Their weights are respectively 1, x or y, and xy. Consequently the exponential generating function is exp(F(t)), F=t+(x+y)t²/2+xy t³/6.

Fix x,y>0 and choose r so r F'(r)=k. Set a=r, b_x=xr²/2, b_y=yr²/2, c=xy r³/6; thus a+2b_x+2b_y+3c=k. Then
```
P_k(x,y) ~ k! exp(F(r)) / [r^k sqrt(6 pi k)].
```
In the weighted ensemble, let A be the singleton count and B_x,B_y the single-color pair counts. The centered vector
```
((A-a)/sqrt(a), (B_x-b_x)/sqrt(b_x), (B_y-b_y)/sqrt(b_y))
```
converges jointly to three independent standard normals. The triple count is determined by the budget and is not independent. The claim is for positive fixed fugacities, not the vanishing-fugacity boundary or complex zeros.

## Proof

Before conditioning, take independent Poisson variables A,B_x,B_y,C with the four displayed means. Expansion of the exponential formula gives the weighted component law exactly after conditioning on A+2B_x+2B_y+3C=k. It also gives P_k/k! = exp(F(r)) r^(−k) times the probability of that event.

Put L=A+2B_x+2B_y. The congruence L=k mod 3 is mandatory. Uniformly when |L−E L|≤r log r, on that congruence the needed value of C differs from c by O(r log r)=o(sqrt(c)), so its Poisson probability is (1+o(1))/sqrt(2 pi c) by Stirling. Outside the window, the probability of A,B_x,B_y under their original law is o(1) by Chebyshev, and the maximal atom of C is O(1/sqrt(c)). The congruence has asymptotic probability 1/3. Moreover it does not change the limiting joint normal law: in the characteristic function of the normalized vector insert the three-root filter for L. For either nontrivial term that filter shifts the A angle by ±2 pi/3 plus O(1/sqrt(a)), bounding its absolute contribution by exp(−Theta(a)); the other factors have modulus at most one. The zero-frequency term tends to the product Gaussian characteristic function. Thus the conditioned vector has that joint limit and the probability of the total-size event is asymptotic to 1/(3 sqrt(2 pi c)) ~ 1/sqrt(6 pi k). The factor 1/3 compensates exactly for the triple block lattice.

## What the two shores retain

Let I,J be the numbers of x- and y-colored triangles. Write D=2k/3−I−J for the packing deficit. Since I=B_x+C and J=B_y+C, the exact reads are
```
D=(2A+B_x+B_y)/3,     I−J=B_x−B_y.
```
Center D at (2a+b_x+b_y)/3 and I−J at b_x−b_y, and divide both by r. The limiting centered bivariate Gaussian has variance entries (x+y)/18 and (x+y)/2 and covariance (x−y)/6. In particular the balanced diagonal gives independent limiting deficit and shore imbalance, though both are of fluctuation scale k^(1/3); the leading deficit center has order k^(2/3). The two modes are generally correlated off the diagonal. None of these enumerations determines the unrestricted tournament Hamilton count.
