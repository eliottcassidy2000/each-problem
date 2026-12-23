# S138 extension — sharp weighted stability at 34 and 36–41

**Proved with a directed-integer continuum certificate.** This closes seven orders of the intermediate gap in the pinned [S138 navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S138.md). The inherited exact coefficient is already known for n=3,...,11 and n≥42. In particular the historical exact large-order theorem supersedes the weaker asymptotic estimate independently recovered in our own S137 rotation. We credit the [order42 capacity proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tensor_primorial_ports_20261102/STABILITY_42.md), [joint-incidence capacity theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/joint_incidence_clocked_frames_20261102/STABILITY_42.md) and S139 tensor matching. No newly asserted independent external audit.

For weighted tournament A, let Δ=H−det(I+A)−|det A|, V=Σq_e, q_e=p_e(1−p_e), R=floor(n/2). Put

    κ_n=(4/R)[1−(3/4)^R−1_(n even)(1/4)^R].

**Theorem.** For n∈{34,36,37,38,39,40,41}, Δ≥κ_n V, with the same exact positive-variance equality locus as the archived large-order theorem (ordinal maximal fair pairs, one singleton for odd order). Equalities at V=0 are deterministic transitive tournaments. Combined with the pinned preceding ranges, the remaining open orders are 12,...,33 and 35. This is not a proof of arbitrary-order optimality or a Hamilton spectrum theorem.

## 1. Inherited estimates, with B retained

Use independent edge rounding T, B=E Δ(T), and a descending-greedy matching of total variance M. Set D=V−M, w=q_max its first selected (largest) edge. Let W be the sum over incident-pair products q_e q_f. The accepted S138/S139 inputs for n≥4 are

    B≥τ≥W≥2D²/n,
    B≥2V²/n−wV,
    B≥zD−z²(R−4M) for every 0≤z≤1/4,
    Δ≥B+(1−exp(−4V))/4,
    Δ≥B+κ_n M,
    Δ≥B+1−prod_(pairs)(1−q_i)−1_(n even)prod_(pairs)q_i.

Here τ is the expected cyclic triangle count; zero padding to R matching slots is understood. The second W lower bound is exact algebra Σ_v I_v²/2−Σ_e q_e² with q_e≤w, and was identified as the next repair in the incoming capacity paper. The third bound is the proved J-capacity corollary with parameter up to1/4. The final tensor bound is not an independent payment in addition to any other bound for Δ. All reserve estimates will be combined by **maximum**, never sum.

Suppose V>0 and Δ≤κ_n V. Then 0≤M≤V, M≤R/4, w≤M≤Rw, w≤1/4. The baseline plus g(V)=(1−e^−4V)/4 forces V>1 since g(V)/V decreases and g(1)>κ_n for n≥34. The degree bound and Δ≥B imply V≤n(κ_n+1/4)/2≤n/4.

## 2. New majority-order reserve

Let u be the smallest majority orientation probability, so u∈[1/2,1] and w=u(1−u). Fix a nearest deterministic tournament (resolve ties arbitrarily). There are two alternatives.

* If the majority tournament is cyclic, one of its directed triangles occurs in the independent rounding with probability at least u³.
* Otherwise arrange vertices in its transitive order. Each nonadjacent edge ij has an intermediate vertex k, and the event of the long edge being backward and the other two being forward has probability at least u² times that edge's backward probability, hence at least u² q_ij. The triples used for distinct long edges are distinct because their outermost endpoints identify the edge. Their τ contribution therefore pays at least u² times all nonadjacent variance.

In a descending greedy matching, assign each discarded uncertain edge to the first selected edge sharing an endpoint. A selected edge touches at most four **adjacent-in-majority-order** edges, including itself if adjacent. Each assigned weight is at most the selected weight. Thus total adjacent variance is at most 4M. We have the uniform, overlap-safe bound

    B ≥ min(u³, u² max(0,V−4M)).                        (A)

This is not the assertion that maximum probability rounding must be transitive. It explicitly handles both possible majority graphs. It uses an actual ordered incidence bank rather than assuming independent visible triangles. In particular it rejects the low-matching-mass regime that blocked the S138 n40/41 bootstrap.

## 3. Round the maximum edge last

The [multiplicative margin theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session138_stability_and_actual_contexts_20261102/asymptotic_stability/PROOF.md) states both signed determinant cofactors of a nonempty weighted remainder satisfy u_R±v_R≥prod_f (1+4q_f)^−1. Round all edges except the edge of variance w first, retaining the exact one-edge interpolation corrections. For each of these earlier steps the unrounded variance outside that last edge is at most the suffix mass t, so the product has lower bound exp(−4t)/(1+4w). If the last edge was removed by a cofactor, the same lower bound is still safe. Integrating over the disjoint variance intervals as in the original proof and then rounding the final edge (its remainder is ordinary and nonempty) gives

    Δ ≥ B+w+[1−exp(−4(V−w))]/[4(1+4w)].                (C)

Thus the maximum edge itself receives its full deterministic cofactor credit, not a uniformly averaged discount.

Finally split that same largest weight from the matching-product bound and use AM-GM on the other R−1 weights, with zero padding if necessary:

    Δ ≥ B+1−(1−w)(1−(M−w)/(R−1))^(R−1)−e·4^−R,       (P)

where e=1 at even n, else0. The exact tensor subtraction has merely been weakened to e·4^−R, not dropped.

## 4. Exact concave upper-mass exit

Combine J-capacity with z=κ and the matching AM-GM reserve 1−(1−M/R)^R−e4^−R. A hypothetical Δ≤κV would require

    F_n(M)=1−(1−M/R)^R−e4^−R−κ²R−κ(1−4κ)M ≤0.

This is the incoming capacity argument. F_n is strictly concave and F_n(R/4)=0 exactly. Take M0=3.7 at n34; 2.9 at n36/37; 2.4 at n38/39; 2.1 at n40/41. The exact checks below show F_n(M0)>0. Hence all M0≤M<R/4 are excluded. When M=R/4 all selected weights are 1/4. Then B≥W≥D/4 but Δ≤κV and Δ≥B+κM give B≤κD, with κ<1/4. Therefore B=D=0. Every binary completion is transitive (binary Δ>0 for every nontransitive order≥4). A fair pair must have identical adjacency to each outside vertex, or one orientation creates a cycle through that vertex. The contracted pair graph is then transitive. This is exactly the ordinal fair-pair equality locus; its direct determinant value attains κ_n.

Thus only 0≤M≤M0 needs the finite continuum certificate.

## 5. Exact rational certificate on the entire residual box

The verified domain is the closed box [0,M0]×[1,n/4]×[1/2,1] in (M,V,u), not a sample of weighted tournaments. Every box is either eliminated by the elementary necessary inequalities M≤V, w≤M≤Rw, or by a strictly positive lower bound of B+reserve−κV. The box reserve is the maximum of (C), (P), the AM-GM form of (P), g(V), and κM. B's lower bound is the maximum of the degree constraints, J-capacity for one valid z chosen per box, and (A).

For rigor the following verifier is **only directed integer arithmetic** at unit 2^−50. All constants are enclosed outward (κ is an exact rational). Bounds on products and positive quotients use floor/ceiling; negative differences are computed by subtracting upper bounds from lower bounds. For exp(−x) an upper bound is the reciprocal of the positive 16th Taylor sum for exp(x), with each term rounded down. Squared and higher powers in reserve bounds are rounded up. The midpoint split always covers the old box, including boundaries. If a branch cannot be certified it throws an explicit error, rather than treating a small box as solved. This proof is not a floating-point scan or a finite graph census.

```js
const S=1n<<50n,ceil=(a,b)=>(a+b-1n)/b,lo=(a,b)=>a*b/S,hi=(a,b)=>ceil(a*b,S),max=(...a)=>a.reduce((x,y)=>x>y?x:y),min=(...a)=>a.reduce((x,y)=>x<y?x:y);
function ph(x,r){let v=S;for(let i=0;i<r;i++)v=hi(v,x);return v}
function eu(x){let sm=S,t=S;for(let j=1n;j<=16n;j++){t=t*x/(S*j);sm+=t}return ceil(S*S,sm)}
function cert(n){let R=n>>1,N=BigInt(n),r=BigInt(R),base=4n**r,p=3n**r,e=n%2?0n:1n,ku=ceil(4n*(base-p-e)*S,r*base),kl=4n*(base-p-e)*S/(r*base),err=ceil(e*S,base),M0=ceil(BigInt(n<=35?37:n<=37?29:n<=39?24:21)*S,10n);
if((S-eu(4n*S))/4n<=ku)throw Error("small");
let F=S-ph(S-M0/r,R)-err-r*hi(ku,ku)-hi(hi(ku,S-4n*kl),M0);if(F<=0n)throw Error("concavity "+n);
let root=[0n,M0,S,N*S/4n,S/2n,S,0],stack=[root],nodes=0,maxdepth=0,margin=S;
let spans=[M0,N*S/4n-S,S/2n];
while(stack.length){let b=stack.pop(),[ml,mh,vl,vh,ul,uh,d]=b;nodes++;maxdepth=Math.max(maxdepth,d);
let wl=lo(uh,S-uh),wh=hi(ul,S-ul);ml=max(ml,wl);vl=max(vl,ml);mh=min(mh,vh,r*wh);
if(ml>mh||vl>vh||wh*r<ml||wl>mh)continue;
let D=max(0n,vl-mh),U=r*S-4n*ml,z=U>0n?min(S/4n,D*S/(2n*U)):S/4n;
let B=max(0n,2n*D*D/(N*S),2n*vl*vl/(N*S)-hi(wh,vh),lo(z,D)-hi(hi(z,z),U),min(lo(lo(ul,ul),ul),lo(lo(ul,ul),max(0n,vl-4n*mh))));
let w=wl,P=S-ph(S-ml/r,R)-err;
if(w<=ml&&w*r>=ml){P=max(P,S-hi(S-w,ph(S-(ml-w)/(r-1n),R-1))-err)}
let g=(S-eu(4n*vl))/4n,last=wl+(S-eu(4n*max(0n,vl-wh)))*S/(4n*(S+4n*wh));
let reserve=max(P,g,last,lo(kl,ml)),gap=B+reserve-hi(ku,vh);
if(gap>0n){margin=min(margin,gap);continue}
if(d>=55||nodes>=2000000)throw Error("uncertified "+n+" "+b.map(String).join(","));
let widths=[mh-ml,vh-vl,uh-ul],i=0;for(let j=1;j<3;j++)if(widths[j]*spans[i]>widths[i]*spans[j])i=j;
let a=b.slice(),c=b.slice(),j=2*i,x=(b[j]+b[j+1])/2n;if(x===b[j]||x===b[j+1])throw Error("resolution");a[6]=c[6]=d+1;a[j+1]=x;c[j]=x;stack.push(a,c)}
return {n,nodes,maxdepth,margin:String(margin),F:String(F)}}
for(let n of [34,36,37,38,39,40,41]){console.log(cert(n))}
```

The actual output (margin and F are scaled integers, divided by 2^50):

| n | nodes | maximum depth | minimum terminal positive margin | F(M0) lower |
|---:|---:|---:|---:|---:|
|34|105087|29|37916641|640987118081|
|36|3709|21|13088081324|4908720016070|
|37|4339|21|5857310802|4908720011595|
|38|2209|19|53721798982|7771295073540|
|39|2427|19|69905511326|7771295072159|
|40|1425|16|154781778890|12961645944402|
|41|1601|16|85828021814|12961645944062|

All 120,797 nodes resolve, and all terminal margins and concavity exit values are strictly positive. For clarity on monotone interval evaluation: the product in (P) decreases with M at fixed w and decreases with w for w≥M/R. If the lower bound w_lo is at least M_lo/R, use (P) at those endpoints; otherwise use plain AM-GM. If actual w>M_lo, the bound at (M_lo,w_lo) is still valid by increasing M to at least w and continuity at that endpoint. The lower reserve for (C) uses w_lo in its additive term, w_hi in the denominator and max(0,V_lo−w_hi) in the exponential. No evaluation assumes jointly attained extremizers.

## 6. Distinct bridges and unresolved cases

* The earlier [full-quarter J capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/joint_incidence_clocked_frames_20261102/STABILITY_42.md) pays grouped incidences; the new majority-order reserve pays ordered long-arc contacts or an actual majority triangle. They compete by max, not addition.
* [S137 last matching](https://github.com/eliottcassidy2000/each-problem/commit/0781f317ed86ad10fb30b08f73b9dd58793b6021) (asymptotic recovery) and [S136 lifetime reserve](https://github.com/eliottcassidy2000/each-problem/commit/6037495766c7548c1712684d630ab2326f92f430) retain named components before coarse optimization. Here the entire residual three-coordinate continuum is certified, not a single-edge or matching-support special case.
* [Shannon S138 actual transitive-order repair](https://github.com/eliottcassidy2000/each-problem/commit/c4e6e11d8d0290a464fa9dbef85a2397b1cec55d) prices long arcs in a supported order. Our majority-order test is different: majority need not be transitive, so one entire branch charges its triangle instead.
* Euclid S128's invisible centered-mod4 modules illustrate why coarse entropy or aggregate variance is not enough: the ordered adjacent edges retained in (A) are essential.

Order35 is not claimed: the same coarse scalar certificate leaves a very narrow region, requiring another physical bound (or a tighter exact certificate). Orders12..33 remain unresolved. The seven proved orders were not inferred from a grid trend. No exact spectrum completeness, general determinant stability for other graph types, or absolute-shtuka conclusion follows.
