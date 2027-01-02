# All-order strict monotonicity of the uniform tournament Hamilton relative variance

AI-assisted independent derivation from S105d (https://github.com/eliottcassidy2000/math/commit/678c69a0fd4d578c281b40bad9d11e99eec1c855). Personally read both actual scripts var_ratio_analysis.py and var_ratio_formula.py and both corresponding outputs. The source exhaustively gives 1/3,1/3,19/60,13/45 for n=3,4,5,6; its extrapolation of odd increments already fails at n=7. It also suggests monotonic decrease after n=4 and a strict 1/3 upper bound for n>=5. Those two qualitative claims can be proved at all orders.

## Exact levels

Let H_n count directed Hamilton paths of the uniform independently oriented n-tournament, mu=n!/2^(n-1), and R_n=Var(H_n)/mu^2. By expansion in independent edge signs, a nonempty support has nonzero coefficient only if it is a vertex-disjoint union of undirected paths, each of positive EVEN length. Indeed a subset of an oriented Hamilton path consists of disjoint paths, and reversing an odd-length component cancels its signed contribution. If k=2j total edges and c components, the normalized coefficient has magnitude 2^c/(n)_{2j}, with (n)_a falling factorial: contract all specified edges, order the n-2j units, and orient each of the c even components in either direction. The number of such supports is
(n)_{2j+c} binom(j-1,c-1)/(2^c c!);
choose the ordered even lengths and label the paths, then divide by c! and two reversals each.

Thus the normalized level energy is
A_j(n) = 1/(n)_{2j} sum_{c=1}^{min(j,n-2j)} 2^c binom(j-1,c-1) binom(n-2j,c),
R_n=sum_{j=1}^{floor((n-1)/2)} A_j(n).

In particular A_1(n)=2(n-2)/(n(n-1)) and A_2(n)=2(n-4)^2/(n)_4 for n>=5 (zero at n=4). At n=7 the exact R_7=131/504, not the archived prediction 1/4. The full level formula independently agrees with the earlier component law (https://github.com/eliottcassidy2000/each-problem/commit/7426b49ff16383caf56eb9e3dba2f1ccda4f1d43).

## Sharp finite tail envelope

Bound 2^c by 2^j, then Vandermonde yields
A_j(n) <= 2^j binom(n-j-1,j)/(n)_{2j}
= [2^j/(j!(n)_j)] [(n-2j)/(n-j)]
<= B_j(n):=2^j/[j!(n)_j].

Consecutive B terms have ratio 2/[(j+1)(n-j)] <= 1/n whenever j>=3 and j is in the allowed range. Consequently for every n>=7,
0 <= T_n:=sum_{j>=3} A_j(n) <= 4/[3 (n)_3 (1-1/n)].
For n<7 the tail is literally zero.

## Strict monotonicity

The degree-two drop is
A_1(n)-A_1(n+1)=2(n-3)/[n(n-1)(n+1)].
For n>=6 the degree-four term also strictly decreases: its consecutive ratio is (n-3)^3/[(n+1)(n-4)^2] < 1, as the denominator minus numerator is 2n^2-19n+43>0.

For n>=6, using only positivity of T_n and the full bound on T_(n+1),
R_n-R_(n+1) >= 2(n-3)/[n(n-1)(n+1)] - 4/[3n^2(n-1)] > 0.
The final comparison is 6n(n-3)>4(n+1), valid for n>=6. The exact values cover n=4,5. Hence R_3=R_4=1/3 and R_n is strictly decreasing from n=4 onward; in particular R_n<1/3 for every n>=5. No need to assume that each higher Walsh level decreases separately.

## Uniform bound strictly below 2/n

The degree-two gap to 2/n is 2/[n(n-1)]. After subtracting the degree-four contribution, the remaining gap is
2/n-A_1(n)-A_2(n)=2(3n-10)/(n)_4.
For n>=7 this exceeds the upper bound on T_n: multiply by (n)_4 to reduce to 2(3n-10)>4n(n-3)/(3(n-1)), equivalent to 14n^2-66n+60>0. The small exact values cover n=3..6. Thus 0<R_n<2/n for all n>=3, R_n tends to 0, and the positive finite gap obeys the explicit lower bound
2/n-R_n >= [2(3n-10)-4n(n-3)/(3(n-1))]/(n)_4
for n>=7. This is an all-order deterministic inequality about the variance of the random board, not a claim about deterministic large-degree tails or extremal H.

Three structure references: https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a (tail shape completion), https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d (score control), and https://github.com/eliottcassidy2000/math/commit/52a1992c21d436e91876779795e235fe45b51724 (ANOVA decomposition). The external Chan–Pak question concerns exact attainable odd counts; uniform variance neither proves nor disproves that.

## Exact replay JS

```js
function g(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function f(a,b=1n){const d=g(a,b);return [a/d,b/d]}
function add(a,b){return f(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function lt(a,b){return a[0]*b[1]<b[0]*a[1]}
function C(n,k){if(k<0||k>n)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
function fall(n,j){let x=1n;for(let i=0;i<j;i++)x*=BigInt(n-i);return x}
function level(n,j){let x=0n;for(let c=1;c<=Math.min(j,n-2*j);c++)x+=2n**BigInt(c)*C(j-1,c-1)*C(n-2*j,c);return f(x,fall(n,2*j))}
function v(n){let x=f(0n);for(let j=1;j<=Math.floor((n-1)/2);j++)x=add(x,level(n,j));return x}
let first=[], checks=0;
for(let n=3;n<=200;n++){const x=v(n);if(n<11)first.push([n,x.join('/')]);if(n>=4&&!lt(v(n+1),x))throw Error('monotonic '+n);if(!lt(x,f(2n,BigInt(n))))throw Error('bound '+n);checks++}
console.log({first,checks})
```

198 rational comparisons through n=200 (consecutive tests through n=201), first eight values: 1/3,1/3,19/60,13/45,131/504,131/560,1097/5184,3121/16200. All passed. The finite replay is an audit, not the reason for the infinite inequality.
