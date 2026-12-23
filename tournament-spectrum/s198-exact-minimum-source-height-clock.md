# Sharp all-depth minimum U for the physical three-letter source grammar (S198 extension)

Source [S198 bilinear descent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/bilinear-descent/PROOF.md) gives positive 4-coordinate matrices on y=(a,f,e,p), seed b=(0,0,0,1)^T, and U=(1,1,2,2)y. Its two-letter uniform bound yields logarithmic word length. Here compute the exact lower envelope of all physical word heights at each length.

Let row u=(1,1,2,2), and define the set of rows R_k={u G_w: |w|=k}, where G_w ranges over the three matrix products (reversing order of reading enumerates the same set). Componentwise prune any row dominated by another smaller row. Every matrix is nonnegative, so pruning commutes with the next row multiplication: every discarded row has an active smaller row whose children dominate its children. Finite minima therefore exactly determine all lengths after the first recurrence.

The matrices in source coordinate order are
O=((1,0,1,0),(1,2,1,2),(0,0,0,0),(0,0,1,1)),
Z=((2,1,1,1),(0,1,0,0),(0,0,1,1),(0,0,0,0)),
J=((0,1,0,1),(0,0,0,0),(1,0,1,1),(0,0,1,0)).
Exact Pareto fronts:
k1: (2,2,3,3),(2,1,4,3).
k2: (4,4,5,5),(3,2,6,5).
k3: (5,4,10,9),(6,5,9,9),(6,3,11,9).
k4: (10,9,15,15),(10,5,19,15),(9,6,18,15).
k5: (20,19,25,25),(15,10,30,25),(18,15,27,27),(18,9,33,27).
k6: (25,20,50,45),(30,25,45,45),(30,15,55,45),(27,18,54,45).
k7: exactly 5 times the k4 front.

Reproduce each line by multiplying previous rows by O,Z,J and deleting duplicates/componentwise dominated rows. The k7 identity propagates forever because multiplication and dominance commute with positive scaling. Thus all fronts for k>=4 repeat at period3 with factor5. This is an exact finite certificate of a universal lower-envelope recursion, not an extrapolation from random words. Every retained minimal row is an actual row product because no new rows are introduced by pruning.

Taking the p coordinate (evaluation at the physical seed) yields the exact minimum physical U at length k:
    k=0:2;
    k=3q, q>=1: 9*5^(q−1);
    k=3q+1:3*5^q;
    k=3q+2:5^(q+1).
The sequence begins 2,3,5,9,15,25,45,75,125,225,375,625. Thus the sharp worst-case exponential height base is 5^(1/3)≈1.709976. In particular every physical source with U<=B has a word of length at most 3 log_5 B+O(1), and **every** word representing it obeys that bound. This improves the earlier 2 log_2 B+O(1) certificate. The upper witness is an actual word from the Pareto front, not only a formal vector in the relaxed cone.

Consequently the total number of physical response vectors through U<=B is O(B^(log_5 27)), counting words as an upper bound on distinct responses. The exponent is about2.0478; collisions can lower the actual exponent. S199 physical midpoint matching and S200 bounded equation compiler may immediately use this improved finite source-word height cutoff.

S153 twin-tower matching exponential base, S160 length-gap law, and S182 persistent-clone geometric mode obstruction meet this minimum-pressure recurrence. The peer's sharp periodic rank/word pressure corrections suggest precisely retaining a Pareto front rather than choosing a single greedy letter. No all-target coverage follows.
