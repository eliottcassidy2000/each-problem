# S229: exact heterogeneous carry grids and unbounded physical carry depth

**PROVED.** The bounded carry alphabet of the repeated single-block construction does not extend to all fixed finite menus. Two explicit physical blocks with opposite 3-adic slopes generate arbitrarily deep carries, in equal-sidecar strong tournaments. This is not an interval or prime-coverage theorem.

Primary roots: [S229 nearest-neighbor and fixed-block carries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session229_combined_constructions_20261109/overlap/PROOF.md), [pure-T dynamic repairs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session229_combined_constructions_20261109/dynamic/PROOF.md), [strict physical predecessor descent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session229_combined_constructions_20261109/inverse/PROOF.md). Peer connection: [Hardy's reflected ternary gain code](https://github.com/eliottcassidy2000/each-problem/commit/c3d6f97adc0077c38a7e16f68c953bb309925391), where the symmetric polynomial forces a zero collision; here physically heterogeneous slope directions instead permit an unbounded rational register.

## 1. Exact heterogeneous seam grid

Let B_i be nonempty ordered forward deletion blocks, indexed i=0,...,t-1. Write H_i,Q_i for Hamilton and two-bin counts, alpha_i for the root-starting two-bin mark count. The established full sidecar equation is

    U=d+sum_i alpha_i w_i,
    d=prod_i H_i,
    w_i=prod_(j<i) H_j * prod_(j>i) Q_j.

For two cut words let delta_i=alpha'_i-alpha_i. Equality of U is equivalent to the rational recurrence

    delta_i=H_i c_i-Q_i c_(i-1),    c_(-1)=c_(t-1)=0.         (1)

Indeed w_i H_i=w_(i+1) Q_(i+1), so this telescopes. Conversely the unique forward partial sum gives c_i=sum_(j<=i) delta_j w_j/(w_i H_i). For physical words |delta_i|<=Q_i-H_i. Using the equal-U suffix expression

    c_i=-sum_(j>i) delta_j * prod_(i<k<j)H_k / prod_(i<k<=j)Q_k

gives |c_i|<=1-prod_(j>i)(H_j/Q_j)<1 by telescoping. Thus raw carries remain strictly bounded in magnitude but may have arbitrarily deep denominators.

For an internal seam define

    B_i=w_i H_i,
    G_L=gcd(w_0,...,w_i),
    G_R=gcd(w_(i+1),...,w_(t-1)),
    m_i=B_i/lcm(G_L,G_R).

Both gcds divide B_i. Each partial sum is divisible by both gcds, so c_i lies in (1/m_i)Z, and hence for physical cut words the exact safe alphabet is the 2m_i-1 points strictly between -1 and 1. This grid is the smallest subgroup containing all raw seam values for *unconstrained signed integer letters*: Bezout on each side realizes the common lcm as a partial sum while cancelling it on the right. This does not by itself claim every grid point has a physical realization.

An exact heterogeneous finite-word equality automaton now follows by enumerating these grids, with a transition c -> c' iff H_i c'-Q_i c belongs to the actual local alpha-difference set. Each such difference is supplied by an actual pair of masks independently at that block; boundary zero ensures equal U. For a prescribed word or prescribed starting marks keep the corresponding restricted difference sets instead.

## 2. When is the algebraic grid uniformly finite?

For a prime p write a_i=v_p(w_i), b_i=v_p(B_i), h_i=v_p(H_i), q_i=v_p(Q_i). Then

    b_i=a_i+h_i=a_(i+1)+q_(i+1),
    b_i-b_(i-1)=h_i-q_i,
    v_p(m_i)=b_i-max(min_(j<=i)a_j,min_(j>i)a_j).             (2)

The denominator is precisely a two-sided valley depth, not the valuation of a single local gcd.

For any fixed finite menu, the grids have uniformly bounded denominators over all word lengths and placements **iff for each prime p all slopes h-q have the same weak sign** (zero allowed). If all slopes at p are nonnegative, b_j is nondecreasing and for every j>i, a_j=b_(j-1)-q_j>=b_i-max q. Hence v_p(m_i)<=max q. If all slopes nonpositive, use a_j=b_j-h_j on the left to obtain v_p(m_i)<=max h. Only finitely many primes occur, hence a uniform common denominator.

Conversely if two types have slopes +u and -v at a prime, concatenate r copies of the positive type and s copies of the negative type. At the seam, b_i-a_0=(r-1)u+h_positive and b_i-a_last=(s-1)v+q_negative. Therefore v_p(m_i)>=min of those two quantities, which grows without bound when r,s grow. This proves the iff on the **arithmetic relation lattice**, not yet on actual masks.

In a homogeneous word (2) reduces exactly to m_i=gcd(H,Q), accounting for the S229 bound. For the mixed H19/Q256 and H9/Q84 menu, the slopes at every prime have the same weak sign; in particular every denominator divides 3, so the same five raw states {-2/3,-1/3,0,1/3,2/3} suffice across all placements. This follows because only p=3 has nonzero H and Q valuation anywhere; at 3 both slopes are nonnegative and max q=1.

## 3. Physical unbounded-depth construction

Take the two literal blocks, with outgoing-neighbor masks:

    A=[16,1,3,7,14],     H_A=9, Q_A=84,
    B=[36,1,2,7,15,30],  H_B=15,Q_B=216.

The alpha weights (one per vertex, number of two-bin covers with the marked bin starting there) are

    A: [9,10,16,25,15],
    B: [19,15,19,40,63,45].

They are obtained by direct subset path-start DP and complementary Hamilton counts. All differences in [-37,37] occur between subset sums of the first weight list, and all differences in [-89,89] occur for the second (32 and 64 masks, respectively, exact check). Since v_3(H_A/Q_A)=1 and v_3(H_B/Q_B)=-2, these blocks realize opposite slopes.

For every r>=1, choose two cut words on A^r B^ceil(r/2) so that they have equal U but the unique raw seam carry after the A run has reduced denominator 3^(r+1).

Construct the difference letters as follows. Start c=0 and put delta=1 at the first A, so c=1/9. At each following A choose delta to be the nearest integer to -84c; the new carry (delta+84c)/9 has magnitude at most 1/18. All such delta have magnitude at most 10, within the physical difference interval. If c=n/3^e in lowest terms with e>=2, 84c has denominator 3^(e-1); adding an integer cannot reduce that denominator, and dividing by 9 increases e to e+1. After r A blocks the reduced denominator is 3^(r+1), attaining the exact lattice grid at this seam (all other primes have only one-sided slopes and no shared positive H,Q factors; at 3 the minimum in (2) is r+1).

For each B block, if 216c is integral, choose delta=-216c and reset to 0. Otherwise c=n/3^e with e>3. Choose delta congruent to -216*n*(3^e)^(-1) modulo 5, nearest to -216c in that progression. Then |delta+216c|<=5/2, so the new carry (delta+216c)/15 has magnitude <=1/6. The congruence cancels the factor 5 and the reduced denominator is exactly 3^(e-2): the numerator delta*3^e+216n has valuation 3 at 3, strictly less than e. Before the first B, |c|<=1/9, and before any later B, |c|<=1/6. Thus |delta|<=39 in every B step, including reset, within the physical difference interval. There are exactly ceil(r/2) B steps: reduce e by two until e<=3, then reset. Equation (1) now proves equal U.

For each chosen delta use any pair of masks from the computed difference list. Prefix a singleton beaten by the root and suffix a singleton beating the root. Both graphs are strong and their sidecars (E,U,d) agree: E=d=9^r*15^ceil(r/2), and adding the same flanks preserves equal U by the established block recurrence. No claim is made that their two D values are distinct in every depth, or span any interval. The unbounded denominator is already forced by equality of the physical U read.

Examples of (r, number B, central denominator, differences):

    1,1,9:   [1,-24]
    2,1,27:  [1,-9,-8]
    3,2,81:  [1,-9,-3,-1,-24]
    4,2,243: [1,-9,-3,-1,-2,16]
    5,3,729: [1,-9,-3,-1,0,-7,-17,-24]

The exact construction was checked with BigInt arithmetic at every r=1,...,100: local differences are literal subset-sum differences, central denominator 3^(r+1), terminal carry zero, weighted difference sum zero and prescribed B count. The proof, not this finite check, establishes arbitrary r.

## 4. Scope and consequence

The original S229 fixed-block carry result and its coprime rigidity stay intact. The raw carry can stay in (-1,1) while the number of distinguishable rational values grows exponentially. A finite menu therefore does not automatically admit a uniform bounded carry register. Conversely a valuation-aligned menu does have such an exact finite state alphabet. Neither observation implies scalar coverage. The multi-mark SCC divisor also implies that repeated saturated blocks may carry growing common factors, so unbounded carry depth alone does not remove the arithmetic coverage barrier.
