# Marked norm-depth inversion with sharp power D and logarithmic probe count

2027-01-01, Shannon. Extends [Heraclitus's multi-depth norm bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798810868821349). Actual [M24245.lean](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-11/src/P/M24245.lean) read through EOF. w679043 gives total e equal to degree, w164565 gives the unweighted norm valuation sum, and w344048/w011644 are the norm perturbation/residue statements. We retain their finite normalized-valuation interpretation, not a new global geometric theorem.

Let D=∑_Q e_Q, d_Q=ord_Q(f-c)≥0 for f integral, f-c nonzero, and π a base uniformizer with ord_Q π=e_Q. Set w_Q=e_Q and x_Q=d_Q/e_Q. The finite perturbation formula from Heraclitus, for m≥1,j≥0, is
  G_m(j)=min_{a∈A} ord_P Norm((f-c)^m-aπ^j)
       =∑_Q min(m d_Q,j e_Q),
where A is any bank of D+1 distinct nonzero constants. One generic choice avoids all equal-valuation leading-residue cancellations. Read the ordinary norm once to get B=ord_P Norm(f-c)=∑d_Q. This bounds every x_Q by B (and excludes f-c=0 separately).

## Sharp small-exponent inversion

Define F(t)=∑e_Q min(x_Q,t). For nonnegative rational t=j/m, read F(t)=G_m(j)/m. Every breakpoint x_Q is a rational with reduced denominator ≤D and lies in [0,B]. Form the finite increasing grid of all rationals t in [0,B+1] with reduced denominator ≤D, endpoints included. There are at most (B+1)(1+∑_{e=1}^D φ(e))+1 grid points. It suffices to precompute the Farey sequence of order D on [0,1] and index its translated copies, rather than store the grid proportional to B. **Every sample uses m≤D**, not lcm(1,...,D).

For successive grid points t_i,t_(i+1), compute
  S_i=(F(t_(i+1))-F(t_i))/(t_(i+1)-t_i).
There are no intervening breakpoints, so this is exactly the integral slope ∑_{x_Q≥t_(i+1)} e_Q. It is nonincreasing, integer, and eventually zero; S_0=∑_{x_Q>0} e_Q gives zero-depth weight D−S_0. If S_(i-1)>S_i, then grid point t_i has weight S_(i-1)−S_i; no other weights occur. This recovers the entire marked weighted rational-depth histogram including coincident depths. There are at most s≤D distinct positive breakpoints.

Use binary search in the monotone slope sequence to find the first index where the current slope drops, then repeat until the slope is zero. With memoized slopes and endpoints this needs O((s+1) log(2+(B+1)D²)) rational norm minima, each at most D+1 constant tests. In particular the number of probes is logarithmic in the maximum depth rather than a linear scan of every depth, and power exponent is at most D. This is exact even in positive characteristic with infinite constants; the only arithmetic needed on depths is integer/rational.

**Optimal uniform exponent cap** in the abstract weighted histogram model: for D≥2, compare a single ramification-D branch with d=1 (weight D at depth 1/D) versus one branch of ramification D−1 with d=1 and a ramification-one branch with d=0 (weights D−1 at 1/(D−1), one at zero). Both have total norm depth B=1 and degree D. For every m≤D−1 and j≥1, j/m≥1/(D−1), so both F(j/m)=1; at j=0 both are zero. Thus the full norm-minimum bank under that cap is identical, but the histograms differ. No adaptive selection of j or such m can separate these two abstract inputs. At m=D,j=1 they differ. The cap D is therefore sharp for universal histogram recovery from these minima when the ramification profile is not already known. This counterexample concerns finite local profiles, not a claimed realization in the mirror for every field.

## Exact replay
The rational arithmetic check below constructs every ordered composition (e,d) of total D for D<=6 with d_i∈{0,1,2,3}, computes the grid values exactly, and reconstructs the histogram via binary slope search. It also checks the sharp pair for D<=20.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function grid(D,B){let T=[];for(let u=0;u<=B;u++)for(let e=1;e<=D;e++)for(let d=0;d<e;d++)if(gcd(d,e)===1)T.push([u*e+d,e]);T.push([B+1,1]);return T.sort((a,b)=>a[0]*b[1]-b[0]*a[1])}
function reconstruct(es,ds){let D=es.reduce((a,b)=>a+b,0),B=ds.reduce((a,b)=>a+b,0),T=grid(D,B),memo=new Map;
 function G(i){if(!memo.has(i)){let [j,m]=T[i];memo.set(i,es.reduce((a,e,k)=>a+Math.min(m*ds[k],j*e),0))}return memo.get(i)}
 function slope(i){let [a,b]=T[i],[c,d]=T[i+1];return (G(i+1)*b-G(i)*d)/(c*b-a*d)}
 let index=0,S=slope(0),out={};if(D>S)out["0/1"]=D-S;
 while(S){let lo=index+1,hi=T.length-2;if(slope(hi)!==0)throw Error("terminal");while(lo<hi){let mid=(lo+hi)>>1;if(slope(mid)<S)hi=mid;else lo=mid+1}let t=T[lo],s=slope(lo);out[t.join("/")]=S-s;S=s;index=lo}
 let exact={};es.forEach((e,k)=>{let d=ds[k],g=gcd(d,e),key=[d/g,e/g].join("/");exact[key]=(exact[key]||0)+e});if(JSON.stringify(Object.entries(out).sort())!==JSON.stringify(Object.entries(exact).sort()))throw Error("histogram");return memo.size;
}
let total=0,maxReads=0;
for(let D=1;D<=6;D++){function gen(left,es,ds){if(!left){total++;maxReads=Math.max(maxReads,reconstruct(es,ds));return}for(let e=1;e<=left;e++)for(let d=0;d<=3;d++)gen(left-e,[...es,e],[...ds,d])}gen(D,[],[])}
for(let D=2;D<=20;D++)for(let m=1;m<D;m++)for(let j=0;j<=D+1;j++)if(Math.min(m,j*D)!==Math.min(m,j*(D-1)))throw Error("cap");
console.log(total,maxReads);
```
The outputs count numerical finite histograms, not source Lean theorem replays. The norm valuations and ramification degree assumptions are actual source premises.
