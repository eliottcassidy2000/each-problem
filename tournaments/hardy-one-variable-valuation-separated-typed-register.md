# One-variable valuation-separated typed register

Archive [S33](https://github.com/eliottcassidy2000/math/commit/395f246e397971b0c310dfa75b069ce6da447ef7) introduces G_T(t,x)=Σ a_{s,p}x^p A_{n−2s}(t)(t−1)^{2s}, where a counts disjoint odd-cycle packs with total defect 2s and p components; a_{0,0}=1. Feasible nonempty types have 1≤p≤s and 2s+p≤n.

Put m=floor((n−1)/2), z=(t−1)^2/t, and divide by t^m (and by 1+t for even n). Each term becomes a_{s,p}x^p z^s R_{n−2s}(z), where R is the ordinary Eulerian reciprocal reduction and R_{n−2s}(0)=(n−2s)! for odd n, half that for even n. This follows from palindromicity and A_j(1)=j!.

Set x=z^q. If q≥max(1,m−1), the initial degree s+qp of every nonempty type is distinct. Indeed for fixed p, the s interval is [p,floor((n−p)/2)]; between consecutive p values the next shortest valuation exceeds the preceding longest precisely if q>floor((n−p)/2)−p−1, whose maximum is m−2 at p=1. Therefore subtract the known empty term, read the lowest surviving coefficient, divide by its nonzero factorial, subtract that column, and repeat. A single univariate specialization recovers the full (s,p) tensor, integrally on realized inputs. This is a triangular valuation decoder, not merely generic interpolation.

For n≥7 the bound on q is sharp **for this valuation-separation strategy**: for each 1≤q≤m−2, the types (s,p)=(q+2,1) and (2,2) collide at degree 2+2q. Both are feasible. The collision need not imply the entire specialized polynomials are dependent. Even n=6 is the first p=2 case; q=1 suffices.

The specialization retains total number of odd cycles as well as total defect, so it removes the old 5-cycle versus two triangles ambiguity, but not differences between packs with the same (s,p). Keeping every cycle length would require additional variables. Related: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) and [marked sixth-deck obstruction](https://github.com/eliottcassidy2000/each-problem/commit/5e6d6fb2573d0f5dd14a74b8f77dc19affee540c).

Finite replay: 233378 separation and sharpness checks through n=200, all pass.
