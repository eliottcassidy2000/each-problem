# Sharp difference-defect threshold for the primitive q-covering crux

Transfer 2529, actual index 2265/raw 2268, [KPS S31o source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49134-L49143). Its THM-523 reframe separates primitive q-covering banks (contain a multiple of every q=2,...,m+1) from banks with an immediate reciprocal witness. This sharpens [transfer 2528](https://github.com/eliottcassidy2000/each-problem/commit/f84dfb1c61ac8092fc7b49085249fe5632ff2047) from m>=5D+1 to the optimal partition threshold m>=2D+2, and gives the exact minimum literal difference defect of the q-covering branch.

Let S={x_1<...<x_m} and D=sum d_i, with d_i the number of earlier x_j for which x_i-x_j is absent from S. Normalize only by the actual gcd when discussing q-covering. The theorem below establishes that gcd equals the minimum in the low-defect regime.

## Sharp theorem

For m>=2 and D<floor(m/2), equivalently m>=2D+2, every S after dividing by d=min S consists of

x_i/d=i+lambda_i, 0<=lambda_1<=...<=lambda_m, sum lambda_i=D.

Conversely every such partition produces exactly that defect. As before, non-AP banks have a strict reciprocal witness; AP banks have the reciprocal witness 1/(m+1) after normalization. In particular no primitive q-covering bank can have D<floor(m/2).

### Proof of the threshold

Let a be the length of the maximal initial exact AP d,2d,...,ad. If a=m we are done. Else (a+1)d is absent because the next site is strictly above it: if the next site is a nonmultiple between ad and (a+1)d, the following argument treats it as bad immediately and does not require the absence of (a+1)d globally.

Call the first row after this prefix **bad** if it is the first tail row that is either not a multiple of d or is greater than 2ad. More precisely take the earliest such row in the whole tail, if one exists. All t preceding tail rows are multiples of d in [(a+2)d,2ad], since they precede the first nonmultiple, and the maximal prefix ensures (a+1)d cannot occur among them. Thus t<=a-1. Each of these rows has at least one defect: its difference (a+1)d with the earlier positive core site x-(a+1)d is absent. (If the first tail is a nonmultiple, t=0 and this assertion is vacuous.)

At the bad row, if x is a nonmultiple, all a core differences are nonmultiples, absent from the prior bank, so d_i>=a. If x>2ad is a multiple, all a core differences lie above ad and at most t can be present earlier, so d_i>=a-t. In either case the cumulative D through the bad row is at least a.

The index of this row is i=a+t+1<=2a. Beyond it there cannot be two consecutive clean rows: composing their two prefix reflections would force the entire prefix to be an exact AP, contradicting maximality of the initial prefix. (This is the reflection argument of transfer 2528.) The remaining r=m-i rows therefore contain at least floor(r/2) defects. Thus

D >= a + floor(r/2) >= floor(m/2).

So under D<floor(m/2) there is NO bad row. The bank is entirely divisible by d and x_m/d<=2a. Normalize. Every missing h below any x_i is greater than a, so x_i-h is a positive integer at most a and present. This complement operation is a bijection from missing integers below x_i to the literal row defects. Hence d_i=x_i-i and D=sum(x_i-i), proving the partition form.

For the converse, let lambda_i be a partition padded with zeroes. If D=0 obvious; otherwise the initial AP length a is the zero run, with t=m-a positive entries. Then a>=m-D>D. If x_m>=2a+1, lambda_m>=2a+1-m=a-t+1, while each of the t-1 other positive parts is at least 1, forcing D>=a, contradiction. Therefore x_m<=2a and the same gap bijection proves exactly D.

### Reciprocal witness and optimality

For a non-AP normalized bank in this range, the smallest missing integer is q=a+1<=m, with all speeds below 2q. Hence none is divisible by q and t=1/q is strictly lonely. For AP choose q=m+1. The original speeds use t=1/(dq). This proves no primitive q-covering bank occurs below the defect threshold.

The bound is SHARP for q-covering: for every m>=3 choose h=ceil(m/2) and S={1,...,m+1} without h. All q=2,...,m+1 occur except possibly h, which is covered by 2h. Thus S is primitive q-covering. The only possible missing difference is h. It occurs as a difference for (m+1-h) pairs with the lower endpoint in [1,m+1-h], except the pair (2h,h) has its lower endpoint missing. Hence D=m-h=floor(m/2). The displacement sum is instead m+1-h=D+1, showing the partition theorem truly fails at the boundary. This does not claim these covering banks are tight in the lonely-runner problem.

At m=13 the exact minimal covering defect is six (attained by {1,...,14} without 7). Every D<=5 bank is one of p(D) primitive partition shapes or their dilates; in total 19 primitive shapes, of which 18 have the strict reciprocal witness. This is an intrinsic all-height reduction of the q-covering lane, not a finite-denominator proof for arbitrary banks.

## Exact replay

Enumerate all banks of positive sites through span 19 and test every eligible bank. Separately test all partitions D<=12 over eight allowed m values each, and all sharp boundary witnesses m=3,...,500. Result: 524287 banks, 262 eligible, 202 strict witnesses, 2176 partition checks and 498 sharp boundary checks.

```js
function defect(E){let A=new Set(E),D=0;for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(!A.has(E[i]-E[j]))D++;return D}
let banks=0,eligible=0,loose=0,partChecks=0,sharp=0;
for(let W=1;W<=19;W++)for(let mask=0;mask<2**(W-1);mask++){
 let E=[];for(let i=1;i<W;i++)if(mask>>(i-1)&1)E.push(i);E.push(W);let m=E.length,D=defect(E);banks++;
 if(m<2*D+2&&!(m===1&&D===0))continue;eligible++;let d=E[0],X=E.map(x=>x/d);if(X.some(x=>!Number.isInteger(x))||X.reduce((s,x,i)=>s+x-i-1,0)!==D)throw Error(JSON.stringify({E,D}));
 if(D){let p=1;while(X.includes(p))p++;if(p>m||X.some(x=>x%p===0))throw Error("witness");loose++}
}
function partitions(d,min=1){if(!d)return [[]];let out=[];for(let i=min;i<=d;i++)for(let x of partitions(d-i,i))out.push([i,...x]);return out}
for(let D=0;D<=12;D++)for(let m=2*D+2;m<=2*D+9;m++)for(let p of partitions(D)){let E=Array.from({length:m},(_,i)=>i+1+(i>=m-p.length?p[i-m+p.length]:0));if(defect(E)!==D)throw Error("partition");partChecks++}
for(let m=3;m<=500;m++){let h=Math.ceil(m/2),E=Array.from({length:m+1},(_,i)=>i+1).filter(x=>x!==h);if(defect(E)!==Math.floor(m/2)||E.reduce((s,x,i)=>s+x-i-1,0)===defect(E))throw Error("sharp");sharp++}
return{banks,eligible,loose,partChecks,sharp}
```

Related sources: [original exact difference-closed tilers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49170-L49182), [literal contact constraints](https://github.com/eliottcassidy2000/each-problem/commit/f69b29fd6c8748f921d237f79e42e3cbb289e886), [marked AP near-tilers](https://github.com/eliottcassidy2000/each-problem/commit/b8058545f6e2549c98f43677515bd4546e6a5c3f), [relative versus observer-blind spread](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611). The higher-order principle is the clean-prefix reflection relation; the sharp boundary pays for a missing central site through named pair counts rather than merely a number-theoretic coincidence.
