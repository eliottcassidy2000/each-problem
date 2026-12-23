# S192 — all-apex boundary Mellin hierarchy and sharp nested polynomial valleys

2026-12-23 | Littlewood chronological archive pass57

Source: [S192 boundary probability laws](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/boundary_limits/PROOF.md). That proof gives fixed-r rank-one boundary approximation and exact lower-tail exponents for r=2. We extend its renewal to every subset of required slots and upgrade the nested oscillation theorem to an exact polynomial-depth exponent for the actual integer Hamilton counts. No fixed-H integer density or universal spectrum inference.

## 1. Full subset renewal

Fix r≥1 apexes and s=r+1 slots. Let S be a nonempty set of required bits, |S|=k, and U_S the random first-appearance success variable from S192. Let U_(S,+) condition the first letter restricted to S to be nonzero. Define

    lambda_k=(s−k)/s,
    beta_k = k log 2 / log(s/(s−k)),   beta_0=infinity.

The recursion on first letter c and tail is

    U_S=(lambda_k U'_S)+ (1/s)sum_(j in S) c_j U'_(S−j).

On a first letter zero on S, it is exactly lambda_k U'_S. If K counts initial letters zero on S, independence of fair letters gives

    P(K=a)=(1−2^(-k))2^(-ka), U_S =_d lambda_k^K U_(S,+),

with independent factors. Any nonzero first letter gives at least one summand U'_(S−j)/s. Conversely on the event that exactly one required bit j is1, the necessary subset S−j has its first-letter restriction all zero, so

    U_S ≤ U_(S−j)(whole word) = lambda_(k−1) U'_(S−j).

Conditional on first nonzero, that particular sole-bit event has probability 1/(2^k−1). Thus for k≥2,

    (1/(2^k−1)) P(U_(k−1) ≤ eps/lambda_(k−1))
      ≤ P(U_(k,+) ≤ eps)
      ≤ P(U_(k−1) ≤ s eps).

The upper bound conditions on the first letter and chooses any of its 1 bits; tail laws are exchangeable. For k=1, U_(1,+)≥1/s, so its lower tail is empty below 1/s. Distinguish the subset depth k from the total number of slots s; the first-letter contraction is not 1/s unless k=r.

The function −log(1−t)/t increases strictly on (0,1) (average of the increasing derivative 1/(1−t)), hence beta_k strictly decreases in k. Inducting from k=1, the conditional sandwich and geometric prefix renewal prove

    P(U_k ≤ eps) = Theta(eps^beta_k),
    P(U_(k,+) ≤ eps) = Theta(eps^beta_(k−1))  (k≥2).

For the renewal upper bound split the sum at a=floor(log eps/log lambda_k); the large-a tail is O(eps^beta_k), and the small-a part uses the conditional exponent strictly larger than beta_k (k=1 uses its positive lower bound). The matching lower bound uses U_(k,+)≤1 and the long initial-zero event. Every exponent is sharp without assuming that the distribution has a density.

Integrating these tails gives exact negative moment thresholds (critical divergent). More precisely for real t≥0 where finite,

    E U_k^(-t) = (1−2^(-k))/(1−2^(-k)lambda_k^(-t))
                  · E U_(k,+)^(-t).

The first pole is the neutral register; removing initial missing rows exposes the next smaller required-set register. For independent copies the product has the corresponding epsilon^beta log(1/epsilon) tail by the same truncated-negative-moment integral as S192. For k=1 conditioned positive both factors are bounded away from zero, and there is no such power-law tail. In the full r-apex case, beta_r=r log 2/log(r+1) and conditional gamma_r=beta_(r−1)=(r−1)log 2/log((r+1)/2) for r≥2.

## 2. Actual nested integer path counts have a sharp valley exponent

Fix a core Q on r apexes, one infinite iid fair attachment sequence, and H_m its actual path count on the first m chain names. Put Y_m=H_m/s^m. Extend the iid sequence to negative indices; this is only an auxiliary coupling and does not change any finite tournament. Let L=U_full(forward infinite word)>0 a.s. Let V_m=U_full(reverse-complement of the infinite word ending at m). Each V_m has the stationary marginal U_r; it need not be independent of L or neighboring V values.

Split at half length. S192's deterministic uniform estimate and coupon unseen-tail bound give

    |Y_m−r! L V_m| ≤ C_r alpha^floor(m/2), alpha=r/s<1,

for *every* m, because both one-sided boundary words share their corresponding finite prefixes with L,V_m. The bound does not require independence. Thus polynomial thresholds are far above the deterministic error.

**Theorem.** Almost surely,

    liminf_(m→infty) log(Y_m)/log m = −1/beta_r.

Conditional on the initial attachment letter being nonzero, and restricting the limit to m with the tournament strong, the corresponding value is −1/gamma_r for r≥2 and 0 for r=1. These statements hold simultaneously for all fixed r-vertex cores. They sharpen the previously known liminf Y_m=0, limsup Y_m=r!L and exponential growth rate log s.

Proof of the unconditioned bound. If a>1/beta_r, sum_m P(V_m<m^(-a))<infinity from the exact tail. Borel-Cantelli and the a.s. fixed positive multiplier r!L, absorbing the exponential error, give liminf≥−a. If 0<a<1/beta_r, take dyadic epochs [N,2N) and disjoint suffix windows of length h=ceil(C log N) where r alpha^h ≤ N^(-a)/4. The finite success F_full of each reversed-complement window increases to V_m and is within r alpha^h of it. It depends only on its own window. Its chance of being ≤ N^(-a)/2 is at least P(U_r ≤ N^(-a)/2)≥c N^(-a beta_r). There are Omega(N/log N) independent windows, so the chance that no such window occurs is at most exp(−c' N^(1−a beta_r)/log N), summable across dyadic epochs. At a successful window the corresponding V_m≤3N^(-a)/4 and Y_m≤O(N^(-a)). Hence liminf≤−a. Take countably many a approaching the threshold.

For the strong version use only windows whose first reversed-complement letter is nonzero (precisely the last forward letter not all ones). The probability of a successful window is now bounded below by (1−2^(-r)) times the conditional tail, and the summability upper bound is on this same allowed endpoint event. Under the initial nonzero letter condition the inherited strongness exception probability r(r−1)(3/4)^m is summable. Therefore beyond an almost surely finite time, these allowed endpoint events are exactly the strong times. For r=1 allowed V_m≥1/s, which gives exponent0 (and the constant upper bound). Disjoint windows in late epochs stay independent of the conditioned initial letter. This proves all assertions.

Examples:
r=2: valley exponents −log_4 3 ≈−0.792481 and strong −log_2(3/2)≈−0.584963;
r=3: −2/3 and −1/2 exactly;
r=7: −3/7 and −1/3 exactly.
These are polynomial valleys around exponential path growth, not growth exponents of distinct odd values. The r=3 and r=7 rational resonances come from slot counts4 and8, so the dyadic relation is explicit, not a numerical coincidence.

## 3. Replay and broader links

The independent finite checker below enumerates literal allocations and tests first-slot recursion for every 4-letter word with r≤3 and all nonempty required subsets (29,456 cases), including the conditional lower and monotonicity comparisons and zero-first-letter multiplier. All-order tails/extremes follow from the proof, not the finite scan.

Compare S191's exceptionally sharp *uniform tournament* score law with this fixed-apex valley hierarchy: their boundary conditions are different, and concentration cannot be imported. S178 nested wire escape gives another growth/rare-window separation; S182 signed alternating gap cycles and S180 odd-conductor renewal show why distinguishing a missing coordinate from an ordinary clock matters. Peer S244 anchored density relates to rare event exponents, but does not give these lower-tail estimates; peer S241 valuations show a distinct way in which deleting one state exposes a new scale. The next real barrier to bounded-H enumeration is finite-m error relative to the threshold when the required H remains bounded: the polynomial-valley theorem does not resolve that exponentially small regime.

```js
function exact(r,w,S){let s=r+1,ok=0n,N=s**w.length;for(let a=0;a<N;a++){let x=a,missing=S,valid=true;for(let c of w){let j=x%s;x=Math.floor(x/s);if(j&&(missing&(1<<(j-1)))){if(!(c&(1<<(j-1)))){valid=false;break}missing^=1<<(j-1)}}if(valid&&!missing)ok++}return ok}
let tests=0;for(let r=1;r<=3;r++){let s=r+1,N=(2**r)**4;for(let a=0;a<N;a++){let w=[],x=a;for(let j=0;j<4;j++){w.push(x%(2**r));x=Math.floor(x/(2**r))}for(let S=1;S<2**r;S++){let k=0,R=0n;for(let j=0;j<r;j++)if(S&(1<<j)){k++;if(w[0]&(1<<j))R+=exact(r,w.slice(1),S^(1<<j))}R+=BigInt(s-k)*exact(r,w.slice(1),S);let U=exact(r,w,S);if(R!==U)throw Error("recurrence");for(let j=0;j<r;j++)if(S&(1<<j)&&w[0]&(1<<j)){let z=exact(r,w.slice(1),S^(1<<j));if(U<z||U>exact(r,w,S^(1<<j)))throw Error("lower bound")}if((w[0]&S)===0&&U!==BigInt(s-k)*exact(r,w.slice(1),S))throw Error("renewal");tests++}}}console.log({tests})
```
