# HN ordered reading 12: exact antipodal sector eligibility and imbalance

## Source receipt and scope

Read the owner PDF with verified SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75, pp64--72: full §12 Crowns and sectors including pointing, exceptional weak colors, crown cycle, seams by annular crossings and Hausdorff limits, sector selection, seam pinning and local finiteness, sector perturbation and elimination of triple blockers; inspected Fig.8 on p69. Page72 begins §13. Pinned [crowns source](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/crowns.tex).

Theorem 12.4 supplies a positive cyclic partition of directions into m=4 or 5 sectors, each in a through hull of width <pi. In a near contact, the entire sector has nonnegative projection on the contact direction; for far the reverse holds. Corollary12.5 gives a stronger actual seam pinning condition. The following is an exact angular *eligibility* law using only the sector partition, not a claim that all eligible contacts occur or that angle averaging alone proves the perturbation theorem. The actual source later eliminates all triple blockers. This complements the [peer common-width optimizer](https://github.com/eliottcassidy2000/each-problem/commit/68a9c776b53a752c2a7a5ece3f1f9455b2e379bf), since width alone does not determine full angular sign balance.

## 1. Exact half-circle counts for every m

Let b_0,...,b_(m-1) be consecutive boundary directions around a circle and let w_i=b_(i+1)-b_i in cyclic lifts, 0<w_i<pi, sum 2pi. Let theta be a uniform direction representing the first of the two perpendicular poles of a prospective contact. The two signed open semicircles run from theta to theta+pi and back. Ignore the finite exceptional set where a pole is a sector boundary. The two poles belong to different sectors by w_i<pi. Define K(theta)=number of boundaries in (theta,theta+pi). There are exactly

    N_+(theta)=K(theta)-1,
    N_-(theta)=m-K(theta)-1

whole sectors contained in the two signed semicircles, and exactly two ineligible sectors straddling the poles. In particular N_++N_-=m-2 identically and N_+-N_-=2K-m. The near/far sign of any actual sector contact in this direction must belong to this eligibility list (which can be larger than the real contact list).

Let d_ij be the shorter circular distance between boundaries b_i,b_j. The exact squared imbalance averaged over uniform theta is

    E[(N_+-N_-)^2] = m^2 - (4/pi) sum_(i<j) d_ij.

Proof: each boundary lies in the moving open semicircle with probability 1/2; two fixed boundaries are in it jointly with probability (pi-d_ij)/(2pi). Thus the centered indicator covariance is 1/4-d_ij/(2pi). Expanding 4 Var K gives the identity. This is an endpoint-pair sum, not an average of sector widths alone.

It gives a sharp distance-sum upper bound sum d_ij <= pi*(m^2-(m mod2))/4 because the integer imbalance has parity m. Equality characterization:
- Even m=2k: minimum imbalance energy zero iff the boundary set is antipodally invariant, equivalently w_(i+k)=w_i for every i. Indeed K=k a.e. iff no isolated uncanceled jump can occur. Its only jumps are +1/-1 as theta or theta+pi crosses a boundary; because all boundaries distinct, cancellation at every jump is equivalent to antipodal pairing. The converse follows immediately.
- Odd m=2k+1: minimum energy one iff every cyclic sum of k consecutive widths is <=pi. To prove this, failure of the width condition means the complementary k+1 consecutive widths sum to <pi. They enclose k+2 boundaries within some open semicircle, giving K>=k+2 on a positive interval. Conversely any such K implies some k+1 consecutive widths sum <pi and hence a complementary violation. The opposite extreme K<=k-1 is equivalent by reflection theta->theta+pi. Thus the stated condition is exactly K in {k,k+1} a.e. Equality cases include uniform widths and, for odd m, a whole polytope of unequal widths.

The lower energy bound is sharp within abstract cyclic partitions of widths <pi, without requiring a physical crown for every such partition.

## 2. Exact four- and five-crown imbalance mass

For m=4 or 5 the only way to have less than optimally balanced eligibility is for the two perpendicular poles to fall in ADJACENT sectors. Otherwise the two arcs between the poles have one whole sector each for m=4, or one and two for m=5. If the poles fall in adjacent sectors, one semicircle contains no whole sector and the other contains all m-2.

For consecutive sectors I_i,I_(i+1) the length of the set of theta in I_i whose antipode lies in I_(i+1) equals

    (w_i+w_(i+1)-pi)_+.

Both widths are less than pi, so the sole possible overlap after shifting I_(i+1) by -pi is between its shifted right endpoint and the left endpoint of I_i. This computes the length. The two possible orders give twice that measure, and distinct adjacent pairs' events are disjoint except at endpoints. Thus define

    P = (1/pi) sum_i (w_i+w_(i+1)-pi)_+.

This is exactly the probability of maximal sign imbalance. At four the distribution of (N_+,N_-) is (1,1) with mass 1-P and (2,0),(0,2) with mass P/2 each; the energy is 4P. At five it is (2,1),(1,2) with mass (1-P)/2 each and (3,0),(0,3) with mass P/2 each; energy is 1+8P. Reflection exchanges the two labels, making the probabilities equal. In particular a hypothetical triple blocker of both signs in §12.5 is restricted to the mixed-sign region of measure 1-P; the majority pair there is consecutive, as follows directly from contiguous sectors on each half-circle. This is a necessary angular bound only.

Four-crown simplification: put a=w_0-w_2,b=w_1-w_3. Opposite adjacent sums are complements around 2pi, so

    pi P = |w_0+w_1-pi|+|w_1+w_2-pi|
         = (|a+b|+|b-a|)/2 = max(|a|,|b|).

This is an EXACT antipodal-asymmetry tariff, not merely a bound; it vanishes precisely at opposite equal sector widths. Five-crown P=0 is the inequality polytope w_i+w_(i+1)<=pi at all five marked boundaries, not a requirement of regularly spaced sectors. The even-to-odd difference is literal: the four-dimensional eligibility always has one near and one far in its perfectly balanced case, while the five-dimensional one must have a majority of one sign.

For each individual pair of pole sectors (whether adjacent or not), the complete marked angular mass is given by interval intersection |I_i intersect (I_j-pi)|/(2pi) on the circle. This also records the exact potential majority pair, rather than collapsing all mixed-sign directions into one scalar.

## 3. Integer angle-cell controls

Exhausted grids where pi has N equal units, N=3..14. Enumerated all positive ordered m-tuples of widths summing 2N, with each <N. Using theta at each half-integer cell center computes the exact uniform angular law, since every boundary or shifted boundary is an integer grid point. Counted K by literal membership tests, computed pair distances and checked:
- exact adjacent pole imbalance counts 2 sum_i (w_i+w_(i+1)-N)_+ in the 2N cells;
- exact integer squared imbalance sum 2N*m^2-8 sum d_ij;
- four-crown equality iff w_0=w_2 and w_1=w_3;
- five-crown equality iff max adjacent sum<=N.

All 5,550 four-sector and 38,857 five-sector banks passed (1,082,532 cell checks); 5,460 and 30,030 respectively have nonzero imbalance mass. Proof is continuous and independent of the mesh. Minimal replay:

    for N in range(3,15):
      for m in (4,5):
        for cuts in combinations(range(1,2*N),m-1):
          b=(0,)+cuts
          w=[(b[(i+1)%m]-b[i])%(2*N) for i in range(m)]
          if max(w)>=N: continue
          K=[sum(0<(2*v-q)%(4*N)<2*N for v in b)
             for q in range(1,4*N,2)]
          bad=sum(abs(2*k-m)>m%2 for k in K)
          assert bad==2*sum(max(0,w[i]+w[(i+1)%m]-N) for i in range(m))
          ds=sum(min((v-u)%(2*N),(u-v)%(2*N)) for u,v in combinations(b,2))
          assert sum((2*k-m)**2 for k in K)==2*N*m*m-8*ds

## 4. Relation to prior research

- [Even-half two-batch semicircle law](https://github.com/eliottcassidy2000/math/commit/c3ba51a6bda879418f7a67402bc00a46faf4ac3c) and [odd-half opening law](https://github.com/eliottcassidy2000/math/commit/986e742398a02ccfd95806403f8ff80f84cb7d16) suggest separating the even exact-pairing condition from the odd inequality polytope.
- [Exact antipodal index loss for moving-label cubes](https://github.com/eliottcassidy2000/math/commit/01a8ae2d9bc4dd1af7c04ced0915748106e67239) retains the antipodal mark rather than only averaging.
- The actual §12 selected boundaries are in adjacent through-hull intersections. A narrow sector improves pointing certainty but does not alone control the global imbalance. The former [sector common-width optimizer](https://github.com/eliottcassidy2000/each-problem/commit/68a9c776b53a752c2a7a5ece3f1f9455b2e379bf) can in principle be combined with this exact piecewise-linear P to optimize both criteria.

Next: optimize P over the actual allowed overlap intervals of Fig.8 with a positive minimum sector width, test whether the odd inequality polytope can always be reached for physical crowns, and distinguish that abstract interval feasibility from the existence of actual seam contacts. No full HN verification replay, no new Euclidean plane coloring theorem.
