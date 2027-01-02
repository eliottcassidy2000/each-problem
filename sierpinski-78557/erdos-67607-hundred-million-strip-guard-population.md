# 67607: 10^8 predecessor strip, weighted period >1.4899×10^68, and 232,791,917 actual guard primes

This strengthens the [two-giant-annihilator proof](https://github.com/eliottcassidy2000/each-problem/commit/a0a20653f4a8b41c3eb3414e3e1efd6ab784e7d6), [48-ray merge](https://github.com/eliottcassidy2000/each-problem/commit/e29c2ef39d8958ce93c44b13acc89aace9484eaa), and [Cauchy's independently verified additional Q-label and 10^7 union escape](https://github.com/eliottcassidy2000/each-problem/commit/f8a815440609f96e8758d79be439dfb0b744f5b7). All conclusions concern hypothetical finite prime covers, not prime existence. No primality of the two signed giant carriers is assumed.

## Independent strip through 100 million

Let P=2^16389+67607 and Q=2^46549+67607. I independently stripped all 5,761,455 primes through 10^8 by exact integer division. The complete small-factor lists are

- P-1: 2,3,1913,3472967,13067773, each valuation 1.
- Q-1: 2,3^3,3187,655507,5590337, all other valuations 1.

The remaining cofactors have 16331 and 46490 bits respectively. The earlier pinned modular gcd certificates guarantee that every guard on each signed witness has a further order prime outside its listed factors, so each of the two further primes exceeds 10^8. Since gcd(P-1,Q-1)=6, they cannot coincide. They are outside every base ray by the exact W intersections. The third outsider, from the separate -189 union escape, exceeds 10^7.

All 48 unbounded rays of the seven exact menus starting at D=260458456868505849 were merged again. Before adding Q's three labels, min=127577967959816199605499894720. Those labels (3187,655507,5590337) are distinct and coprime to the entire W of the original rays. The minimum after including Q's three labels is 1489954707992200509937601559320900893024397760. Thus

```
M >= 1489954707992200509937601559320900893024397760 * 100000001^2 * 10000001
  = 148995488678676859790656443500123880250087887283519976024422624397760.
```

## From prime axes to actual guard population

Use [Sun, Finite Covers of Groups by Cosets or Subgroups, Corollary 1.1 and (1.10), pp. 4–5](https://arxiv.org/pdf/math/0501451). On an irredundant finite cover of the integers of multiplicity one, the cardinality is at least 1+f(M), with f(M)=sum_q v_q(M)(q-1) and M the intersection index (LCM of moduli). Every guard prime in a Sierpiński prime cover gives one congruence class of exponents with modulus its doubling order; removing redundant classes leaves a finite cover, so every signed witness constraint persists. Distinct guards in such a cover are distinct actual primes.

The original 48-ray core has minimum f=16542888, by factoring each ray in its verified explicit order-prime union. The mandatory Q-label fees add 3186+655506+5590336, the two anchor excesses add at least 2*10^8, and the final union escape adds at least 10^7. These are disjoint from core support and from one another. Therefore every finite prime cover has at least

  1+16542888+3186+655506+5590336+210000000 = **232791917 distinct guard primes**.

This is not the number of order-prime axes (at least 17 by Cauchy's proof) and not a period sweep.

## Two large axes give disjoint high-guard populations

For an odd prime q dividing the minimal cover's M with exponent e, take a guard whose order has q-depth e and a private residue a of that guard. On the q siblings a+jM/q, 0<=j<q, a shallower guard has order dividing M/q and cannot hit any sibling without hitting a. A full-depth guard can hit at most one sibling. Choose one per sibling, giving q distinct primes p≡1 mod 2q^e. If q and r differ, each selected r-fiber has a fixed q^e-coordinate, so a guard selected in both must hit the unique corresponding q-sibling; their intersections have size at most one. This remains true after discarding small guards. It is a named CRT argument, not an assertion of independent physical guards.

For either new anchor order prime q>10^8, apply a wheel of 21 odd primes 3,...,79 (prime labels only). All guards p are >79. Write p=1+2q^e j. Among j<=7q/2, each wheel prime forbids a single residue of j, independently of e, since q is larger. Inclusion-exclusion with CRT gives at most floor((7q/2)*delta)+2^21 survivors, where delta=product_{ell in wheel}(1-1/ell)<2/7. Consequently at least q-floor((7q/2)delta)-2^21 of the selected guards exceed 7q^(e+1). This lower count is nondecreasing with q. Substitution q=100000001 gives at least 10,786,802 such guards on each of the two independent large anchor axes; their intersection is at most one. In total **at least 21,573,603 distinct covering primes exceed 70,000,001,400,000,007**, independent of the unknown valuations. This distribution bound strengthens the previous single named 13-million-axis wheel test, but still concerns finite covers only.

## Exact replay of added arithmetic

The giant Fermat/deletion gcd checks and final 10^7 union escape are proved in the linked notes. The following verifies the complete new small-prime strip, core arithmetic, and all numeric tariffs.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function lc(a,b){return a/gcd(a,b)*b}
function pow(a,e,m){let r=1n;for(a%=m;e;e>>=1n,a=a*a%m)if(e&1n)r=r*a%m;return r}
function reduce(A){let v=[...new Set(A)].sort((a,b)=>a<b?-1:a>b?1:0),out=[];for(let x of v)if(!out.some(y=>x%y===0n))out.push(x);return out}
const K=67607n,P=(1n<<16389n)+K,Q=(1n<<46549n)+K,D=260458456868505849n;
const rows=[[99008n,381872n],[76n,30n],[10n,3688n,9543046482n],[9n,1323n,3303n,231184438203n],[5n,2216758404n],[1236172n,148881879674925025538453708887927844868n],[508n,330041n,643920691865323241781652n]];
let A=[D];for(let row of rows)A=reduce(A.flatMap(m=>row.map(d=>lc(m,d))));
let W=A.reduce(lc,1n),min=127577967959816199605499894720n;
if(A.length!==48||A[0]!==min||A.some(m=>gcd(m,P-1n)!==2n*D)||gcd(W,P-1n)!==2n*D||gcd(W,Q-1n)!==54n||gcd(P-1n,Q-1n)!==6n)throw Error("signature");

let SP=P-1n,SQ=Q-1n;let pp=[],qq=[],cnt=0;
let cap=100000000,small=new Uint8Array(10001),prime=[];
for(let p=2;p<=10000;p++)if(!small[p]){prime.push(p);if(p*p<=10000)for(let j=p*p;j<=10000;j+=p)small[j]=1}
for(let l=2;l<=cap;l+=1000000){let h=Math.min(l+999999,cap),s=new Uint8Array(h-l+1);
 for(let p of prime){let st=Math.max(p*p,Math.ceil(l/p)*p);for(let j=st;j<=h;j+=p)s[j-l]=1}
 for(let p=l;p<=h;p++)if(!s[p-l]){cnt++;let z=BigInt(p),a=0,b=0;while(SP%z===0n){SP/=z;a++}while(SQ%z===0n){SQ/=z;b++}if(a)pp.push([p,a]);if(b)qq.push([p,b]);}
}
if(cnt!==5761455||JSON.stringify(pp)!=="[[2,1],[3,1],[1913,1],[3472967,1],[13067773,1]]"||JSON.stringify(qq)!=="[[2,1],[3,3],[3187,1],[655507,1],[5590337,1]]"||SP.toString(2).length!==16331||SQ.toString(2).length!==46490)throw Error("strip");
let S=[2n,3n,5n,7n,13n,17n,19n,29n,43n,53n,61n,181n,211n,367n,461n,691n,823n,5953n,28099n,44959n,176723083n,1046387959973n,15439821333096031439n,1913n,3472967n,13067773n,127n,330041n,313n,29383n,96705982628287n];
let fmin=null,omin=Infinity;
for(let m of A){let z=m,f=0n,omega=0;for(let p of S){if(z%p===0n)omega++;while(z%p===0n){z/=p;f+=p-1n}}if(z!==1n)throw Error("factor");if(fmin===null||f<fmin)fmin=f;omin=Math.min(omin,omega)}
if(fmin!==16542888n||omin!==11)throw Error("core fee");
const T=3187n*655507n*5590337n;
if(gcd(W,Q-1n)!==54n||gcd(T,W)!==1n||gcd(T,P-1n)!==1n)throw Error("axes");
const bound=min*T*100000001n**2n*10000001n;
const guards=1n+fmin+3186n+655506n+5590336n+210000000n;
if(bound!==148995488678676859790656443500123880250087887283519976024422624397760n||guards!==232791917n)throw Error("tariff");
const q=100000001n,ps=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79].map(BigInt);
const a=ps.reduce((x,p)=>x*(p-1n),1n),b=ps.reduce((x,p)=>x*p,1n);
const high=q-(7n*q*a/(2n*b)+2n**21n);
if(7n*a>=2n*b||high!==10786802n||2n*high-1n!==21573603n||7n*q*q!==70000001400000007n)throw Error("wheel");
console.log("PASS",String(bound),String(guards));

```
