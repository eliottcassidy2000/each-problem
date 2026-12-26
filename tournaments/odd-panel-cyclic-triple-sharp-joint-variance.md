# Exact joint centered variance of a cyclic majority triple

Take N=2h+1>=3 strict real-score ballots on A,B,C, with strictly descending prescribed means mu_A>mu_B>mu_C. Center each ballot by subtracting its candidate-average and center the mean similarly. Let a=mu_A-mu_B>0, b=mu_B-mu_C>0; in the centered plane,

    mu=((2a+b)/3,(b-a)/3,-(a+2b)/3),
    M=||mu||²=2(a²+ab+b²)/3, c=N/h.

We minimize the total centered variance V=(1/N) sum_votes ||v-mu||². This equals one third of the sum of the three pairwise difference variances. The infimum under strictly ordered ballots for each of the two cyclic genuine majority orientations is **exactly**

    V_long = (c-1)M - c(a-b)²/12,
    V_short =
      (2/3)[(c-1)(a²+b²)-ab],                 a/2<=b<=2a,
      (c-1)M-c(a+2b)²/12,                    a>2b,
      (c-1)M-c(2a+b)²/12,                    b>2a.

The long-reversed cycle is A>B>C>A; the short-reversed cycle is A>C>B>A. For equal gaps a=b=1 and N=21 the costs are 11/5 and 4/5. These are joint sharp bounds, not the sum of independent pair tariffs. The relaxed closed-cone optimum is attained; the strict-vote result is an infimum, approachable with prescribed means and actual majority.

## Counts and dual

Label the three cycle edges. In a single vote, either one cycle edge is positive or two are positive. Let x_i count votes with only i positive and y_i those with only i negative. Negative count at i is y_i+sum_{j!=i} x_j<=h. Let d_i be its slack from h. The six counts satisfy exactly

    y_i=1+x_i+sum_{j!=i}d_j,  x_i,d_i>=0 integers,  sum_i (x_i+d_i)=h-1.

Derive by summing all counts and slack (total negatives N+sum x_i); conversely this formula gives N votes and every majority constraint. Each y_i>=1, so all three cyclic rotations of the favorable two-positive ranking are always present. They have score vectors in the interiors of their cones that can be scaled by reciprocal vote counts to have weighted sum zero. Start with any small strict vectors for the other votes, compensate the residual mean by adding a common shift to the three cyclic rank groups, and add a sufficiently large multiple of these interior zero-sum directions; hence for every such count vector there exists a strict realization of the prescribed mean. Interpolation with a relaxed optimizer approximates it by strict realizations.

Write C_j for one of six closed ranking cones in the centered plane. By Jensen replace all ballots of each type with their conditional mean to minimize. For any lambda in the centered plane, projection v_j=Pi_Cj(lambda) maximizes 2 lambda·v-||v||² over that cone, value ||Pi_Cj(lambda)||². Therefore every feasible panel satisfies

    V >= 2 lambda·mu - sum_j w_j ||Pi_Cj(lambda)||² - M,

where w_j=n_j/N. Equality holds if mu=sum_j w_j Pi_Cj(lambda).

At a given lambda let e_j=||Pi_Cj(lambda)||². The count formula says the total score sum N sum w_j e_j starts with one of each y_i, then h-1 additions chosen among either an opposite cone pair (x_i,y_i) or two distinct y-cones (d_i). An opposite cone pair has total energy at most ||lambda||². In fact projections u and v into opposite acute cones have u·v<=0 and lambda·(u+v)=||u||²+||v||²; Cauchy then gives desired bound. Thus if the two highest-energy y-cones sum to at least ||lambda||², their repeated pair provides an upper bound for every allowed count vector at this lambda. This converts the dual inequality into an exact global optimum if a projected panel using that pair has mean mu.

## Long reverse (A>B, B>C, C>A)

Assume b>=a (the other case follows by reversing and relabeling). Choose h ABC votes, h BCA votes, one CAB vote. Let P_B be centered orthogonal projection onto the line of vectors with A and C tied (B distinguished), and w=h/N. Set

    lambda=(1/w)(I-P_B/2)mu.

The coordinates of lambda are sorted A>=B>=C, with lambda_B>=0. This is verified by lambda_B=mu_B/(2w), lambda_A=(mu_A+mu_B/4)/w, lambda_C=(mu_C+mu_B/4)/w. Therefore the projections onto the ABC, BCA, CAB cones are respectively lambda, P_B lambda, 0. The two nonzero y-energies sum to at least ||lambda||², so the proposed h,h,1 count maximizes the dual energy among all cyclic counts. Its mean is w(I+P_B)lambda=mu. Equality in the dual gives V=mu·lambda-M. Since ||P_B mu||²=(a-b)²/6, this is the stated long formula. Equal gaps allow other tied-optimal counts too.

## Short reverse (A>C>B>A)

Choose h ACB votes, h BAC votes, one CBA vote. The same w=h/N.
* If a/2<=b<=2a, solve w(P_A+P_C)lambda=mu, where P_A isolates A (B=C), P_C isolates C (A=B). The pair-gap differences of lambda are (4a−2b)/(3w) and (4b−2a)/(3w), so lambda is in the ABC cone. The ranking projections on ACB, BAC, CBA are P_A lambda, P_C lambda, 0. The two boundary rays of ABC are separated by 60 degrees; the projection-energy sum of any vector in that chamber is at least (5/4)||lambda||² (since cos² theta+cos²(60°−theta)>=5/4). Thus the proposed counts again maximize the dual energy. P_A+P_C has eigenvalue 3/2 on the AC-axis (vectors proportional to (1,0,-1)) and 1/2 on the B-axis (A=C). Decomposing mu gives mu·lambda = c*2(a²+b²)/3, hence the stated central formula.
* If a>2b, lambda=(1/w)(I-P_C/2)mu. Its order is A>C>B, with lambda_C<0: indeed lambda_B-lambda_C=(2b-a)/(4w)<0. The ACB,BAC,CBA projections are lambda,P_C lambda,0. Their first two energies dominate every allowed pair exactly as in the long case; mean equation and dual equality hold. Norm ||P_C mu||²=(a+2b)²/6, giving the formula. Swap roles under reversal for b>2a to get the third branch. At equality of the piecewise boundaries, the expressions coincide.

This is a closed quadratic formula on three mean-gap ratio ranges. It concerns the true odd-panel majority; the archived faulty majority applies different directional thresholds and may require a different count polytope. It does not infer any empirical model accuracy.

## Exact independent replay based on 12 rational projection matrices

Projection matrices onto ranking cones are piecewise constant block-averaging matrices across the twelve sectors cut by score equality and its perpendicular in the centered plane. Representatives are all permutations of (3,1,-4),(4,-1,-3). For each count composition and each sector, compute the six P_j by pooling adjacent violators. Set A=sum w_j P_j (using the 3x3 matrices, which fix the constant vector and are invertible because the three y-cones cover the plane). Solve lambda=A^(-1)mu; check projections anew at actual lambda and retain the solution only if the mean is recovered. The cost is mu^T A^(-1)mu-M. Matrices have entries 0,1,1/2,1/3, so storing 6P_j, solving integer 3x3 systems by Cramer's rule, and comparing rational costs is exact.

Replayed every count composition for N=3,5,7,11,21, gaps (1,1),(1,2),(1,5), both cycle orientations, 12,936 exact count optima (each had one verified sector). Examples N=21 long costs 11/5,119/24,299/15; short 4/5,7/3,1699/120. All agree with the closed formula. Numerical exploration of other ratios is not needed for the proof.

Sources: the [odd-panel majority audit](https://github.com/eliottcassidy2000/each-problem/commit/e06638670468a85fb71186d89766d38094a29373) gives the sharp one-pair tariff and its failure to capture overlapping constraints. The older [cyclic-majority slack classification](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/gauss-cycle-001-cyclic-majority-slack-classification.md) is the named margin lens. The count decomposition and two-cone dual bound preserve actual joint score differences, rather than assuming independent noisy pair edges.
