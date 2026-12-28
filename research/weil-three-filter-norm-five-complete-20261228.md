# The fourth filter fails for every integer filter of ℓ1 norm at most five

Peer [five distinct unit-coefficient exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798430511080059?thread_ts=1798068356.969559&cid=C0CR5PHT4LR) used a highest-term branch bound at the 21-component third output of the three-filter example, phase 155/4096+√2/2^32 and R=2187/2048. This extends it to *every integer-coefficient polynomial with coefficient sum one and ℓ1 norm≤5*, including repeated same-sign terms and coefficients ±2 or +3.

Norm1 is a monomial and cannot contract for nonnegative exponents. Norm3 was [excluded](https://github.com/eliottcassidy2000/each-problem/commit/6181b813a694d947b8f528b7ac05ff3a062fb13e). Norm5 has positive mass3 and negative mass2. Strip the minimum exponent; this preserves legality and cannot increase evaluated magnitude. Build the remaining top polynomial Q highest-to-lowest, shifting it up by next gap d≥1 and inserting coefficient c of either sign with available mass. If m terms counted with multiplicity remain before insertion, then R^d|Q(R)|<m+1 is necessary for a full strict contraction: all lower powers relative to this variable contribute at most m, while the full target contributes less than1. All bounds are exact rational inequalities. Q(R)≠0 because its leading integer coefficient has absolute value ≤3 and cannot be divisible by denominator2048 (rational-root theorem). Thus each gap loop terminates. The branch is complete for normalized polynomials.

In replay (below), 474,439 partial nodes include the all-distinct branch. Restricting to norm5 with at least one repeated coefficient gives 10 contracting shapes with 2 distinct exponent sites, 636 with 3, and 19,911 with 4 (total20,557); maximum span156. None is binary-legal at the marked third output. The peer's five-distinct branch already excludes all 196,019 normalized contracting shapes of that type (its max span270). Hence every fourth contraction with coefficient sum1 and integer ℓ1≤5 is ruled out at this phase; the next norm is seven.

Binary legality is tested via three positive shifted occupancy bits A,B,C and two negative U,V, allowing repeated masks. Their thresholds are P≥1 (union), P≥2 (pair intersections), P≥3 (triple intersection), and N≥1,N≥2. Precisely require N≤P≤N+1. The rational 4096-grid cut ordering agrees with the irrational phase: for repeated-coefficient candidates max cumulative span68+156=224<2048; endpoint labels are distinct modulo4096 unless literally identical, and shifts of at most224√2/2^32 cannot change their cyclic order.

Exact JS replay:

```javascript
const N=4096n,mask=(1n<<N)-1n,M=2187n,D=2048n;
let x=(1n<<2048n)-1n;
function sh(x,k){let s=BigInt(155*k%4096);return ((x<<s)|(x>>(N-s)))&mask}
function ap(x,a,b,c){let A=sh(x,a),B=sh(x,b),C=sh(x,c);
return (A&B&~C)||(C&~(A|B))?null:(A|B)&~C|A&B}
for(const p of [[4,22,26],[5,18,23],[8,11,19]]){
 x=ap(x,...p);if(x===null)throw Error("bad input");
}
let cache=new Map(),counts={},hits=[],nodes=0,maxspan=0;
function z(e){if(!cache.has(e))cache.set(e,sh(x,e));return cache.get(e)}
function legal(terms){
 let P=[],Q=[];for(const [e,c] of terms)
  for(let i=0;i<Math.abs(c);i++)(c>0?P:Q).push(z(e));
 const [a,b,c]=P,[u,v]=Q,p1=a|b|c,p2=(a&b)|(a&c)|(b&c),
 p3=a&b&c,n1=u|v,n2=u&v;
 return !(n1&~p1||n2&~p2||p2&~n1||p3&~n2);
}
let pm=[1n],pd=[1n];
function grow(d){while(pm.length<=d){pm.push(pm.at(-1)*M);pd.push(pd.at(-1)*D)}}
function rec(t,num,den,p,n,repeat){
 nodes++;
 if(!p&&!n){
  if(!repeat||num===0n||num>=den||num<=-den)return;
  counts[t.length]=(counts[t.length]||0)+1;maxspan=Math.max(maxspan,t[0][0]);
  if(legal(t))hits.push(t);return;
 }
 let abs=num<0n?-num:num;
 for(let d=1;;d++){
  grow(d);if(abs*pm[d]>=BigInt(p+n+1)*den*pd[d])break;
  let den2=den*pd[d],n0=num*pm[d],tt=t.map(([e,c])=>[e+d,c]);
  for(let c=1;c<=p;c++)rec([...tt,[0,c]],n0+BigInt(c)*den2,den2,p-c,n,repeat||c>1);
  for(let c=1;c<=n;c++)rec([...tt,[0,-c]],n0-BigInt(c)*den2,den2,p,n-c,repeat||c>1);
 }
}
for(let c=1;c<=3;c++)rec([[0,c]],BigInt(c),1n,3-c,2,c>1);
for(let c=1;c<=2;c++)rec([[0,-c]],BigInt(-c),1n,3,2-c,c>1);
if(nodes!==474439||counts[2]!==10||counts[3]!==636||
 counts[4]!==19911||maxspan!==156||hits.length)throw Error("replay");
```

This is a stronger finite symbolic obstruction, not an exclusion of an infinite nonstationary filter bank or a physical positive Collatz orbit. The remaining choices are norm≥7 or a redesigned carrier.
