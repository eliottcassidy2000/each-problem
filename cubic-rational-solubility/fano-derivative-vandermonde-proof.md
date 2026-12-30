# The Fano derivative determinant vanishes by excess Vandermonde divisibility

This replaces the 6,777-coefficient replay in the [universal rational quartic](https://github.com/eliottcassidy2000/each-problem/commit/e969340148d3b7037a2d1b60719053db8577ba23) with a short algebraic proof.

Use the line triples 012,034,056,135,146,236,245. As before M_{Li}=prod_{K containing i,K != L}(alpha_L-alpha_K) on incidences. Its determinant is a homogeneous polynomial of degree 14 in seven variables.

The Fano automorphism group is transitive on pairs of distinct lines. Consequently it suffices to show that det M vanishes when alpha_0=alpha_1=a; write the other five parameters b,c,d,e,f. The column for point 0 has only its row-2 entry potentially nonzero, so remove that row and column in the determinant expansion. Work on the dense open set where all remaining differences are nonzero. Write A=a-c, B=a-d, C=a-e, D=a-f, T=a-b. In the resulting six-by-six homogeneous system, solve its first two constraints by setting
```
d1=x/(AB), d2=-x/(CD)   # first row (a-c)(a-d) d1+(a-e)(a-f)d2
d3=y/(AC), d4=-y/(BD)   # second row
```
Here the correct pairing is obtained from the literal line triples: column 1 is on rows 0,3,4; column 2 on 0,5,6; column 3 on 1,3,5; column 4 on 1,4,6. The four remaining rows, in order 3,4,5,6, become
```
-x(c-d)/B-y(c-e)/C+z(c-b)(c-f)=0
-x(d-c)/A+y(d-f)/D+w(d-b)(d-e)=0
 x(e-f)/D-y(e-c)/A+w(e-b)(e-d)=0
 x(f-e)/C+y(f-d)/B+z(f-b)(f-c)=0.
```
In the displayed substitution, d1=x/((a-c)(a-d))=x/(AB), d2=-x/((a-e)(a-f))=-x/(CD), d3=y/((a-c)(a-e))=y/(AC), d4=-y/((a-d)(a-f))=-y/(BD), and d5=z,d6=w. Eliminate z between rows 3 and 6, and w between rows 4 and 5. Multiplying the resulting first and second two-variable equations by BC and AD respectively, their coefficient pairs are (X,Y) and (-X,-Y), where
```
X=(BD-AC)T + ABC+ACD-ABD-BCD
Y=(CD-AB)T + ABC+ABD-BCD-ACD.
```
Thus the two equations are dependent and have a nonzero (x,y) solution; z,w are then determined. The six-by-six determinant vanishes identically on the collision hyperplane, not only at generic collision values, since it is polynomial.

By Fano pair transitivity every linear form alpha_i-alpha_j divides det M. Their product is the Vandermonde, of degree 21. As det M has degree at most 14, it must vanish identically. This is the conceptual source of the cancellation: the incidence structure provides one residual relation at every pair collision, seven degrees more divisibility than the determinant's entire degree budget.

The nonzero-minor witness and bounded grid in the previous note still supply the generic rank-six assertion. The universal rational quartic follows exactly as there. No change to scope of the primitive-recursive cubic-solubility theorem: Gauss's Hermite decoder is stronger for paired degree fourteen; general smooth cubics remain open.