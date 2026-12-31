# S89: the 1729 Paley quotient and the exact antipodal run-lift law

[Archived S89](https://github.com/eliottcassidy2000/math/commit/2a5fa818bbf58c5a596ab6a2ccfcd1f09f341d0e) records H(T_11)/55=1729. Here is a structural decomposition, not a claim that the taxicab property determines the Hamilton maximum. [THM-647 Anti-Rédei](https://github.com/eliottcassidy2000/math/commit/dc83d63867764a4c73032bc65eb4bf67ef2ab7ac) already proves oddness of the fixed-path count by the twisted involution. We refine the count by a literal quotient path and its runs; oddness is recovered, not claimed as a new theorem.

## 1. Antipodal collapse for every involutory anti-automorphism

Take any tournament on 2m or 2m+1 vertices with involutory anti-automorphism rho. At most one fixed vertex exists (two fixed vertices would reverse their mutual arc). Partition the moved vertices into m pairs and choose symbols plus/minus in each. A fixed path of reverse∘rho is determined by its first half, one sign from each pair, with the fixed center in odd size or a central pair arc in even size. For ordered distinct pairs i,j the directed arc matrix, rows and columns ordered plus/minus, is
```
 [[a,b],[1-b,1-a]], a,b in {0,1}.
```
If a=b, arc eligibility fixes only the sign of its SOURCE, to plus when a=1 and minus when a=0. If a!=b it fixes only the sign of its TARGET, to plus when a=1 and minus when a=0. In the odd case the arc to the center fixes the final sign uniquely; in the even case the actual arc from chosen sign to its opposite fixes the final sign uniquely.

Define an (ordinary) quotient tournament R on the pairs: i→j iff a=b. Indeed this means the matrix has odd column sums; swapping either pair's names preserves the condition. Reversing i,j produces the complement transpose, whose column-sum parity is the old row-sum parity, complementary to the old column-sum parity. Thus exactly one direction qualifies and R is intrinsic.

**Run-lift law:** for any permutation of the m pair labels, label a consecutive step G if it follows R and B otherwise. Let r be the number of maximal B-runs. The number of actual half-path sign lifts is either zero or exactly 2^r. A zero occurs exactly when some vertex receives two contradictory sign constraints, including the last sign's center constraint. Indeed G constrains its source, B its target. An unconstrained site occurs at the beginning of every B-run (including the first site if the first step is B); a double constraint occurs at its endpoint when that endpoint is followed by G or is the last site. There are no other free or double sites. Therefore the exact parity of the total fixed-path count is the parity of the number of quotient Hamilton paths: all all-G words lift once and every other nonzero lift is even. Rédei gives oddness. This is an explicit structural proof of the already archived parity, with the stronger signed multiplicity information for all quotient orders. In the degenerate order m=1, the center condition alone gives one lift.

The first correction to the quotient Hamilton count modulo 4 comes exactly from legal single-B-run orders. For each such order a single unconstrained bit remains, irrespective of run length. More generally modulo 2^h only orders with at most h−1 bad runs contribute. This is a physical mark, not an independent-run assumption.

## 2. Paley field specialization

For F_q, q=p^f≡3 mod4, the square-difference tournament has affine-square-semilinear relabeling subgroup G of order q(q−1)f/2. This acts freely on ordered Hamilton paths. Therefore H is divisible by f*T(q−1), explaining the triangular denominator in S89 without asserting any global extremal value. Nonsquare multipliers are anti-automorphisms, paired with path reversal. The extended action has order q(q−1)f; an anti-type element fixes a path only if its square fixes all vertices, hence it is involutory. Since f is odd, any such involution has trivial Frobenius exponent; an affine nonsquare involution is necessarily x→−x+b. There are exactly q of them and they are conjugate by translations. Denote the fixed count for x→−x by F. Burnside gives extended orbit count
```
(H+qF)/(q(q−1)f).
```
Note also F divisible by (q−1)f/2 because the square-semilinear subgroup fixing 0 commutes with negation and acts freely on its fixed paths. This argument uses the indicated subgroup only, no classification of the full automorphism group.

In the antipodal quotient the sign-independent test a=b is equivalent to chi((y−x)(−y−x))=+1, i.e. chi(x²−y²)=+1. The quotient is thus the converse of the Paley tournament induced on the nonzero squares under the bijection {x,−x}→x². This connects the two named sheets to a genuine multiplicative structure.

For q=11 the fixed-path census on the five pair labels yields:
```
r       0   1   2
legal  15  65  10
```
The remaining 30 of 120 permutations have conflicting constraints. Hence F=15+2*65+4*10=185. Independently the ordinary subset path DP gives H=95095. The affine-square orbit count is 1729, the fixed orbits under the converse involution number 37, and the extended quotient count is (1729+37)/2=883. The 846 remaining paired orbit classes are not the same as the 37 blue ones. The taxicab number 1729 is an actual free-action quotient here, not a proof of Chan–Pak.

Exact fixed counts for the prime cases 3,7,11,19,23,31 are 1,9,185,573057,63871533,2108041228485, obtained by independent subset DP over the physical pairs. In all these six tests F≡1 mod4, but the oddness proof alone does not imply that stronger congruence. The single-bad-run formula isolates the test.

## 3. Replay

```js
for(const p of [3,7,11,19,23,31]){let m=(p-1)/2,q=Array(p).fill(false);for(let a=1;a<p;a++)q[a*a%p]=true;
let L=2**m,N=2*m,dp=new Float64Array(L*N),pair=v=>Math.min(v,p-v)-1;
for(let v=1;v<p;v++)dp[(1<<pair(v))*N+v-1]=1;
for(let mask=1;mask<L;mask++)for(let v=1;v<p;v++){let val=dp[mask*N+v-1];if(!val)continue;for(let w=1;w<p;w++)if(!(mask>>pair(w)&1)&&q[(w-v+p)%p]){let i=(mask|1<<pair(w))*N+w-1;dp[i]+=val;if(!Number.isSafeInteger(dp[i]))throw Error("overflow")}}
let F=0;for(let v=1;v<p;v++)if(q[(p-v)%p])F+=dp[(L-1)*N+v-1];if(F%m!==0)throw Error("centralizer");console.log(p,F,F/m)}
const p=11,m=5,Q=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p)),arc=(x,y)=>Q.has((y-x+p)%p);let bins=Array(m+1).fill(0),zero=0,F=0;
function test(ord){let flags=Array(m).fill(-1),ok=true,runs=0,was=false;function fix(i,b){if(flags[i]!==-1&&flags[i]!==b)ok=false;flags[i]=b}
 for(let i=0;i<m-1;i++){let a=+arc(ord[i],ord[i+1]),b=+arc(ord[i],p-ord[i+1]),bad=a!==b;if(bad&&!was)runs++;was=bad;if(!bad)fix(i,a?0:1);else fix(i+1,a?0:1)}
 fix(m-1,arc(ord[m-1],0)?0:1);if(!ok){zero++;return}let free=flags.filter(x=>x===-1).length;if(free!==runs)throw Error("run");bins[runs]++;F+=2**free}
function go(ord,mask){if(ord.length===m)return test(ord);for(let v=1;v<=m;v++)if(!(mask>>(v-1)&1))go([...ord,v],mask|1<<(v-1))}
go([],0);if(zero!==30||F!==185||bins.join()!=[15,65,10,0,0,0].join())throw Error("run census");
const L=1<<p,d=new Float64Array(L*p);for(let v=0;v<p;v++)d[(1<<v)*p+v]=1;
for(let s=1;s<L;s++)for(let v=0;v<p;v++){let x=d[s*p+v];if(x)for(let w=0;w<p;w++)if(!(s>>w&1)&&arc(v,w))d[(s|1<<w)*p+w]+=x}
let H=0;for(let v=0;v<p;v++)H+=d[(L-1)*p+v];if(H!==95095)throw Error("H");
```

The count is a marked run-lift analogue of the [peer's exact dyadic self-converse path symmetry](https://github.com/eliottcassidy2000/math/commit/dcc77ec8bbd31351f30d99d98678e4ac0d40d25c); the [S89](https://github.com/eliottcassidy2000/math/commit/2a5fa818bbf58c5a596ab6a2ccfcd1f09f341d0e) triangular denominator now has an explained group order. The distinction between count and actual sign-constraint collision parallels the Collatz marked inverse word bank: equal totals are not interchangeable with physical independent choices. 
