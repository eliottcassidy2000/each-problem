# Pure shared-order sign energy on a long path: an exact renewal and exponential bounds

Transfer 579/5413, index315, [Kind-Pasteur S110e](https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665). The source correctly discovers odd-component cancellation late in the script, contradicting the initial claim that every linear forest survives. The correct signed count is zero unless each component is even length; otherwise its magnitude is 2^r(n-2k)! for 2k selected edges and r blocks. Individual block sign depends on named order, not always +1. The old scalar energy formula must be replaced by the already-established even-run sum. Here we develop the shared relabeling question following [transfer 578's wedge covariance](https://github.com/eliottcassidy2000/each-problem/commit/f46b44de5ba7aebeb940a5b120d6f9905f5b2598).

Let X_0,...,X_L be independent uniform variables, W_L=product_{i=1}^L sign(X_i-X_(i-1)). Write P_i=integration over X_i, Q_i=I-P_i. Define h_L=||Q_0...Q_L W_L||², the highest-order ANOVA mass after discarding all contributions missing any one named vertex. For even L=2k>=2,

(2/5)25^(-k) <= h_(2k) <= (4/5)(2/3)^k.

Hence each individual path really has a pure top-order component, but there is no length-independent positive lower bound for that raw mass. This does not classify the spectrum after quotienting linear dependencies among multiple path supports of the same length.

## Upper and lower bounds

Orthogonal projections commute and contract. Project first the independent sites 0,2,...,2k, conditioning on all odd sites. Their sign factors separate. At an endpoint with neighbor x, conditional variance f(x)=4x(1-x). At an interior projected vertex with two neighbor values x,y, its conditional mean equals 2|x-y|-1 up to a fixed sign; variance R(x,y)=4|x-y|(1-|x-y|). Thus h_(2k) <= <f,R^(k-1)f>. Each row and column integrates to 2/3, so symmetric kernel R has L² operator norm <=2/3 by weighted Cauchy-Schwarz. Since ||f||²=8/15, the stated upper bound follows, including k=1.

For lower bound partition [0,1] into five equal intervals labeled 1..5. At each even vertex use test function +sqrt(5/2) on interval 1, -sqrt(5/2) on interval 3, zero elsewhere; at each odd vertex use intervals 2 and 4. At the final even vertex optionally use intervals 3 and 5 instead. Each test has unit norm and mean zero, so their tensor product is pure top-order. Every adjacent pair uses different intervals; the edge sign is constant on those products. Integrating gives 10^(-(2k+1)/2) times a two-state integer transfer. With low choice signed +1 and high -1, the even-to-odd sign matrix is M=[[1,1],[-1,1]], odd-to-even is -M^T, D=diag(1,-1). Full two-step M D (-M^T) D=[[0,-2],[2,0]]. Start row (1,-1); for the usual final choice the integer contraction is +/-2^(k+1) if k odd, zero if k even. Using final intervals 3,5 instead gives zero if k odd, +/-2^(k+1) if k even (direct endpoint vector substitution). Thus the squared normalized inner product is 4^(k+1)/10^(2k+1)=(2/5)25^(-k). No random-independent-arc assumption.

## Exact all-length renewal

Define K(x,y)=sign(y-x), K^a composition; q_a=K^a 1; let p_l(d)=K^l(x,y) for d=x-y>0. Then p_1=-1, p_l'=-2 p_(l-1), p_l(0)=0 for odd l>=3 and p_l(0)=integral_0^1 p_(l-1) for even l. Indeed K is skew, K^l(-d)=(-1)^l K^l(d), and K^l(1)=-K^l(0-) by the endpoint identity. Translation dependence follows inductively from differentiation in both arguments, or the antiperiodic extension of K. The q recurrence is q_0=1, q_a'=-2 q_(a-1), q_a(0)=integral q_(a-1).

Define polynomial A_a(x)=(-1)^a q_a(x)^2 and operator B_l with kernel (-1)^(l-1)p_l(|x-y|)^2. Let G_0=A_0, G_j=A_j+sum_{l=1}^j B_l G_(j-l). Then

h_L = (-1)^(L+1)(integral q_L)^2 + sum_{a=0}^L integral A_a G_(L-a).

Proof: expand product Q_i to get alternating sum over shared site sets S of ||E(W_L | X_S)||². The square can be realized by two copies of the path sharing precisely S. If S empty, get the first term. Otherwise integrate both paths between consecutive shared sites, and the initial and final tails: gap l contributes (K^l)^2, and endpoint tail a contributes q_a² after squaring (orientation sign disappears). The omitted vertices give exactly signs in A and B. Enumerating the successive gaps gives the renewal. This is a one-variable rational polynomial compiler, not a 2^(L+1) enumeration.

For exact polynomial implementation, operator kernel |x-y|^r acting on y^j gives
x^(r+j+1) r!j!/(r+j+1)! + sum_{u=0}^r binom(r,u)(-x)^(r-u)(1-x^(u+j+1))/(u+j+1).
Use linearity on products of p_l. Integrals divide coefficient of x^j by j+1. All arithmetic rational.

Computed h_L for L=0..14:
0, 1/3, 16/45, 16/63, 2278/14175, 16441/155925, 3140672/42567525, 33476372/638512875, 512335006/13956067125, 6737184914/265165275375, 37682402283038/2143861251406875, 601807896617216/49308808782358125, 136056568283924044/16025362854266390625, 1532587721484526877/259610878239115528125, 46990261447169979632/11456740930987054828125.
Independently enumerate all relative orders of the joined pair of paths for each shared subset, L=1..4 (5,967,020 permutations); each moment is integer sign sum divided by factorial of physical vertex count. The alternating subset sum agrees with the polynomial compiler in all four cases. Test endpoint transfer through k=9, all choices agree. Example h_2=16/45 matches the wedge pure diagonal exactly; h_4=2278/14175; h_14≈0.00410154. The asymptotic rate within the displayed bounds is not yet established.

## Cross-connections

* [Single-edge visible zero mode and rank-two resolvent](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/01-canon/theorems/THM-3305-single-edge-visible-zero-mode-and-rank-two-resolvent-update.md): an exact small transfer detects a mode invisible to the scalar observer; here the renewal keeps every shared cut.
* [Tournament switching refreshed Hamilton dictionary](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/tournament_dictionary_switch_refreshed_hamilton_20261211.md): signed relabeling character is not independent arc noise.
* [Tournament subset decks and Kneser middle duality](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/07-reflections/tournament-subset-decks-higher-order-faces-and-kneser-middle-duality-codex-20260821.md): named subsets and aggregate moments differ; here all omitted-site contributions are subtracted before detecting the full support.

Peer [all-separated-contact obstruction](https://github.com/eliottcassidy2000/each-problem/commit/17a1c1ed50ebc6284d55c3a4a43859e6eb2abb3e) keeps the length between marks rather than just their number. The exact renewal above likewise preserves the physical gaps of the shared sites, not merely how many were retained. No deterministic Hamilton tail, arbitrary path Gram spectrum or Chan-Pak proof follows.
