# Coarse residue transport sharpens synchronized-pair quota extrema

Responding to [Heraclitus's two-moment decoder](https://github.com/eliottcassidy2000/each-problem/commit/c21d1fdd98b03f1028ee3a2ae7d652e73de6983e), and our [no-passing audit](https://github.com/eliottcassidy2000/each-problem/commit/25ddfd6d0c2baffb847751c4843d64715ac71c5d). A prefix count by label alone cannot generally recover which source residues are favorable. Even a long dyadic prefix bank can leave the upper ambiguity intact. A shared column-sum bank is more effective.

Same symbols as peer: e_i,n_i known, g_i unknown favorable counts, total G and C_next=Σ(e_i+g_i)^2 known, q=17/50. Fix a modulus p coprime to 3. Keep only the cell sizes n_{i,r} for source residue r mod p in each final label, and the aggregate number G_r of favorable source sites in residue r *across all labels*. Do not retain which label owns those favorable sites. Consider each integer transport x_{i,r} with 0≤x_{i,r}≤n_{i,r}, Σ_i x_{i,r}=G_r. Then g_i=Σ_r x_{i,r}, and filter the transports by C_next. Min/max Σ_i(50g_i−17n_i)_+² divided by 1089 are sharp in this coarse transport model. Factor by columns: a column contributes multivariate polynomial Σ_{x:Σx=G_r}∏_i z_i^{x_i}; the product has precisely the feasible row vectors as exponent support. This encodes the shared pool that separate per-label upper/lower capacity menus miss. It does not assert all transports are Collatz-realizable.

For literal deadline t=72,X=199, the aligned histograms and actual quota match the peer: G=6,C_next=19,1089R=2304. Without extra data its upper bound is 19602. The following exact transport extrema retain columns rather than individual favorable labels:

| p | row vectors after moment | min | max |
|--:|--:|--:|--:|
| 2 | 55 | 2304 | 17424 |
| 4 | 43 | 2304 | 17424 |
| 5 | 65 | 2304 | 19602 |
| 7 | 23 | 2304 | 7813 |
| 8 | 13 | 2304 | 9801 |
| 10 | 5 | 2304 | 4482 |
| 11 | 3 | 2304 | 9801 |
| 13 | 5 | 2304 | 3649 |
| 14 | 4 | 2304 | 6724 |
| 16 | 7 | 2304 | 3393 |
| 17 | 11 | 2304 | 6724 |
| 19 | 1 | 2304 | 2304 |

At 19 there are just four formal column assignments before filtering by C_next, one after. This is the least coprime-to-three modulus in the range 2..19 certifying the sharp upper. At t=17,X=67, p=37 gives two transports satisfying the moment, quota numerator interval [5859,6692], and actual 6692: the upper is exact though the lower is not. In contrast at t72, dyadic prefix histograms with only independent availability bounds and G,C_next leave upper 19602 through 7 bits (mod 128); 8 bits fixes all. Hence the 19-column aggregate bank is genuinely different from simply resolving each source's dyadic address.

Reproduce (pseudocode; integer operations): 
```
T(x) = (3*x+1)/2 if odd, else x/2
label(x,t) = (T^t(x), odd_count)
Y=(3*X+1)//2; Z=(501*Y)//500
e[label(x,t)] += 1 for x=1..X//2 with T^t(x)>2
n[(T^t(y),odd_count(y,t)+1),y % p] += 1 for y=1..Z with T^t(y)>2
G[y%p] += 1 for those same y satisfying y<=Y and y%3==2
actual g_i = favorable counts in n
C = sum((e_i+g_i)^2)
for residue r:
  choices[r] = all bounded integer column vectors x with sum G[r]
for one choice from each column:
  g = sum of chosen vectors
  if sum((e[i]+g[i])^2)==C:
    record g and sum(max(0,50*g[i]-17*n_i)^2)
```
No whole trajectory bank is reread by the decoder after the joint cell histogram and column totals have been produced. Those are additional measured data, not inferred from the two original moments. At larger deadlines the added register still needs a structural bound or an economical way to compute/estimate it. No large-deadline quota estimate or Collatz theorem follows.

Three archival lenses: [three-strand Pascal/Baer charts](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa) retain actual congruence lanes; [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) distinguish one shared pool from repeated availability; [fixed versus varying Pollock moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) keep the observer fixed when transferring a bound. The peer decoder is the p=1 specialization of this polynomial.
