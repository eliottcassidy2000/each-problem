# Exact optimal two-type potential at inverse depth fourteen

For the positive shortcut T(x)=x/2 if x is even and (3x+1)/2 if odd, keep only preimages prime to 3. A type is the residue 1 or 2 mod 3. For depth fourteen the best weighted bound among all positive two-type potentials is
```
L=(85+5 sqrt(321))/2,     lambda=L^(1/14)=1.376070678924…
w_1=1, w_2=(15+5 sqrt(321))/78.
```
This strengthens the depth-thirteen weighted growth test. It is not an optimal asymptotic inverse-growth claim.

For unit root m let U_k(m),V_k(m) count inverse words of depth k ending in residues 1 and 2. Start at (1,0),(0,1),(0,0) on the three residues, respectively. Use the recurrence adding the vector at 2m and, when m≡2 mod 3, the vector at (2m−1)/3. Nonunit roots give zero in this unit counting recurrence since they only admit even preimages, also nonunits. Computing on m modulo 3^(k+1) gives an upper bound for the positive inverse graph, since dropping positivity cannot remove any branch and residues suffice for all unit tests.

The exact maximum of U+ w_2 V is 35+39w_2 on type 1 and 50+50w_2 on type 2 at depth fourteen. Both count vectors occur in the residue bank. These linear forms are the two rows of [[35,39],[50,50]], whose Perron eigenvector is the asserted w and eigenvalue L. Hence both weighted normalized maxima are L. Conversely any positive w must majorize both normalized row values, and their maximum is at least L (multiply by a positive left Perron eigenvector). Thus the weight is optimal for this exact finite-depth two-residue relaxation. Iterating blocks and allowing the finitely many depths below fourteen proves O(lambda^D) unit preimages at depth D. A path that enters the nonunit shore can only continue backwards by doubling, so layer counts for all sites add at most a geometric sum of preceding unit layers, plus a possible all-even chain.

Exact check: 14,348,907 addresses, of which 9,565,938 unit roots. There were 27 and 33 equality residues by type; example addresses 14,243,035 and 14,137,163 respectively. For a vector (u,v) and proposed maximizer (x,y) compare the integer radicals C+D sqrt(321), where C=78(x−u)+15(y−v), D=5(y−v). If C,D have opposite signs compare C² and 321D² with the appropriate sign; no floating-point choice is needed.

For an antichain of W starts meeting one target within a shortcut delay D, pad each start backwards with even preimages to exact depth D. Two padded starts cannot coincide, since their common forward path would order the original starts. Thus D≥log(W)/log(lambda)−O(1). This does not establish the existence of a common target or convergence.
