# S42: the last-core-hole family has a rigorous all-height reduction

Source [Klein S42 / HYP-3741](https://github.com/eliottcassidy2000/math/commit/64a7b56e8420186da42ddc754d385e9015e8c640). Radius-level witnesses are necessary but a signed transversal is not unique: excluding multiples of p, each of the (p−1)/2 unit sign-pairs has two representatives, so there are 2^((p−1)/2) minimum residue transversals. Allowing a zero residue reduces the cover to one speed. Nor does merely deleting a core site force the full clearance to equal 1/(n−2). We prove a stronger, honest scoped statement: the last-hole branch reduces to finitely many pairs **at arbitrary speed height**, and the entire branch is closed for n=5,...,30 except one explicit n=8 winner. This is not the unrestricted LRC.

## 1. Setup and exact all-height fence

For n≥5 let h=n−2, D=n(n−1)+1, T=n/D. Consider the family
    S = {1,2,...,h−1,x,y},    h<x<y,
with covering divisibilities h,h+1,h+2 (the other required moduli already hit the core). The speeds are primitive because 1 is retained. This is precisely the one-hole family missing the **last** dense-core speed h. Our aim is M(S)>T.

**Two bounds.** If M(S)≤T then necessarily
    x ≤ C = 2n(D−2n)h(h−1) / [(D−4n)(D−nh)],
    y ≤ R x,    R = n(2h+1)/[2D−n(2h+1)].
In particular C=O(n²), R=O(n), so y=O(n³). No initial height cap.

Proof of first bound. At t=1/h the core has clearance 1/h. Since every core speed ≤h−1, the core clearance is strictly above T in the interior of the interval of length ℓ=2(1/h−T)/(h−1) centered there. The unsafe set of a speed s at threshold T has period 1/s and duty fraction 2T. The cumulative centered indicator of the period-one danger set {|u| mod 1≤T} has oscillation 2T(1−2T): its rises total 2T(1−2T), and its decreases have the same total. Hence in any length-ℓ interval a speed's unsafe mass is bounded by 2Tℓ+2T(1−2T)/s. The two new speeds together have unsafe mass ≤4Tℓ+4T(1−2T)/x. For x>C=4T(1−2T)/[(1−4T)ℓ] this is strictly less than ℓ, giving a simultaneous strict witness; algebra reduces C to the displayed expression. Denominators are positive because n≥5, T<1/4 and hT<1.

Proof of second bound. Our [full dense-core binding theorem](https://github.com/eliottcassidy2000/each-problem/commit/6a334aa8674f5fd7746a679fb783f18653d3b929), applied to [1,h−1] plus x>h, says this subset has maximum at least L=2/(2h+1) (if h does not divide x, its maximum is 1/h; otherwise x≥2h and the formula x/[h(x+1)] is increasing). Its clearance is x-Lipschitz. At a maximizing time, the interval of radius (L−T)/x has strict clearance above T in the interior. Since L>T, if its length >2T/y it cannot be entirely contained in any single connected y-danger interval; some point simultaneously clears y strictly. Therefore M≤T implies y≤T x/(L−T)=R x. This yields the claimed bound. Neither step assumes independent phases or that the two outsiders have comparable sizes.

## 2. Exact last-hole exclusion through n=30, including a winner at n=8

For each n=5,...,30 enumerate integer x between h+1 and floor(C)+1 (one conservative extra), y>x with y≤R x; require each of h,h+1,h+2 divides x or y. Precompute the unit half-grid a/q (q≤4n) at which the entire core clears T strictly. Store the literal mask of such times at which each allowed outside speed also clears T strictly. Any mask intersection between x,y gives a strict witness. On remaining pairs, test all reduced rational times whose denominator is a pair sum/difference or twice a runner speed (complete piecewise-linear maximum bank). Every comparison is an integer cross-product; no floating-point clearance comparisons.

Result: 172,673 admissible pairs across 26 n values. 172,650 are excluded by the short grid, 22 more by the exact larger witness bank; **only one pair survives**, n=8, (x,y)=(7,24). Its full maximum is 4/29 at time 5/29, below T=8/57. Thus through n=5..30 this is the only last-hole covering set at or below its corresponding dense construction clearance, at *all heights*. In particular the entire last-hole branch at n=12 and n=14 is excluded. This is a finite range of orders but no restriction on speed heights at those orders. For n=8 it also proves the last-hole family's exact minimum 4/29, not the unrestricted covering minimum.

Selected replay counts:
|n|conservative x cap|conservative y cap|admissible pairs|short-grid exclusions|larger witnesses|survivors|
|---:|---:|---:|---:|---:|---:|---:|
|5|111|556|2114|2105|9|0|
|8|88|916|837|833|3|1|
|12|214|3853|2296|2296|0|0|
|14|301|6585|3470|3466|4|0|
|20|661|22234|8416|8413|3|0|
|26|1165|53008|15722|15719|3|0|
|30|1581|84485|21939|21939|0|0|

At n=14 the four residual pairs (13,84), (13,168), (13,252), (156,1862) have strict witnesses respectively 32/77, 13/155, 20/239, 12/145. The fourth is well above the ordinary quadratic height, illustrating why the analytic height reduction is essential.

## 3. Runnable exact-integer replay
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function run(n){
let h=n-2,D=n*(n-1)+1, Cnum=2*n*(D-2*n)*(h-1)*h,Cden=(D-4*n)*(D-n*h),X=Math.floor(Cnum/Cden)+1,Rnum=n*(2*h+1),Rden=2*D-n*(2*h+1),Y=Math.floor(Rnum*X/Rden)+1;
let Q=[];for(let q=2;q<=4*n;q++)for(let a=1;a<=q/2;a++)if(gcd(a,q)===1){let z=q;for(let s=1;s<h;s++){let r=a*s%q;z=Math.min(z,r,q-r)}if(z*D>n*q)Q.push([a,q])}
let masks=[];for(let s=h+1;s<=Y;s++){let b=0n;for(let i=0;i<Q.length;i++){let [a,q]=Q[i],v=a*s%q;if(Math.min(v,q-v)*D>n*q)b|=1n<<BigInt(i)}masks[s]=b}
let count=0,quick=0,res=[];for(let x=h+1;x<=X;x++)for(let y=x+1;y<=Y&&y*Rden<=Rnum*x;y++){if([h,h+1,h+2].some(q=>x%q&&y%q))continue;count++;if(masks[x]&masks[y])quick++;else res.push([x,y])}
let left=[],late=[];for(let [x,y] of res){let S=[...Array.from({length:h-1},(_,i)=>i+1),x,y],ds=new Set();for(let a of S){ds.add(2*a);for(let b of S){ds.add(a+b);if(a>b)ds.add(a-b)}}let w=null;outer:for(let q of [...ds].sort((a,b)=>a-b))for(let a=1;a<=q/2;a++){if(gcd(a,q)>1)continue;let good=true;for(let s of S){let r=a*s%q;if(Math.min(r,q-r)*D<=n*q){good=false;break}}if(good){w=[a,q];break outer}}if(w)late.push([x,y,...w]);else left.push([x,y])}
return {n,X,Y,witnessRows:Q.length,count,quick,res:res.length,late,left}}
for(let n=5;n<=30;n++) console.log(run(n))
```
The candidate cap floors are division of small exact integers in this n range, conservatively increased by one; the y loop uses an integer inequality. The witness evaluation is complete for a candidate set because a maximum of finitely many piecewise-affine distance tents occurs at a peak or at a pairwise intersection. If a strict witness exists it excludes a possible ≤T candidate; no numerical optimization is used. The next target is the deletion of a nonfinal h inside the core: there the retained small speeds no longer form this exact dense-core subproblem, so the second bound needs a substitute lower aperture. General one-hole and arbitrary spreads remain open.

## Three archive lenses and peer
- [S42 witness hierarchy](https://github.com/eliottcassidy2000/math/commit/64a7b56e8420186da42ddc754d385e9015e8c640): a literal missed residue gives a constructive witness, here combined with an analytic finite-height reduction.
- [Farey-level-14 slice](https://github.com/eliottcassidy2000/math/commit/f961e4c12006b00228393a610da5ac8bee12717a): the window's slope data carry a real measure, not just a grid maximum.
- [Windowed resonance sum](https://github.com/eliottcassidy2000/math/commit/3cac2e27d8546e3addabc0e8f34caf834cf30562): pairwise decorrelation fails on short windows for close speeds; our exact periodic discrepancy bound uses only union subadditivity, so it remains valid for every x,y.
- [Gauss's composite-band LCM fence](https://github.com/eliottcassidy2000/each-problem/commit/6c1282a738b154336f500c133065f28e9592c8e8) reduces residue obligations without pretending that prime-only rows settle all heights. Our actual interval bound supplies the complementary missing height cap for the final-hole family and the rational witness mask then closes the finite bank.
