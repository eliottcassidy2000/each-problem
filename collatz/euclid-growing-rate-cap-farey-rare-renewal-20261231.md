# Growing Collatz rate cap: Farey entrance clock and uniform rare-kill threshold

Starting from the [actual first-descent Haar renewal / physical prefix](https://github.com/eliottcassidy2000/each-problem/commit/4f3bfca88bb7e5d071185e6ffbd3385ad6544b79), [Parmenides' proved ballot prefactor](https://github.com/eliottcassidy2000/each-problem/commit/23bab183b446dabd451d32837d46d92305eee7b5) and [Lagrange's physical full-prefix improvement](https://github.com/eliottcassidy2000/each-problem/commit/d9807c56889c5bcb22f685f9d4565c5b4c20c60f), consider a rate cap q that grows, rather than only a fixed integer cap. The controlling first-bad ballot length is an **upper rational approximant of log₂3**, not the size of the integer q itself. This leads to a genuine uniform physical density consequence, not a universal Collatz descent proof.

## 1. Exact first-bad cutoff and its probability

Let alpha=log₂3; the independent odd valuation letters are geometric with Pr(a=j)=2^-j, j>=1. For the first coefficient-crossing block let l be its odd length, t_l=ceil(alpha*l), A=t_l+G, and G independent geometric on {0,1,...}, Pr(G=g)=2^(-g-1). The exact probability of l is c_l; the peer ballot argument gives
    c_l = Theta(l^(-3/2) b^l),  b=0.94650457683258... in (0,1),
where z*=2(alpha−1)/alpha, b=(z*/(2−z*))(z*)^(-alpha).

A block is bad at cap q (positive integer) iff A < (alpha+1/q)l. Define the literal marked least bad length
    ell_q=min{l>=1 : ceil(alpha*l)/l < alpha+1/q}.
Because alpha is irrational and q is rational, equality in the test cannot occur. Then for every l<ell_q bad probability is zero; at l=ell_q at least the G=0 class is bad. In fact ell_q<=q since ceil(alpha*q)-alpha*q<1; hence at the first bad length only G=0 is bad (the remaining margin l/q is <=1). This is exactly the smallest denominator of a rational in the open interval (alpha,alpha+1/q). The numerator is automatically ceil(alpha*l) at the first denominator.

Writing p_q for the Haar probability of one bad block,
    c_(ell_q)/2 <= p_q <= sum_(l>=ell_q) c_l,
whence uniformly as q→∞
    p_q = Theta(ell_q^(-3/2) b^ell_q).
The upper tail is geometric times its first polynomial factor. As ell_q→∞, p_q→0. Note that this is a two-sided comparison with absolute constants from the ballot law, not the assertion that the first term is the entire bad probability.

## 2. The pole and rare-event limit

Let mu=E[A], finite and positive by the exponential first-block tail. Each coefficient block has a fixed length law, independent of q. Let M_g,q(r)=E[r^A; good]; M_g,q(1)=1−p_q. At sufficiently large q, M_g,q(r0)>1 for any fixed r0>1 within the ordinary convergence radius (dominated convergence); monotonicity gives the unique root r_q in (1,r0). It tends to 1. M'_g,q(r) tends to mu uniformly along any r→1 with q→∞, by domination by A r0^A (choose a slightly smaller r0 inside the known exponential moment radius). Hence the mean value theorem shows
    r_q−1 = (1+o(1)) p_q / mu.
In particular log(1/(r_q−1)) = ell_q log(1/b)+(3/2)log ell_q+O(1). The rate exponent log₂ r_q obeys the same logarithmic scale. This locates the large-q continuation of the peer 7/8 transition; it is not an extrapolation from the first eight rate caps.

Let L_q be the total budget through the first bad completed block. For a sequence q=q(T) tending to infinity with T,
    if T p_q→lambda in [0,infinity],  Pr(L_q>T)→ exp(−lambda/mu),
where exp(−infinity)=0. Proof: take n_±=floor((1±epsilon)T/mu). By the LLN for the fixed independent block length A, with probability→1 at least n_- and at most n_+ blocks complete by time T. The probability the first n blocks are all good is exactly (1−p_q)^n, even though goodness and length within a block are dependent. Sandwich by these two events, allowing the LLN error, then epsilon↓0. This is a renewal-level rare-event limit, no illegal conditioning on a random count of blocks. For uniform bounds there are c,C>0 independent of q,T such that
    Pr(L_q>T) <= exp(−c T p_q) + C exp(−c T)
by the same sandwich with n=floor(T/(2mu)), using an exponential moment for A. For p_q T→0 the elementary union bound over at most T blocks also gives limit1.

Thus the clock threshold is T ell_q^(-3/2)b^ell_q, not T/q or a guessed polynomial in q.

## 3. Physical consequence even for caps larger than every fixed multiple of log log X

Use the already-proved exception-free literal physical prefix with T=K−ceil(log₂K)−2 for uniform odd starts in [2^(K−1),2^K): all completed coefficient crossings before T are actual first descents, above1, and their joint stopped-word law is exactly Haar. (The stronger source T≈K−2 is not needed here.) Therefore every positive-odd source with *all* its actual completed first-descent block rates bounded by q must belong to the prefix survivors. The estimates above hold for q allowed to vary with K because the physical lemma is independent of q. They imply density zero whenever
    ell_(q(X)) <= (1−epsilon) log log X / |log b|
eventually, with epsilon>0. Indeed T comparable to log X beats the polynomial prefactor. For q(X) ~ C log log X for ANY fixed C, this sufficient condition holds for large X:

**Elementary irrational rotation improvement:** ell_q=o(q). For every fixed epsilon>0, irrational rotation by alpha is minimal, so every sufficiently long consecutive block of integer indices contains an l with {alpha*l}>1−epsilon/2. One proof is a finite open cover of the circle by inverse translates of (1−epsilon/2,1), which exists by density of the orbit. Choose such an index in [epsilon*q/2, epsilon*q]. Then ceil(alpha*l)−alpha*l<epsilon/2<=l/q, so ell_q<=epsilon*q for large q. This works for each epsilon and gives the claimed o(q).

Thus for each C>0, a density-one fraction of odd starts already has an actual initial-prefix first-descent block with rate l/(A−alpha*l)>C log log n (strict, up to the harmless integer ceil convention). More precisely choose q=floor(C log log n) and, if desired, a slightly larger constant to avoid rounding. To pass from shell statements to usual odd natural density, first discard starts n<=sqrt X and use cap floor(C log log X) in every remaining shell (their T are comparable to log X); the uniform bound tends to zero. This is a statement about rare high-rate blocks, NOT that the orbit reaches1 or that its debt is bounded or diverges. The converse probability1 in the small-hazard regime concerns only the finite prefix, not the full minimum chain. No stochastic rate is asserted for an individual positive start.

## 4. Certified Farey-table construction

The least denominator in (alpha,alpha+1/q) is read by accelerated Stern–Brocot interval search, not enumerating exponentially many ballot words. Keep adjacent bounds a/b,c/d that straddle the target open interval. Every interior reduced rational has denominator at least b+d, and the mediant attains it. If mediant lies outside the interval, advance the appropriate endpoint by the largest integer multiple of the other neighbor remaining outside. This preserves the Farey determinant and the interval; when the mediant falls inside it, its denominator is minimal. Irrationality excludes true endpoint equality.

For a rigorous rational enclosure of alpha use
    ln((z+1)/(z−1))=2 sum_(k>=0) 1/((2k+1)z^(2k+1))
with z=3 for ln2 and z=2 for ln3. At precision S=10^60 floor each of the first120 scaled terms; lower sum and lower+121 bracket the value times S (tail <=1 at this precision, plus <120 rounding). Divide the ln3 lower by ln2 upper and vice versa. The two interval searches on the enlarged and shrunken open intervals return the same fraction for all 19 test caps, including q up to 10^12:

| q | numerator | ell_q |
|---:|---:|---:|
|3,7,8,10|5|3|
|20,50|8|5|
|100,200|27|17|
|500|46|29|
|1,000|65|41|
|10,000|233|147|
|100,000|485|306|
|1,000,000|2593|1636|
|10,000,000|13133|8286|
|100,000,000|23673|14936|
|1,000,000,000|75235|47468|
|10^10|125743|79335|
|10^11,10^12|301994|190537|

All are integer-rational comparisons. The 10^11 and 10^12 plateau is actual, not a fit. The upper endpoint is q-dependent. Exact replay:

```js
const SCALE=10n**60n;
function ln(z){let s=0n;for(let k=0;k<120;k++){let j=BigInt(2*k+1);s+=2n*SCALE/(j*BigInt(z)**j)}return [s,s+121n]}
let [l2,h2]=ln(3),[l3,h3]=ln(2),alo=[l3,h2],ahi=[h3,l2];
function add(a,b){return[a[0]*b[1]+b[0]*a[1],a[1]*b[1]]}
function cmp(a,b){let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0}
function simplest(lo,hi){let a=1n,b=1n,c=2n,d=1n;
 if(cmp([a,b],lo)>0||cmp([c,d],hi)<0)throw Error("range");
 while(true){let p=a+c,q=b+d;
  if(cmp([p,q],lo)>0&&cmp([p,q],hi)<0)return[p,q];
  if(cmp([p,q],lo)<=0){let k=(lo[0]*b-lo[1]*a)/(lo[1]*c-lo[0]*d);if(k<1n)throw Error("jump");a+=k*c;b+=k*d}
  else{let k=(hi[1]*c-hi[0]*d)/(hi[0]*b-hi[1]*a);if(k<1n)throw Error("jump2");c+=k*a;d+=k*b}
 }}
for(let Q of [3n,7n,8n,10n,20n,50n,100n,200n,500n,1000n,10000n,100000n,1000000n,10000000n,100000000n,1000000000n,10000000000n,100000000000n,1000000000000n]){
 let a=simplest(alo,add(ahi,[1n,Q])),b=simplest(ahi,add(alo,[1n,Q]));
 if(a[0]!==b[0]||a[1]!==b[1])throw Error("uncertain");
 console.log(String(Q),a.map(String));
}
```

Three historical lenses: [Farey endpoint clocks](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [named two-ended ballot checkpoint](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [physical dyadic prefix budget](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The exact point of failure for extending toward universal convergence is the initial physical entropy budget: the rare-event renewal does not refresh that budget at later integer states. This theorem cannot settle the fixed exceptional trajectory.
