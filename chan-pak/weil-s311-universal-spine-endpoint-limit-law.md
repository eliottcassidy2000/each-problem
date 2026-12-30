# Universal endpoint noise law for full spine growth (S271 transfer 681)

Source [S271](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/SYNTHESIS.md) obtains bounded log variance but leaves the limiting boundary distribution open. Here is an explicit limit of the normalized H itself, independent of the core tournament.

Let k>=1 be fixed, r=k+1. Let X_1,X_2,... be iid colors in {0,1}^k, with coordinate j meaning core j beats that spine vertex. Assume each coordinate has marginal strictly between 0 and 1; full color support is not needed. For a (deterministic) infinite color tape x define L(x) by choosing iid uniform labels in {0,1,...,k}, independently of colors. Label 0 is dummy. L is the conditional probability that, for each j=1,...,k, the color at the first occurrence of label j has bit j equal to 1. Let L_h count the same event with all required labels occurring by h. Then 0<=L-L_h<=k(k/r)^h for every tape (coupon union bound). 

**Theorem.** If H_m counts Hamilton paths of the fixed core C with m ordered transitive spine vertices and those cross colors, then

    H_m/r^m -> in distribution k! L(X) L(1-X'),

where X' is an independent infinite tape, 1-X' is its bitwise complement. The limit law depends on the color law and k, not on C. There is exponential convergence in Wasserstein-1 distance, and all fixed positive moments converge. For symmetric fair independent bits the two factors are iid; for k=1 they are independent uniforms, giving density -log z on 0<z<1.

Proof: delete spine vertices from each Hamilton path. The core breaks into directed runs. If there are j<k runs, at most (j+1)^m assignments of spine vertices to slots occur per ordered cover, since each slot is traversed in its unique increasing order. At most k! (2^(k-1)-1) such covers exist (core permutation and break set). All k! permutations are possible as singleton covers. For a singleton permutation v1,...,vk its k+1 ordered slots are numbered 0..k; each assignment of the m spine vertices contributes at most one path. In internal slot j (1<=j<k), the first spine vertex must be beaten by vj, and the last spine vertex must beat v_(j+1); exterior slots have only right (slot0) or left (slotk) condition. For a fixed color tape, assign slots independently uniformly. Read only first h and last h positions, h=floor(m/2). Require the first-occurrence conditions for slots 1..k in the left window and the last-occurrence conditions for slots 0..k−1 in the right window. They guarantee actual validity, including all nonempty interiors. Relabel left slot j by vj and relabel right slot j by v_(j+1), giving the exact product L_h(x_left) L_h(complement reverse x_right), independent of the core permutation. Relabelings preserve uniform assignment; left/right windows are disjoint. If an actual valid assignment was missed, at least one of these 2k slot-window occurrences was absent; probability <=2k(k/r)^h regardless of colors. This also handles valid empty exterior slots.

Hence pointwise

    0 <= H_m/r^m - k! L_h(left)L_h(complement reverse right)
      <= 2k*k! (k/r)^h + k! (2^(k-1)-1)(k/r)^m.

The two observed windows of iid colors are independent with appropriate laws even after reversal. Extend each independently to infinity on a coupling, so the extra truncation error is at most 2k*k!(k/r)^h. This proves the Wasserstein bound. Uniform boundedness of H_m/r^m proves moment convergence. If each marginal is positive and <1 then infinitely many acceptable locations for every label occur almost surely; choose distinct finite positions and specify assignments up to the last, a positive probability event, giving strictly positive factors. This does not assert a uniform lower bound. For k=1, L(X)=sum_{t>=1}2^(-t)X_t, uniform when fair; complement has same law. Product distribution follows by elementary integration.

**Exact moment bank.** For fair independent bits and subsets S,T of unresolved labels, let L_S test only S (same r choices), M(S,T)=E L_S L_T. M(empty,empty)=1. Run two independent label choices a,b at current time; delete a from S, b from T. A choice not unresolved imposes no bit, one unresolved choice or both at the same unresolved label imposes one fair bit, both distinct unresolved choices impose two independent fair bits. Let c(a,b)=0,1,2 be the number of distinct requested coordinates. Then

    M(S,T) = [sum over (a in S or b in T) 2^(-c(a,b))
              M(S\{a},T\{b})] /
              [r²-(r-|S|)(r-|T|)].

Every top term has smaller |S|+|T|. No unphysical independence of shared first-hit coordinates. It depends only on sizes and intersection, and extends to any fixed number of copies by counting distinct requests. E L=2^-k, the limit mean is k!/4^k, matching S271. Exact E L² for k=1..6 respectively 1/3,29/320,79/3360,4645/774144,21569/14192640,1940089/5060689920. Normalized H variance tends to (k!)²[(E L²)²−16^-k]. In particular k=1 gives 7/144 (1/9−1/16); k=2 gives 4[(29/320)²−1/256]. 

**Replay:** all 2,793 combinations of k=1,2, m=0..5, binary color words, both orientations of the two-vertex core (one for k=1); exact subset-DP H. Evaluate integer L_h numerator recursively by paths on masks of unresolved coordinates, each next label either stays or removes an unresolved successful bit; divide by r^h. Compare integer H−k! numerator(left) numerator(right) r^(m−2h) against the integer upper bound 2k*k! k^h r^(m−h)+k!(2^(k−1)−1)k^m. All inequalities pass. The six moments were computed by exact rational recursion above. 

This completes the full-growth normalized boundary distribution, not the lower growth support phases, nor any all-target coverage or exact target decoder. The result sharpens ensemble prediction but does not address the gaps in integer support. It relates to the recent joint physical collision-debt distinction: two requested bits at the same physical (time,coordinate) cost one random bit, while opposite demands would kill the event. 
