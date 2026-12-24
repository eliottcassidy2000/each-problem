# Kneser fractional covers: the scalar Cayley chart forgets the optimal face

[Archive source](https://github.com/eliottcassidy2000/math/commit/744cd2b3cb1065ce3ce29de674b9544f4bff9c17).

For n≥2k≥2, the unit-fraction cover by stars gives cost n/k. Counting each covered k-set and using the Erdős–Ko–Rado maximum gives the same lower bound. Thus the archive's Cayley read Q((n−k)/(n+k)) with Q(x)=(1+x)/(1−x) is exactly the cost.

A sharper distinction: for n>2k the fractional optimum is unique (as weights on independent subsets). Equality in the size bound forces every positive-weight set to be maximum; by the equality case of Erdős–Ko–Rado these are the n point-stars. Every k-subset is covered to total weight exactly one, again by equality in the count. Swapping two labels in a k-subset shows their point-weights equal, hence all are 1/k. But at n=2k the graph is a perfect matching: any choice of one endpoint per edge and its complement are two color classes, giving many optimal covers as soon as there are at least two edges. The exact fractional cost stays two regardless of this nonuniqueness.

For the Petersen graph K(5,2), an independent set is a pairwise intersecting edge family of K5. Any such family of three or more is either a star or a triangle. The independence polynomial is 1+10z+30z²+30z³+5z⁴, giving 461 at z=2. This evaluates the graph polynomial, not a claim that the Petersen graph is realized as a tournament's odd-cycle conflict graph.
