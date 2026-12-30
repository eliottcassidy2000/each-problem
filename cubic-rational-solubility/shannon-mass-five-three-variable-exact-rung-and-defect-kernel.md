# Mass-five three-or-more-variable height rung and a bounded-defect sparse cubic kernel

30 Dec 2026. Continue the [exact mass-four theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/2d8c42830a602f92fac830a8d013090ea7131557) and [minimum-support functional-digraph shell](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079). The mass-five general bivariate problem remains under study, with a new witnessed lower bound 25 from [Weil](https://github.com/eliottcassidy2000/each-problem/commit/dc6da8c84f67f4708ea3226b3adefae9f1bdb909).

## 1. Complete three-or-more-active-variable mass-five branch

For coefficient mass S<=5, total degree<=3 and at least three **active** variables, every soluble affine polynomial has least rational height <=11, and 11 is attained. As before a zero constant solves at origin and a linear-only active variable has witness height<=S−1, by the three-point interpolation argument (a nonzero constant denominator coefficient is ensured by choosing the other variables from {-1,0,1}). Thus restrict to nonzero constant, all variables appearing with exponent>=2 somewhere. Then r<=S−1. r=4 at S=5 is the already-proved saturated shell; r=3,S<=4 similarly covered. Remaining r=3,S=5. Normalize constant positive. There are either four distinct unit nonconstant monomials, or three marked nonconstant monomials with one excess unit in constant or one coefficient. Enumerate all degree<=3 monomials in x,y,z; each variable must be marked with an exponent>=2. Quotient by the 48 variable permutations and sign changes, which preserve heights exactly.

Raw labeled signed inputs 13,824; 624 canonical forms. Exact enumeration at increasing reduced rational heights (integer common-denominator verification):
{"1":{"found":556,"remaining":68},"2":{"found":44,"remaining":24},"3":{"found":4,"remaining":20},"4":{"found":10,"remaining":10},"5":{"found":2,"remaining":8},"6":{"found":1,"remaining":7},"7":{"found":0,"remaining":7},"8":{"found":0,"remaining":7},"9":{"found":0,"remaining":7},"10":{"found":1,"remaining":6},"11":{"found":2,"remaining":4}}
At height five only eight forms remained. Four are strictly positive definite quadratics (including constants); the exact list:
- 1+x²+y²+2z²;
- 2+x²+y²+z²;
- 1+z+z²+x²+y² (complete square z+1/2);
- 1+x²+y²+yz+z² (positive binary form).
The other four are all soluble, with exact least heights determined by the same replay:
|polynomial|least height|one witness (x,y,z)|
|--|--:|--|
|1−z+z²+z(x²+y²)|10|(-8/5,-7/10,-5/4)|
|1+x²+y²+z²+xyz|11|(-10,-5/2,-11/2)|
|1+z²+z(x²+xy+y²)|6|(-5/3,5/6,-4/3)|
|1+z²+z(x²+xy−y²)|11|(-11/5,9/10,-5/4)|

Thus 620 soluble canonical forms, 4 proven insoluble. No failure inferred merely from search. The complete mass-five maximum may be larger (indeed bivariate 25 already proved). The result addresses active three-or-more-variable inputs; unused variable padding is not a new arity regime. Replay uses integer arithmetic in the exact-safe range: at height<=11, each product after clearing denominators is bounded by 5*11^9 <2^53. The degree-two forms are included.

```js

const mons=[];for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)for(let c=0;c<=3-a-b;c++)if(a+b+c)mons.push([a,b,c]);
const ix=new Map(mons.map((x,i)=>[x.join(","),i])),perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],trans=perms.flatMap(p=>Array.from({length:8},(_,s)=>mons.map(m=>[ix.get(p.map(i=>m[i]).join(",")),((m[0]*(s&1)+m[1]*((s>>1)&1)+m[2]*((s>>2)&1))%2?-1:1)])));
function canonical(terms){let best=null;for(let M of trans){let key=terms.map(([i,c])=>[M[i][0],c*M[i][1]]).sort((a,b)=>a[0]-b[0]).map(([i,c])=>String.fromCharCode(65+i,70+c)).join("");if(best===null||key<best)best=key}return best}
let bank=new Map(),raw=0;function subsets(i,left,a){if(!left){if(![0,1,2].every(k=>a.some(i=>mons[i][k]>=2)))return;let n=a.length;for(let s=0;s<1<<n;s++)for(let c0=1;c0<=2;c0++){let b=5-c0-n;if(b<0||b>1)continue;for(let d=0;d<(b?n:1);d++){let terms=a.map((i,k)=>[i,((s>>k)&1?-1:1)*(1+(b&&k===d?1:0))]);raw++;let key=c0+":"+canonical(terms);if(!bank.has(key))bank.set(key,{c0,terms});}}return}for(let j=i;j<=mons.length-left;j++)subsets(j+1,left-1,[...a,j])}
subsets(0,3,[]);subsets(0,4,[]);
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function rationals(h){let a=[];for(let x=-h;x<=h;x++)for(let y=1;y<=h;y++)if(gcd(x,y)===1)a.push([x,y]);return a}
let hist={},left=[...bank.values()],witness=[];for(let h=1;h<=11;h++){let R=rationals(h),rem=[],found=0;for(let p of left){let ok=null;outer:for(let a of R)for(let b of R)for(let c of R){let v=[a,b,c],den=v.reduce((r,x)=>r*x[1],1)**3;if(p.c0*den+p.terms.reduce((r,[i,w])=>r+w*mons[i].reduce((z,e,k)=>z*v[k][0]**e*v[k][1]**(3-e),1),0)===0){ok=v;break outer}}if(ok){found++;witness.push({h,p,ok})}else rem.push(p)}hist[h]={found,remaining:rem.length};left=rem}return {raw,total:bank.size,hist,left:left.map(p=>({c0:p.c0,terms:p.terms.map(([i,c])=>[mons[i],c])}))};

```

## 2. Bounded surplus kernel, for every mass and arity

Let c=|c0|>0 and d=S−c−r>=0 after removing the simple zero-constant/linear-variable cases. Normalize c0=c. Choose for each active variable one distinct marked monomial with exponent>=2, and one unit of its coefficient. This is possible because no cubic monomial can mark two variables. The selected base has exactly r unit terms of form ±x_i², ±x_i³, ±x_i²x_j. All remaining d coefficient units are the extras; let D be their union of active variable supports (|D|<=3d). Denote by P the outside-D targets of base arrows emanating from D; |P|<=|D|. Retain all D and P.

**Kernel theorem.** Either a witness of height <=8(c+3) is directly constructed, or an equivalent polynomial is obtained by setting some variables to zero, with at most 6|D|+13<=18d+13 active variables and mass <=c+19d+13. If c=1, sharper bounds 6|D|+4<=18d+4 and mass<=19d+5 hold, or a height<=3 witness is directly constructed. Equivalence is rational solubility in both directions, and every witness on the smaller polynomial lifts by appending zeros. The kernel construction is finite and explicit; the remaining bounded-defect family is not automatically decided.

### Proof
Work with the **selected functional digraph**, not all terms. If i→j→k has three distinct vertices and i,j outside D, set x_i=1 and x_j=−c ε_i, where ε_i is the unit sign on i's outgoing monomial; all other variables zero. Only that term survives and cancels c. Extras vanish. Thus in the hard case every outside-to-outside arrow enters a loop or a mutually pointing two-cycle; no outside tails can enter a two-cycle or a vertex whose outgoing arrow goes to D (otherwise such a three-site path exists). Outside vertices consist of isolated loops, stars into square/cube loops, mutual pairs, and leaves into D. All interactions arriving from D have their outside endpoints in P; apart from these named targets, outside leaves have no incoming arrows, and unprotected isolated loops have no other incidences.

If there are two distinct outside mixed components (stars with at least one leaf or mutual pairs), choose only one leaf+center or both mutual vertices in each. A star, by setting its center to ±1, realizes a variable term +X² or −X² plus a constant of magnitude1 (square or cube loop sign determines that constant). A mutual pair can be sign-normalized to x²y+xy², then setting y=±1 realizes +X²+X or −X²+X. Complete squares; choose one positive, one negative. Their sum has form U²−V²+C with |C|<=2 and denominator dividing4. Solve U²−V²=−c−C using U=(q+1)/2,V=(q−1)/2 with q=−c−C. Undo the shifts and signs, giving height at most8(c+3) with only outside-D variables. Consequently at most ONE outside mixed component remains in the hard case.

Now exact rational compression:
- Any collection of unprotected leaves pointing to the same target has contributions x_target·Σ ε_i x_i². If signs all agree, retain at most four, by Lagrange four squares after clearing a common denominator; if both signs occur, retain one of each, because every rational value is a difference of rational squares. Unrepresented leaves are set to zero. This preserves their attainable sum for every value of the target. In particular leaves into D cost at most4|D| representatives beyond P.
- Unprotected isolated square loops cost at most four total by the same rule. Isolated cubes, signs absorbed into their variables, cost at most four: any rational q is (t+1)^3+(t−1)^3−2t^3 for t=q/6. These loops are independent of other terms.
- The one remaining mixed component is a star or mutual pair. Retain at most one center plus four unprotected leaves (or two mutual vertices), in addition to any protected P. Compression of star leaf sums is exact even when the center participates in other terms.
The kernel therefore has at most |D|+|P|+4|D|+4+4+5<=6|D|+13 active variables. It is literally a restriction, so any zero lifts. Conversely any original zero can be replaced by values of the retained representatives as above, preserving each local sum, every protected variable and all extra terms. The remaining selected base terms cost at most one unit per retained variable plus the d extras; hence mass bound c+19d+13.

For c=1 apply the small local witnesses in the saturated-shell theorem outside D: cube or negative square, star with two leaves, mixed component plus isolated positive square, or two mixed components all give height<=3. Thus hard residual has either only isolated positive square loops, or exactly one two-vertex mixed component and no other isolated loop. The independent representatives cost at most max(4,2)=4 beyond D,P and leaves to D. This proves the sharper bound. The case D empty includes the earlier full saturated-shell theorem.

This is an exact dimension kernel parameterized by excess coefficient units, **not** a bound on all cubic heights: d may grow with mass. It shows the difficult new arity is controlled by the surplus support, and a fixed surplus and fixed constant has a finite core family even at arbitrarily large ambient arity. In particular for c=1,d=1 the hard case reduces to 22 variables and mass<=24 by explicit restriction. For general d the unresolved decision problem remains on that growing core.

Archive lenses: [sparse grounded-rook repairs](https://github.com/eliottcassidy2000/abstract-structures/commit/3bd82d570a8d2a3771c95f467e7e7fca8f4264e1) keep named exceptional directions; [sparse cubic phase reconstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/309ba7c3cc69b2f06cf5278fc24bc79daa8b14b6) suggests a distinction between support and effective data; [quartic carry register](https://github.com/eliottcassidy2000/abstract-structures/commit/5490ee4a978b002186df58f61143d0ede728b43a) points to signed square sums. Here the precise transfer is four-square and four-cube compression, not numerical analogy.
