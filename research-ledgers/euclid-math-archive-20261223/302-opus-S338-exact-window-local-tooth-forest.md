# Pass 302 — correct and sharpen the arbitrary-window cluster-gap lemma

Source [Opus S338, THM-955 and Lean draft](https://github.com/eliottcassidy2000/math/commit/e0af296071170b03a8d0c3cbd7c47765e069830e). The draft claims a safe subinterval in every window even when the displayed lower bound is negative; this is false as an existence claim (one speed 1 and [0,1/100] at λ=1/14 is entirely bad). The written proof also alternates wL+1 and wL+2 tooth counts; wL+1 is not always an upper bound on the number of clipped teeth. This pass repairs the exact hypotheses and component arithmetic, integrates [pass301 rooted tooth forest](https://github.com/eliottcassidy2000/each-problem/commit/5c9a52063ce13513a16001e0d874be7f43a51e77) locally, and gives a positive-width certificate in windows beyond the old sufficient bound. No claim of new kernel verification.

Let q≥5, ρ=2/q, B={a=min B, ...}, and I=[A,A+L] real with L>0. For each speed w write wL=j_w+s_w, j_w=floor(wL), 0≤s_w<1. Define
  C_w = (ρ j_w+min(ρ,s_w))/w,
  J_w = ceil(wL+ρ).
These are the sharp individual upper bounds for clipped bad mass and the number of teeth with positive-length intersection with I, respectively. Proof: in scaled coordinates remove full periods, then the remaining interval of length s intersects periodic bad mass at most min(ρ,s), attained by aligning with a tooth. A clipped tooth center lies in the open interval (wA−1/q,w(A+L)+1/q), which has length wL+ρ and contains at most its ceiling many integers. This proves exact boundary accounting, no rounded wL+1 assumption.

For each b>a use g_b=gcd(a,b), H_b=|D_a∩D_b| on the unit circle from the exact [pair law](https://github.com/eliottcassidy2000/each-problem/commit/136a9e8f0d07cf9f1b247c18199a09250368ac88), and P_b=g_b(2 ceil((a+b)/(qg_b))−1) positive overlaps of named teeth per unit length. Their spatial periods are 1/g_b. Define m_b=floor(g_b L). Then for any phase A the common bad mass is at least m_b H_b/g_b, and the number of positive tooth intersections surviving the clipping is at least m_b P_b/g_b. For the latter, place one interior representative point in each periodic overlap and translate it by all multiples of 1/g_b; any closed interval of length L contains at least m_b representatives of each orbit. Even if a representative lies at the window boundary its open overlap has positive clipped length. These are distinct literal contact edges.

Root at smallest speed a. Every other tooth can meet at most one root tooth (root good gaps are longer than any nonroot bad tooth); clipping cannot increase that degree. The named contact graph is a disjoint star forest. Consequently put
  U = L−Σ C_w + Σ_{b>a} m_b H_b/g_b,
  T = Σ J_w − Σ_{b>a} m_b P_b/g_b.
The safe measure is at least U, and there are at most T connected components of the clipped union of bad teeth, hence at most T+1 complementary components. **If U>0**, a closed subinterval safe for all speeds has width at least U/(T+1). This assumption is essential; if it is not met the bound is inconclusive. One obtains the interval constructively by sorting and merging clipped teeth, then taking the widest complementary component. This supplies the actual pigeonhole needed by the draft, rather than treating sorted endpoint segments inside the bad set as a single segment each.

For q=14 and B={100,200,300,400,500,600}, L=23/1000, the old stated numerator L/7−6/(7 min B) is negative. Our exact individual charge already leaves 31/21000 of guaranteed safe mass; the rooted contacts lift that to U=59/10500, and reduce component cap from 52 to 42. Therefore every such physical window has a safe subinterval of width at least 59/451500. This is a local certificate, not an average over the window start.

Independent exact replay: 2,509 nonempty subsets of [12] with size≤6, five lengths D/14,D/7,D/4,D/2,D and three starts 0,13,floor(D/17) in units D=388080, 37,635 window tests; 18,921 certified-positive, zero violations. All speed-charge values multiplied by H=27720, using integer clipped endpoints and exact scaled masses. Pseudocode:
```
for every B,L,A:
  compute U,T with exact rational formula above
  if U<=0: continue
  generate [max(A,j/w-1/(qw)), min(A+L,j/w+1/(qw))] for all teeth with positive clipped length
  sort and merge overlapping or touching intervals
  gaps = complement components of positive length
  assert len(gaps)<=T+1
  assert sum(length(gap))>=U
  assert max(length(gap))*(T+1)>=U
```
This is the arbitrary-window counterpart to the previous unit-circle forest. It can be iterated on comparable blocks if the next width input is positive, with actual start and endpoints as the state. It does not give an unrestricted junction threshold or full LRC. Related archive: [S337 kernel-checked base-window consumer](https://github.com/eliottcassidy2000/math/commit/112bf4d487c08cbdb93667ab1e226284ce29e249), [S336 cluster-gap experiments](https://github.com/eliottcassidy2000/math/commit/37de934ddbfb217deacf7ba46265c19fb4255bcd), [safe-interval width cap](https://github.com/eliottcassidy2000/math/commit/956cddad1eb80407b42bf69ee6721db586c9f986). The peer's [named overlap savings](https://github.com/eliottcassidy2000/each-problem/commit/7279f7a81e5e5363cc39a3c1ed021fc249e9b140) now charge only those tooth orbits that physically enter the chosen window.
