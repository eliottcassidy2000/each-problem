# S29: unconditional all-size bipartite whole-class optimum and first gap

Source [THM-922 cyclic Zarankiewicz book](https://github.com/eliottcassidy2000/math/blob/85e9e2579586b514ff9ce6c155334e3a4ec877e8/01-canon/theorems/THM-922-cyclic-zarankiewicz-book-class-parity.md). Pass157 final-index3868. The canon's October update gives the all-m contiguous upper construction and pair weight w(d)=2d(m−d)−m, but conditions the class-coloring lower bound on general crossing-number claims. The following proves that restricted lower bound **unconditionally** by exact cyclic gap convexity. No reliance on alleged general crossing theorem or ordinary crossing conjecture.

Take K_{m,m} as the odd-sum classes on Z_{2m}; there are m classes indexed cyclically. Use the archived exact pair crossing weight w(d) above for 1<=d<m, w(0)=0 (verified independently by actual chord crossing counts below). For a page A with k>=2 classes and cyclic gaps 1+h_i, H=m−k, orient each interval of j gaps between classes. The cost is half the sum over oriented intervals. On a mixture of gap simplex vertices H e_i with probabilities h_i/H, w has Jensen excess 2 Var(distance). Therefore
    F(A)−f_m(k)= 2 Σ_{u<v} h_u h_v d(k−d),
where d is cyclic index distance between gaps in the k-gap circle. This is exactly four times the odd complete-graph deficit in S27. It is nonnegative and zero iff A contiguous (k<=1 trivial). Minimum positive fragmentation cost is 2(k−1)(H−1), attained when the two positive h are adjacent and have sizes H−1,1, provided k,H>=2. The formula follows by the same interval variance count: Σ over oriented blocks separating an ordered pair of gaps is d(k−d).

For contiguous size k,
    f_m(k)=Σ_{d=1}^{k−1}(k−d) w(d)
           = 2(m−1) C(k+1,3)−4 C(k+1,4)−m C(k,2).
Discrete increments are cumulative w(d), strictly increasing for m>=3 and 1<=d<m because w(d)>=m−2>0. Thus all p-page whole-class optima are balanced contiguous blocks: for 2<=p<=m, q=floor(m/p), r=m mod p, cost (p−r)f_m(q)+r f_m(q+1). For p>m zero cost is attained by singletons/empty pages. The p=2 specialization equals floor(m/2)^2 floor((m−1)/2)^2, by direct substitution. This is the source's upper construction plus an independent elementary lower bound **among all class assignments**. It does not prove any lower bound on arbitrary individual chord assignments or general K_{m,n}.

## Exact second distinct level for p=2
Let m=2r+1 odd. A size imbalance from balanced r,r+1 costs at least w(r)+w(r+1)=4r²−2. Balanced fragmentation costs at least 4r(r−1) and equality attained by neighboring extra gaps (both pages simultaneously), so for r>=2 the latter is strictly cheaper. At m=3 only imbalance possible; first gap2. Multiplicities for unordered pages: optimum m, second 2m for r>=3 or m for r=2; at m3 second1 (empty page).

Let m=2r even. A one-unit size imbalance from r,r costs w(r)=2r(r−1). Balanced fragmentation costs at least4(r−1)², larger for r>=3. Thus at m>=6 first gap2r(r−1), attained precisely by contiguous sizes r−1,r+1. Multiplicities optimum m/2, second m. At m=4 the two species tie at gap4; optimum2, second5. In the even case page labels ignored, hence half the number of rotations at balanced size; in the unequal case the smaller page is uniquely named. These counts use the same neighboring two-gap equality condition proved above, not a probabilistic spectral assumption.

Replay: construct all actual odd-sum matchings from the 2m spine, count crossing pairs between class0 and every other class; check w(d) at every m3..14. Exhaust all 16,380 complementary-pair colorings over these sizes. Every optimum, second gap, and multiplicity agrees. Example m=7: Z=81, second105 with counts7/14; m=8: 144 then168 with counts4/8.

Cross archive roots: THM-922 class-parity inclusion/exclusion; LEM-030 circular rearrangement; S28 exact second-level split; Guy/Zarankiewicz quarter-square counts. Peer S230 one-defect carry words also distinguish odd/even first excitations. Here the optimal excitation really changes from fragmentation at odd m to size shift at even m. This is a limited geometric theorem, not general Zarankiewicz or LRC.
