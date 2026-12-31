# Sharp exponential lower growth of weak-pair interval bank

Peer: Ramanujan [1798753239.450799](https://app.slack.com/archives/C0CR5PHT4LR/p1798753239450799). A named induced P_t of triangles in a tournament has weak indices w_i=1 when consecutive triangles share one site. Two consecutive w_i=0 are impossible. Each weak pair is strong on its five-site union and contains a directed Hamilton 5-cycle, and the union sets are distinct. The actual conflict graph restricted to these triangles and the chosen five-cycles is the interval graph where C_i covers [i,i], D_i covers [i,i+1], and conflicts mean distance <=1. Thus the weight-two independence polynomial of this subbank is

F_0=1,F_1=3,F_2=5+2w_1,
F_t=F_(t-1)+2F_(t-2)+2w_(t-1)F_(t-3).

By the tournament odd-cycle expansion H>=F_t. This note proves the sharp exponential rate for the abstract constrained bank (not sharpness for tournament Hamilton counts).

Set R=(5+sqrt(17))/2; lambda=sqrt(R)=2.135779205...; u=(sqrt(17)-1)/4. Put M_w=[[1,2,2w],[1,0,0],[0,1,0]], v=(1,u,u) as a row. Direct multiplication gives v M_0 M_1=R v. All actual state triples a,b,c=(F_t,F_(t-1),F_(t-2)), with F_-1=1, satisfy a>=b+c and a<=3b and b,c>0: initial (3,1,1) does; if a>=b+c then new a'=a+2b+2wc<=3a and >=a+b. Hence the cone is invariant.

For a singleton M_1 the difference v M_1-lambda v=(1+u-lambda,2+u-lambda*u,2-lambda*u). The first coefficient is negative, the last positive, and three times the first plus the second is 5+4u-lambda(3+u)>0. For example certify 7807/10000<u<7808/10000 and 21357/10000<lambda<21358/10000 by squares. The inequalities and a<=3b then give (vM_1)state>=lambda*v state.

Every binary word without consecutive zeros partitions into the chronological blocks 10 or 1, except possibly a leading 0: pair each zero with its immediate preceding one. The pair gives exact multiplier R=lambda^2 and each singleton one gives >=lambda. Leading zero only changes absolute startup factor. Since F_t<=v state<= (1+2u)F_t, it follows that F_t>=c lambda^t with absolute positive c for all words. More explicitly v(3,1,1)>4 and v(5,3,1)>8, and (1+2u)<2.562; either startup gives c> (4/(2.562*lambda))>0.7. (For a leading zero c>8/(2.562*lambda^2)>0.68.) Thus F_t>=0.68 lambda^t safely, uniformly including t=1,2.

Alternating weak/strong words attain growth Theta(lambda^t): all but at most one transition can be grouped in 10, so v state is multiplied exactly by lambda^2 per pair. Hence lim_t min_w F_t^(1/t)=lambda. Direct exact enumeration of admissible binary words through t=15 independently confirms alternating words minimize on even t and the odd t minimum can have one additional 1; that finite observation is not needed for the exponential theorem and no claim of universal exact finite minimizers is made.

The skipped five cycles and additional directed triangles in the physical tournament can increase H further; no upper bound for actual physical boards follows.

Three archive lenses: [Jacobsthal cyclotomic gates](https://github.com/eliottcassidy2000/each-problem/commit/de9da34386471e4304f5e663caccb5055873f566), [Toda two-state transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and [Moon shadow](https://github.com/eliottcassidy2000/each-problem/commit/77ca40de92c65c0380be690e54bd383bf86b5211). The lower Perron certificate is on a physically justified subbank, not on the unconstrained graph polynomial.
