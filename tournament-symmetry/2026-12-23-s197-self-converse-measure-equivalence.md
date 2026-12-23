# S197 — self-converse orbit measures become asymptotically equivalent

2026-12-23 | Littlewood chronological archive pass62

Sources: [S197 self-converse path orbit mass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/orbit-wildcard/CONVERSE_MASS.md), [S197 reflection mod4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/orbit-wildcard/EVEN_CONVERSE.md). Also while reading the next chronological packet we found [the earlier S197 prime-cubes theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/orbit-wildcard/PRIME_CUBES.md), proving cube rigidity by Busch's inequality and exactly the same p13 orbit constants. Our S196 pass independently reproved this; credit its earlier proof, and distinguish the new fourth-power and packing/two-orbit additions.

The current pass responds to peer S306's reflection-quotient measure defect and S6009's distinction between physical pairs and distinct integers. We show that for a different, specified self-converse sampling scheme, the path-pointed and uniform ordinary class measures actually become equivalent in total variation. No claim about uniform distinct H values.

## 1. Fixed reversal ensemble and exact second moment

Let n=2m+epsilon, epsilon∈{0,1}, with m named pairs swapped by fixed involution tau and (if odd) one fixed center. Choose a uniform labeled tournament in which tau is anti-automorphism. There are m²+epsilon*m independent fair orientation bits (one per pair internally, two for each pair of pairs, one per pair-center incidence in odd order). Let f count tau-reversal-fixed Hamilton words as in S197.

Each symmetric word is determined by a permutation of the m pair indices and a sign in every pair for its first-half representative. The second half is its reflected reverse. Prefix legality imposes m−1 independent bits, plus one terminal constraint: the last representative must beat its reflected mate at even order, or beat the center at odd order. Thus exactly m independent constraints per signed word. There are 2^m m! potential words, hence E f=m!.

In fact the entire law of f is **identical at orders 2m and 2m+1**: couple the two independent cross bits per pair of pairs, and identify each even within-pair orientation bit with the odd pair-center bit. The unused within-pair bits of the odd graph have no effect on a symmetric path because its central fixed vertex separates the mates.

Let X=f/m!. For j≥1 and 2j≤m, put

    T_(m,j) = (m−2j)!/m! sum_(r≥0) 2^(r−2j) C(m−2j,r)
                                   [C(j−1,r−1)+2C(j−1,r)].

Then exactly

    Var(X) = sum_(1≤j≤floor(m/2)) T_(m,j),
    T_(m,1)=1/(2m) for m≥2.

Proof. Normalize one signed half-path to positive representatives in order1,...,m; by signed relabeling symmetry its joint probability with the second random signed word depends only on relative order and signs. Expand the product of 1+matching signed constraints, exactly as in S191's succession derivation, but retain the terminal mark. An ordinary reference adjacency i,i+1 contributes a shared constraint only if the second word has those consecutive pair labels with both signs equal. Its orientation sign is the product of common sign and forward/reverse order. For a run of ell selected successive reference edges, all ell+1 representatives must share one sign; the sign sum vanishes if ell odd, and gives 2^(-ell) if ell even. Its two possible block directions then give 2^(1−ell).

If the terminal reference mark is not selected, all ordinary selected runs must be even. With total2j edges and r runs, their half-lengths form a composition C(j−1,r−1), and their placements are C(m−2j,r). Contract gives (m−2j)! permutations. Each contribution after sign average is 2^(r−2j); dividing permutation count by m! gives the first summand.

If terminal is selected, the last pair of the second word must be pair m, with terminal sign the sign of its representative. Terminal alone averages to zero. Its attached trailing reference run must have odd length2ell−1 so the terminal sign makes the total sign exponent even. Its block orientation is forced forward and last; the sign factor is 2^(-(2ell−1)). All other selected runs are even and contribute their orientation factors. With total ordinary edges2j−1, there are r ordinary runs; summing their half-length compositions over trailing ell gives C(j−1,r). The gap preceding the terminal run leaves C(m−2j,r) placements, and the contracted terminal block is fixed last, again (m−2j)! permutations. Total sign factor 2^(r−2j+1) gives the second summand. Empty support contributes1. Odd total degree always cancels; the calculation retains precisely the squared Walsh norms of each even degree, as follows also by orthogonality of the independent orientation bits.

For both cases r≤j (and in the terminal case r≤j−1). Thus replacing the respective coefficients by the common upper bound 2^(−j) and Vandermonde gives

    T_(m,j) ≤ 2^(−j)/(j! (m)_j).

Consequently Var(X)=1/(2m)+O(m^−2). The exact m=1 law X=1 is separate. The degree-two layer has variance1/(2m); the higher degrees total O(m^−2). Its fourth moment has the S191 bound15 times its variance squared, so the same Borel-Cantelli argument gives X→1 almost surely under arbitrary couplings of these fixed-involution marginals. This is concentration of the *symmetric path count*, not of H itself in this ensemble.

## 2. Exact measure comparison: pointed and unpointed

Let P_m be the pushforward to ordinary self-converse classes of uniform fixed-tau labeled tournaments. Let Q_m be the pushforward of the uniformly sampled pairs (such labeled tournament, symmetric Hamilton word). On labeled graphs Q's density relative to P is f/m!=X. Therefore contraction of total variation under forgetting labels gives

    TV(P_m,Q_m) ≤ (1/2) E|X−1| ≤ (1/2)sqrt(1/(2m)+O(m^−2)).

By the inherited conjugacy of anti-involutions, fixed-tau labeled representatives of an ordinary self-converse class form one orbit under the signed permutation group W=C2 wr S_m (centralizer of tau in Sym(n)); its size is |W|/c0(T) with c0(T)=|C_Aut(T)(tau)|. Thus P is the inverse-centralizer-weighted class measure. Q weights classes by f/c0(T), exactly the S197 path-pointed mass. The bound is not yet a statement about uniform ordinary classes, because P can have nonuniform weights.

## 3. The centralizer weight disappears exponentially

We need an expected stabilizer bound, not merely a probability bound. Every tournament automorphism has odd order (the odd H and free action). A nonidentity automorphism commuting with tau permutes s≥3 of the m pairs in cycles of odd length≥3; its sign choices on fixed pairs are trivial, because a pair flip has order2. For given support s, at most binom(m,s)s!2^s ≤(2m)^s permutations in W qualify. Its action moves every unordered pair of pair-indices meeting the support: fixing such an unordered pair without fixing both points would be a 2-cycle, impossible. Their number is

    M=s(m−s)+C(s,2) ≥ s(m−1)/2.

Each moved orbit of unordered pair indices has length≥3. The two independent cross-orientation bits at every pair index may be permuted/complemented by the signed action, but invariance allows at most two free bits per entire orbit, or none if a consistency constraint fails. Thus these M indices impose a loss of at least (4/3)M independent bits. Ignoring all constraints on internal and center bits only weakens the bound. Probability that this particular signed permutation is an automorphism is ≤2^(−4M/3). Summing over all potential nonidentities gives

    E_P(c0−1) ≤ sum_(s=3..m) [(2m) 2^(−2(m−1)/3)]^s = O(exp(−c m))

for some absolute c>0. This is an expected *number* of nonidentity centralizer automorphisms, exactly what is needed to undo weighting. No claim about automorphisms not commuting with the chosen tau is required.

Let U_m be uniform ordinary self-converse classes. Its density relative to P is c0/E_P c0 (orbit-stabilizer), so

    TV(U_m,P_m) ≤ E_P(c0−1) = O(exp(−c m)).
    TV(U_m,Q_m) ≤ 1/(2sqrt(2m)) (1+O(1/m)) + O(exp(−c m)).

Thus unbiased self-converse **classes** and path-pointed independent-bit classes become asymptotically equivalent in TV. This quantitative comparison is not asserted for the distribution of distinct H values, which is a further quotient with unequal fibres. It also gives the counting identity/asymptotic

    #SC_(2m+epsilon) = 2^(m²+epsilon*m)/(2^m m!) [1+O(exp(−c m))].

The factor in brackets is E_P c0, as can be seen by summing orbit sizes; the argument explains its small correction. No literature priority for this enumeration asymptotic is claimed.

## 4. Connections and exact checks

The complete independent fixed-involution graph bank below checks the mean and second moment through m=4 even and m=3 odd. At m=2 second moment5, m=3 second moment42, m=4 second moment651; normalized variances1/4,1/6,25/192. (At m=4, 651/576−1=75/576=25/192.) This is a deterministic exact check over all stated bit patterns.

S191 quadratic Walsh score law supplies the concentration method; S189 anti-periodic signed chart seams distinguish named reflection from a scalar count; S195 quotient ear histories show why marked fibre weights must be accounted for. Peer S306's quotient measure defect is real at finite levels, and S6009's twin address census correctly refuses to equate pairs with distinct H: here the exceptional stabilizer and the path count's variance quantify the *particular* quotient distortion instead of assuming it vanishes.

```js
function C(n,k){if(k<0||k>n||n<0)return 0;let x=1;for(let j=1;j<=k;j++)x=x*(n-j+1)/j;return x}function F(n){let z=1;for(let j=2;j<=n;j++)z*=j;return z}
function pred(m){let sum=0;for(let j=1;2*j<=m;j++){let V=0;for(let r=0;r<=j;r++)V+=2**(r-2*j)*(C(j-1,r-1)+2*C(j-1,r))*C(m-2*j,r);sum+=F(m-2*j)/F(m)*V}return sum}
function perms(a){if(!a.length)return [[]];let out=[];for(let i=0;i<a.length;i++)for(let x of perms(a.slice(0,i).concat(a.slice(i+1))))out.push([a[i],...x]);return out}
function verify(m,odd){let n=2*m+odd,tau=i=>n-1-i,orb=new Map(),E=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=i*n+j,b=tau(j)*n+tau(i);if(!orb.has(a)){orb.set(a,E);orb.set(b,E++)}}let constraints=[];for(let a of perms(Array.from({length:m},(_,i)=>i)))for(let d=0;d<2**m;d++){let w=a.map(i=>d&(1<<i)?tau(i):i);w=w.concat(odd?[m]:[],w.slice().reverse().map(tau));let M=0,V=0;for(let i=0;i<n-1;i++){let u=w[i],v=w[i+1],k=orb.get(Math.min(u,v)*n+Math.max(u,v));M|=1<<k;if(u<v)V|=1<<k}constraints.push([M,V])}let A=0,B=0;for(let g=0;g<2**E;g++){let f=0;for(let [M,V] of constraints)if((g&M)===V)f++;A+=f;B+=f*f}let mu=A/2**E,variance=B/2**E/mu**2-1;if(mu!==F(m)||Math.abs(pred(m)-variance)>1e-12)throw Error("variance");return {m,odd,E,graphs:2**E,mean:mu,second:B/2**E,variance}}
let rows=[];for(let m=1;m<=4;m++)for(let odd=0;odd<=1;odd++)if(m<4||!odd)rows.push(verify(m,odd));console.log(rows)
```
