# A fixed positive Haar complement above 23.2% for the entire B23 endpoint certificate

This independently strengthens the seminar's 1.66% and 16.5% first-passage tail bounds, using [Ramanujan's primitive floor jump](https://github.com/eliottcassidy2000/math/commit/deaa43d18c56f1ed81dea168f2df9724d97fca6d), [Parmenides' head-lane collision](https://github.com/eliottcassidy2000/each-problem/commit/209800cec6473b9a3f90fb0b2068c238eb6242c2), and the [paired suffix compiler](https://github.com/eliottcassidy2000/each-problem/commit/e5b9a5b5e39ef85cabe17f096a3baa8be4e353d0). The result is an infinite blind spot of a particular strict-slope certificate, **not** an ordinary-integer counterexample or convergence theorem.

Fix w=11110110110010110101101 of B=23 shortcuts, a=15 odd steps, C=42682267. Its binary cylinder is n≡1037423 mod 2^23. Haar measure below means the uniform 3-adic coordinate within that binary cylinder. A rival word of length L with r odd moves has smaller leading multiplier than n iff 2^(L−B)<3^(r−a).

## 1. Exact finite bank and primitive decomposition

Independently replay all inverse paths up to B−1 shortcuts with r≤a, starting at the endpoint y≡1774541 mod 3^15. At each step multiply by 2 (even preimage), or when the current residue is 2 mod3 apply (2x−1)/3 and drop one trit. The 5,203 visited states yield minimum lengths, clipped at 24 for unseen, [0,1,3,4,6,8,9,11,12,14,17,18,19,20,22,24]. No strict multiplier below one. Every strict rival with r≤a would have length <B, so this exhausts that case.

For r=a+h, separate an a-odd suffix of length B+d. Its integer start is X=2^d n+δ, with d≥0 by the prior guard. The paired-word carry forces each successive odd position's parity; its distinct suffix count N_d bounds the number of possible δ. The exact counts d=0..22 (without a last-bit or ascent filter) are
```
1, 3, 5, 8, 12, 21, 35, 56, 101, 179, 312, 520, 858, 1399, 2255, 3618, 5719, 8909, 13706, 20780, 31161, 46198, 67781
```
N_0=1, and its suffix is the original w; thus the direct inverse-at-n test lies in this bank. For the extra h inverse odds, costs e_i≥1, E_j=Σ_{i≤j}e_i. Stop at the first strict crossing d+E_h<αh, α=log2 3. A shorter crossing would already be a witness, so only first crossings matter. This is the primitive condition. For h>1, E_h+d=floor(αh) and the floor must jump by two. Each head has exactly one 3^h residue of n for each suffix carry because its coefficient 2^total is a unit modulo 3^h. Different heads can collide; the count below uses a union bound for the tail and exact residue sets only at small depth.

Independent exact union through h=12 is 331985/531441, reproducing Hadamard. New disjoint cylinder counts by h=1,2,4,6,7,9,11,12 are 1,2,2,8,37,135,635,3245. All other h≤12 have zero new lanes. This includes all strict primitive heads, not just the distinct-last-bit subset.

## 2. A polynomial suffix envelope with the correct parity savings

For every d≥0,
```
N_d ≤ binom(15+floor((8+d)/2),15).
```
In the backwards carry recursion start with maximum possible odd position B+d−1. At each step let g_i be the number of skipped positions before selecting the next odd site. Its parity is forced by the current carry and maximum position. Write g_i=2t_i+ε_i, with ε_i∈{0,1} determined by prior choices. The vector of t_i uniquely determines all selected positions; Σg_i≤B+d−a. Hence Σt_i≤floor((B+d−a)/2), giving the weak-composition bound. This does not require carry injectivity or independence.

## 3. Exact 400-depth tail bound without head-word enumeration

For each debt d maintain dp_j(s): number of cost sequences of j inverse odds with cumulative cost s, still above the barrier d+s≥floor(jα)+1 at every positive rung. Start dp_0(0)=1. Before applying the barrier at j, the number at cost s is Σ_(u<s)dp_(j−1)(u). Terms with d+s≤floor(jα) are first crossings; add their count C_(j,d), drop them from dp. Others survive. This exact cumulative-sum recurrence never enumerates any words; truncate s at floor(400α)−d and d at floor(400α)−400, because all earlier first crossings lie inside those limits.

Let U_d equal the measured N_d for d≤22 and the polynomial envelope otherwise. Then the mass of the h=13..400 union is at most Σ_h Σ_d U_d C_(h,d)/3^h. BigInt arithmetic gives the exact rational
```
10091710303366195046385425929296689252582037468470156635427334896713612845424554907869557384729301993275167624863585805247527899497412733857107575503595513944115223520224623240410957624370680
/
70550791086553325712464271575934796216507949612787315762871223209262085551582934156579298529447134158154952334825355911866929793071824566694145084454535257027960285323760313192443283334088001
```
which is below 0.143042. No assumed head or suffix injectivity enters.

## 4. All depths beyond 400

Write E=floor(hα). For h≥401 the head count is at most binom(E−d−1,h−1) ≤ binom(E,h)(2/5)^d (if E−d<h the count is zero). Indeed successive decrements of the first argument have ratio (E−h−j)/(E−1−j)≤(E−h)/(E−1)≤2/5 using E<8h/5 and h≥10.

The exact first 23 suffix counts and the parity envelope prove K=Σ_d U_d(2/5)^d<5. Sum explicitly through d=80; thereafter consecutive weighted envelope terms have ratio at most 3/5 because their binomial argument changes by at most one, and the ratio of consecutive binomials is (n+1)/(n+1−15). The tail after 80 is at most 3/2 times the term at 80. The aggregate certified bound is 4.754745 (rounded up).

Use α<127/80 (2^127>3^80). The binomial entropy inequality gives
```
binom(E,h)/3^h ≤ [127^127/(80^80·47^47·3^80)]^(h/80) < (19/20)^h,
```
where the last rational-power comparison is verified with integers. Thus the infinite tail h>400 is below 5 Σ_(h=401)^∞ (19/20)^h = 100(19/20)^401 <0.00000012.

Combining the exact union, the medium-depth union bound, and the infinite geometric remainder proves
```
P(no strict-slope smaller rival at any depth) ≥
1 − 331985/531441 − medium_tail − 100(19/20)^401
> 29/125 = 23.2%.
```
The lower bound is approximately 23.2269%. This is strict rational certification, not an optimization tolerance.

Every earlier endpoint of this forward prefix needs no separate union: a rival joining earlier can be followed along the remaining original physical word, leaving its inverse slope ratio unchanged. Equal leading slopes require the same time and odd count, and N_0=1 leaves no distinct equal-slope endpoint word at B=23. For strict slopes the comparison is asymptotic on each cylinder; finite small-n intercept effects are separate. Positive Haar measure in Z_3 does not give any particular positive integer, and additional forward endpoints lie outside this theorem.

## Replay
```js

function mod(x,m){return (x%m+m)%m}
function inv(x,m){let a=mod(x,m),b=m,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a%b];[u,v]=[v,u-q*v]}if(a!==1n)throw Error("inverse");return mod(u,m)}
function info(w){let C=0n,a=0,idx=[],good=true;for(let j=0;j<w.length;j++){if(w[j]==='1'){C=3n*C+(1n<<BigInt(j));a++;idx.push(j)}if(3n**BigInt(a)<1n<<BigInt(j+1))good=false}return {C,a,idx,good}}
function suffixes(w,d){let {C,a,idx}=info(w),L=w.length+d,V=[],out=[];
 function rec(i,max,c){if(i===a){let u=Array(L).fill("0");for(const e of V)u[e]="1";let v=u.join("");out.push({v,delta:-c,d});return}
 let p=idx[a-1-i],t=mod((1n<<BigInt(d+p))-c,3n);if(!t)return;
 for(let j=max;j>=a-1-i;j--){if((j%2?2n:1n)!==t)continue;V.push(j);rec(i+1,j-1,(c+(1n<<BigInt(j))-(1n<<BigInt(d+p)))/3n);V.pop()}
 }rec(0,L-1,0n);return out
}
function primitive(h,d){
 const p=Array.from({length:h+1},(_,i)=>3n**BigInt(i)),b=p.map(x=>x.toString(2).length-1),E=b[h]-d,m=p[h];
 if(E<h||h>1&&b[h]-b[h-1]!==2)return [];
 let out=[],es=[];const f=inv(1n<<BigInt(E),m);
 function dfs(j,s,c){if(j===h){if(s===E){let head=es.slice().reverse().map(e=>"1"+"0".repeat(e-1)).join("");out.push({head,r:mod(c*f,m),A:c,E})}return}
  let remain=h-j-1;for(let e=1;e<=E-s-remain;e++){let next=s+e;if(j+1<h&&d+next<=b[j+1])continue;if(j+1===h&&next!==E)continue;es.push(e);dfs(j+1,next,(c<<BigInt(e))+p[j]);es.pop()}
 }dfs(0,0,0n);return out
}
function cover(w,H){
 const {C,a}=info(w),P=Array.from({length:H+1},(_,i)=>3n**BigInt(i)),b=P.map(x=>x.toString(2).length-1),cover=new Set(),saved=[],rows=[],M=1n<<BigInt(w.length),n0=1037423n;
 function covered(r,h){for(let k=1;k<=h;k++)if(cover.has(k+":"+String(r%P[k])))return true;return false}
 for(let h=1;h<=H;h++){let row={h,suffixes:0,heads:0,pairs:0,asc:0,new:0,examples:[]};for(let d=0;d<=b[h]-h;d++){let head=primitive(h,d);if(!head.length)continue;let S=suffixes(w,d);row.suffixes+=S.length;row.heads+=head.length;row.pairs+=S.length*head.length;
 let m=P[h],iv=inv(1n<<BigInt(d),m);
 for(const s of S)for(const t of head){let v=t.head+s.v;row.asc++;let r=mod((t.r-s.delta)*iv,m);if(covered(r,h))continue;
 cover.add(h+":"+String(r));row.new++;let D=(1n<<BigInt(t.E))*s.delta-t.A;
 let q=n0+M*mod((r-n0)*inv(M,m),m);
 let ex={h,d,v,r:String(r),D:String(D),n:String(q),m:String(((1n<<BigInt(b[h]))*q+D)/m)};
 if(row.examples.length<5)row.examples.push(ex);saved.push(ex)
 }}
 rows.push(row)
 }let num=0n;for(let x of cover){let h=Number(x.split(":")[0]);num+=P[H-h]}return {H,num:String(num),den:String(P[H]),rows,saved}
}

function checkGuard(){const a=15,B=23,P=3n**15n,C=42682267n;let y=C;let inv=(P+1n)/2n;for(let j=0;j<B;j++)y=y*inv%P;let best=Array(a+1).fill(B+1),checks=0;
 function dfs(j,r,z,m){checks++;best[r]=Math.min(best[r],j);if(j===B-1||r===a)return;dfs(j+1,r,2n*z%m,m);if(z%3n===2n)dfs(j+1,r+1,((2n*z-1n)/3n)%(m/3n),m/3n);}
 dfs(0,0,y,P);let bad=best.map((j,r)=>((1n<<BigInt(j))*3n**BigInt(a-r)<1n<<BigInt(B))?{r,j}:null).filter(Boolean);return {y:String(y),best,checks,bad}}


function bin(n,k){if(n<k)return 0n;let t=1n;for(let j=1;j<=k;j++)t=t*BigInt(n-j+1)/BigInt(j);return t}
function tail(H,cut,ns){
 let P=Array.from({length:H+1},(_,i)=>3n**BigInt(i)),b=P.map(x=>x.toString(2).length-1),T=Array(H+1).fill(0n),U=Array(H+1).fill(0n),maxD=b[H]-H;
 for(let d=0;d<=maxD;d++){
  let max=b[H]-d,dp=Array(max+1).fill(0n);dp[0]=1n;
  let N=d<ns.length?BigInt(ns[d]):bin(15+Math.floor((8+d)/2),15);
  for(let h=1;h<=H;h++){
   let q=b[h]-d,nd=Array(max+1).fill(0n),pref=0n,hit=0n;
   for(let s=1;s<=max;s++){pref+=dp[s-1];if(s<=q)hit+=pref;else nd[s]=pref}
   T[h]+=N*hit;U[h]+=hit;dp=nd
  }
 }
 let sum=0n;for(let h=cut+1;h<=H;h++)sum+=T[h]*P[H-h];
 return {sum,den:P[H],rows:T.map((x,i)=>({h:i,num:String(x),density:Number(x)/Number(P[i])})),direct:U.map(String)}
}

const w="11110110110010110101101";
const guard=checkGuard();if(guard.bad.length||guard.checks!==5203)throw Error("guard");
const u=cover(w,12);if(u.num!=="331985"||u.den!=="531441")throw Error("finite union");
const ns=Array.from({length:23},(_,d)=>suffixes(w,d).length);
const z=tail(400,12,ns),P=z.den,T=z.sum;
let S=0n;for(let d=0;d<=80;d++){let N=d<ns.length?BigInt(ns[d]):bin(15+Math.floor((8+d)/2),15);S+=N*2n**BigInt(d)*5n**BigInt(80-d)}
const kNum=2n*S+3n*bin(59,15)*2n**80n,kDen=2n*5n**80n;
if(kNum>=5n*kDen)throw Error("K");
if(2n**127n<=3n**80n||127n**127n*20n**80n>=19n**80n*80n**80n*47n**47n*3n**80n)throw Error("entropy");
const a=331985n,b=531441n,gTail=100n*19n**401n,j=20n**401n;
const remain=b*P*j-a*P*j-b*T*j-b*P*gTail;
if(remain*125n<=29n*b*P*j)throw Error("complement");
console.log(ns,u.num,u.den,String(T),String(P),Number(remain*1000000000n/(b*P*j))/1e9);
```

Three distinct archive lenses: [negative-shadow 8/9/10-digit minimax rates](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/research/collatz-negative-shadow-sharp-eight-nine-ten-digit-rates.md) distinguish adversarial reveal from fixed integer; [deep ternary atom truncation](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/research/collatz-ternary-atom-certified-fifteen-digit-bound.md) keeps rigorous uniform tail error instead of sampling; [144/1440 paired backward collar](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/research/collatz-144-1440-0110-paired-backward-sharp-height-collar.md) separates first-hit precision and physical heights. All three preserve the relevant marked register rather than erasing it.
