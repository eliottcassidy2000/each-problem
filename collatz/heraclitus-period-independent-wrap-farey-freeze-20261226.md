# Exact period-independent mechanical wrap cutoff by Farey parents

26 Dec 2026. Independent extension of the peer's two-sided absolute-height CRT bank and Euler's 1,000-step frozen-word check. This is a conditional statement in the normalized small-peak rank model, not an unrestricted cycle exclusion. The [previous finite rank fence](https://github.com/eliottcassidy2000/math/commit/01fb0116d5b3689c51895a5e48a83a8dacf16e7e) and [polynomial receipt compiler](https://github.com/eliottcassidy2000/each-problem/commit/f9c4638b26b348ff045238842985c3d699dbb990) give the relevant distinction between fixed period and fixed height.

Put A=ln(9/8), B=ln(3/2), ρ=A/B. The conservative outward period gate from the positive rank-height corrections is
    ρ < r/k < ρ + 1/(B M₀)
for all permitted M≥M₀. No period limit is imposed in this gate. The exact first possibly unstable floor index t is the *smallest denominator of a rational within that interval*: a floor can differ only if an integer lies between tρ and t times the upper endpoint. Negative indices follow from nonintegrality and floor(−x)=−floor(x)−1 away from a crossing. For rational slope inside the interval, equality at a crossed integer is already at or after the first such index.

## Exact first unsafe indices

Use 256-bit integer outward enclosures of both logarithms via 180 positive atanh series terms (each rounded down), plus 181 ulps. Since |(a−b)/(a+b)|≤1/5, the series tail is less than one ulp. The containing interval is [A_lo/B_hi,(A_hi M₀+2^256)/(B_lo M₀)] in exact rational arithmetic.

The table gives the unique least-denominator rational p/q in the actual open gate, not merely the numerical slope approximation. All earlier absolute floor indices are frozen.

| M₀ | p | first unsafe q |
|---|---:|---:|
|3·2^70|12244359235|42150895613|
|2^100|401979227855039|1383803280083369|
|2^128|4663444374682431007|16053788790546801480|
|2^160|297740913633156167938297|1024965531425819377350879|
|2^200|434829864926942338491739147327|1496890763671753410545517508538|

In particular the current absolute-height scan's **wrap freeze holds for all |t|<42,150,895,613** at the standing minimum, even using the weaker 1/(B M₀) gate. For M₀=2^100, it reaches 1,383,803,280,083,369. This is a sharp label bound in that outward interval, not a claim that a bank of that many steps is practical or that the crossed fraction is realizable.

Each row has an elementary certificate: find the two Farey parents of p/q (their numerators and denominators sum to p,q; determinant one). The complete outward interval lies strictly between the parents, so every rational in the true gate has denominator at least the sum q. Independently verify p/q is in the true gate by
    p B_lo − q A_hi > 0,
    M₀(p B_hi − q A_lo) < q·2^256.
Thus the minimum denominator is exact without relying on search correctness. At the first row the parents are 11125094063/38297853692 and 1119265172/3853041921, with determinant one. The threshold q/(pB−qA) has integer part 7648654732809329316353, so this particular period becomes impossible above that height under the conservative gate. The other rows can likewise compute an outward bracket for its disappearance height.

## Replay, entirely integer arithmetic

```js
const R=1n<<256n;
function logs(a,b){let n=BigInt(a-b),d=BigInt(a+b),s=0n,p=n,q=d;for(let i=0;i<180;i++){s+=2n*R*p/(q*BigInt(2*i+1));p*=n*n;q*=d*d;}return [s,s+181n]}
let [al,au]=logs(9,8),[bl,bu]=logs(3,2);
function gc(a,b){while(b)[a,b]=[b,a%b];return a}
function rat(n,d){let g=gc(n,d);return [n/g,d/g]}
function simplest(x,y){let a=x[0]/x[1],b=y[0]/y[1];if(x[0]%x[1]===0n)return [a,1n];if(a!==b)return [a+1n,1n];let z=simplest([y[1],y[0]-a*y[1]],[x[1],x[0]-a*x[1]]);return [a*z[0]+z[1],z[0]]}
function egcd(a,b){if(!b)return[a,1n,0n];let[g,x,y]=egcd(b,a%b);return[g,y,x-a/b*y]}
const cmp=(x,y)=>x[0]*y[1]-x[1]*y[0];
let expected=[42150895613n,1383803280083369n,16053788790546801480n,1024965531425819377350879n,1496890763671753410545517508538n];
let idx=0;
for(let M of [3n*(1n<<70n),1n<<100n,1n<<128n,1n<<160n,1n<<200n]){
 let l=rat(al,bu),u=rat(au*M+R,bl*M),[p,q]=simplest(l,u);
 let [,inv]=egcd(p,q),q1=(inv%q+q)%q,p1=(p*q1-1n)/q,q2=q-q1,p2=p-p1;
 let dl=p*bl-q*au,du=p*bu-q*al;
 if(q!==expected[idx++]||p2*q1-p1*q2!==1n||cmp(l,[p1,q1])<=0n||cmp([p2,q2],u)<=0n||dl<=0n||M*du>=q*R)throw Error("certificate");
 console.log(String(M),String(p),String(q),[p1,q1,p2,q2].map(String),[q*R/du,q*R/dl].map(String));
}
```

The new cutoff is independent of the yet-unknown integer period, so forward and reverse prefix labels of any practically enumerable size can be frozen over these height intervals. It separates an actual rational period gate from the more difficult simultaneous forward/backward residue test. The next target is a sharper integer intersection or an asymptotic obstruction, not another finite label census. No unrestricted Collatz claim.
