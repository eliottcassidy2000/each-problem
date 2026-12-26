# Transfer433 — exact balanced chambers, and why the archived maximizer argument fails

Final-index4144 [S128c77/THM-1149](https://github.com/eliottcassidy2000/math/commit/f837f92de9acab8e1dc88e6ea756679218db7350) incorrectly infers proportional offsets from positive bad mass via exact balance. The sharp global maximizer is now proved independently by [432](https://github.com/eliottcassidy2000/each-problem/commit/e0c4531cc67a3273581245bb94d96df5658c556d). Here we identify the exact balance subset and its local width.

Normalize gcd(x,y,B)=1 for E={0,x,y,B}. Four phases are perfectly equally spaced iff t=1/4 or3/4 and (x,y,B) give residues 1,2,3 mod4 in some order. Not proportional! Example {0,1,3,6} perfectly balances at1/4 but is not arithmetic. Its continuum bad mass is 4/105, strictly positive. Proof: equal spacing implies every 4et integral. Bezout gives 4t integral. To obtain four distinct phases t must be1/4 or3/4, and the residue condition is sufficient. The exact-balance point can be isolated while its entire bad neighborhood has positive measure. Thus neither affine ratio constancy nor a grid around it establishes the global theorem.

At t=1/4, order the offsets as (e0=0,e1,e2,e3) by residues 0,1,2,3. Let δ_i=e_(i+1)−e_i cyclically including δ_3=−e3, and M+=max δ_i, M−=−min δ_i. Each gap is 1/4+δ_i s at t=1/4+s until the phase order changes. The connected bad chamber containing the balanced point has exact width
  (1/28)(1/M+ +1/M−).
Indeed the constraints all gap<=2/7 reduce to −1/(28M−)<=s<=1/(28M+). Throughout this range every gap is ≥1/7 by the sum constraint, so the order cannot change before either endpoint. Immediately beyond the endpoint one gap exceeds2/7. This proves maximality of the chamber locally without a wrapping assumption.

Because δ_i≡1 mod4 and sum δ_i=0, M−≥3. If M+=1, all positive slopes are 1, and some negative slope must then be −3; the only possible four slopes are (1,1,1,−3) up to rotation, hence E={0,1,2,3}. Otherwise M+≥5, so any non-arithmetic perfectly balanced chamber has width ≤(1/28)(1/5+1/3)=2/105; the reflected pair has total ≤4/105. Equality requires slopes multiset {5,1,−3,−3}; up to reflection and shift of the offset origin the primitive sets are {0,1,3,6},{0,2,3,5},{0,3,5,6}. Direct clipping gives 4/105 for each. This is a local sharp theorem, NOT a global second-max proof: other non-balanced chambers can also contribute, e.g. {0,1,9,10} has total 4/105 without exact balance (finite clipping). The 4/105 second maximum observed through span60 is not asserted beyond that bank.

Exact continuum replay for the three balanced extremizers and nonbalanced witness:
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function mass(a,b,c){let e=[0n,BigInt(a),BigInt(b),BigInt(c)],d=[];for(let j=1;j<4;j++)for(let i=0;i<j;i++)d.push(e[j]-e[i]);let D=7n*d.reduce((x,y)=>x/gcd(x,y)*y,1n),B=new Set([0n,D]);for(let v of d){let h=D/(7n*v);for(let j=0n;j<v;j++)for(let s of [0n,2n,5n])B.add((7n*j+s)*h)}let S=[...B].sort((x,y)=>x<y?-1:1),num=0n;for(let i=1;i<S.length;i++){let x=S[i-1]+S[i],P=e.map(v=>v*x%(2n*D)).sort((x,y)=>x<y?-1:1),G=2n*D-P[3];for(let k=1;k<4;k++)if(P[k]-P[k-1]>G)G=P[k]-P[k-1];if(7n*G<=4n*D)num+=S[i]-S[i-1]}let g=gcd(num,D);return [num/g,D/g]}

for(let E of [[1,3,6],[2,3,5],[3,5,6],[1,9,10]]){let [a,b]=mass(...E);if(105n*a!==4n*b)throw Error(E);console.log(E,a.toString(),b.toString())}
```
