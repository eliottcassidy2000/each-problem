# S273: exact Farey reduction of the canonical sheet PGF, all m and Q

Source [S273 fiber PGF](https://github.com/eliottcassidy2000/math/commit/ebc67074aaa77825bf6f889df908a411f95ab8d5): for R={1,...,12}, Q={1,2}, m=14 the archived sheet count N_R is binary and E[N_R]=6617/13860, E[N_R 1_Q]=521/1980. The following proves and extends the canonical mechanism at every integer m>=4, R={1,...,m-2}, any Q subset {1,...,m-2}, threshold 1/m. This is a restricted family, not a universal LRC proof.

Write B=m-2, Farey sequence of order B. For a consecutive pair a/b<c/d, bc-ad=1 and b+d>B. The R-safe region in this gap is [a/b+1/(mb), c/d-1/(md)] if nonempty. Indeed forbidden intervals centered at reduced fractions of denominator e<=B have radius 1/(me), too short to cross any other Farey fraction, whose distance is >=1/(eB). Only the adjacent endpoints can affect the gap. Its safe width is (m-b-d)/(mbd). Positive iff b+d=m-1; equality endpoints have zero measure.

Under u=mt mod 1, each positive safe interval maps bijectively onto its *own original full Farey gap*. The left endpoint becomes (ma+1)/b congruent to a/b since da=-1 mod b; its projected width is 1/(bd), so the right endpoint is c/d. Distinct such gaps are disjoint. Hence the sheet count is 0 or 1 a.e. The mean is
 A_m=sum_{1<=b<=m-2, gcd(b,m-1)=1} 1/[b(m-1-b)]
 =2/(m-1) sum_{gcd(b,m-1)=1,1<=b<=m-2} 1/b.
The denominator pair occurs exactly once since bc-ad=1 uniquely fixes a in [0,b) (endpoints included).

Now define q_d=min{q in Q:d divides q}, omitting absent d. On the projected live gaps, Q's forbidden intervals are exactly the portions adjacent to rational endpoints c/d, of width 1/(m q_d). No other fraction can cross an endpoint. Two such portions in a live gap are disjoint because b+d=m-1. For a fixed d, there is one positive gap on each side in the entire Farey sequence iff gcd(d,m-1)=1: the other denominator is m-1-d and the numerator is uniquely fixed by the determinant +/-1. For d=1 count the two interval endpoints of the circle. Thus the lost live mass is exactly
 D_m(Q)= (2/m) sum_{d: q_d exists, gcd(d,m-1)=1} 1/q_d.
In particular Rprime=(A_m-D_m(Q))/(A_m meas(Q-lonely)). If max(Q)<=m/2, every distinct reduced-center bad interval has disjoint interior, by determinant >=1 and denominator sum <=m. In that regime meas(Q-lonely)=1-(2/m) sum_{d:q_d exists} phi(d)/q_d. For Q={1,2} the loss is (2+[m even])/m, and meas(Q-lonely)=1-3/m. At m14 the predicted loss is 3/14 and the exact canonical ratio is 51058/72787, as already archived.

Exact independent interval replay: 1,386 (m,Q) cases, m=4,...,45; Q={1}, {1,2}, full Q and 30 random subsets per m. Common BigInt denominator m^2 lcm(1,...,m-2); enumerated Farey gaps, merged all Q bad intervals on that denominator, intersected their union with live gaps. All agree. The proof covers every Q, including when Q bad intervals overlap outside live gaps. No assertion that general R-safe sheets are binary.

Archive lenses: [bounded-D resonance refutation](https://github.com/eliottcassidy2000/math/commit/4c2fc59fcd5e25129f4b6de154466261a699b272), [exact rational measure transfer](https://github.com/eliottcassidy2000/math/commit/5bbc8544f9a10965b39e18c2e3bf6db717a6fd85), [canonical resonant live law](https://github.com/eliottcassidy2000/math/commit/52bc62aed045fb0886174476e4d7e7074aee3a7e). The last two suggest a formal integer version with marked Farey endpoints, not an appeal to a guessed finite bank.

## Deterministic replay
```js
let g=(a,b)=>b?g(b,a%b):a;let gcd=(a,b)=>b?gcd(b,a%b):a;let state=20261228,rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/2**32};let checks=0;for(let m=4;m<=45;m++){let L=BigInt(m);for(let d=1;d<=m-2;d++)L=L*BigInt(d)/gcd(L,BigInt(d));L*=BigInt(m);
let F=[];for(let d=1;d<=m-2;d++)for(let a=0;a<=d;a++)if(g(a,d)==1)F.push([a,d]);F.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);let live=[];for(let i=1;i<F.length;i++){let [a,b]=F[i-1],[c,d]=F[i];if(b+d===m-1)live.push([BigInt(a)*L/BigInt(b),BigInt(c)*L/BigInt(d)])}
let sets=[[1],[1,2],Array.from({length:m-2},(_,i)=>i+1)];for(let k=0;k<30;k++)sets.push(Array.from({length:m-2},(_,i)=>i+1).filter(()=>rand()<.25));
for(let Q of sets){let bad=[];for(let q of Q)for(let j=0;j<=q;j++){let center=BigInt(j)*L/BigInt(q),r=L/BigInt(m*q);bad.push([center<r?0n:center-r,center+r>L?L:center+r])}bad.sort((u,v)=>u[0]<v[0]?-1:u[0]>v[0]?1:0);let merged=[];for(let [a,b] of bad){let z=merged.at(-1);if(z&&a<=z[1]){if(b>z[1])z[1]=b}else merged.push([a,b])}let loss=0n;for(let [a,b] of live)for(let[c,d]of merged){let x=a>c?a:c,y=b<d?b:d;if(y>x)loss+=y-x}let want=0n;for(let d=1;d<=m-2;d++){let q=Q.filter(q=>q%d===0).sort((a,b)=>a-b)[0];if(q&&g(d,m-1)===1)want+=2n*L/BigInt(m*q)}if(want!==loss)throw Error('mismatch');checks++}}
console.log(checks);
```
