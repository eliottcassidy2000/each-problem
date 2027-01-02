# 67607: no finite covering period through 10^39, using the published dual-prime anchor

**Status:** an exact finite-cover theorem relying on the *published* primality of P=2^16389+67607, not a new ECPP replay and not a positive-exponent prime witness. The original Sierpiński minimality remains open. Independently extends the Ramanujan/Euclid signed-menu and chirp replays at 10^35 and 10^17.

The primary [2008 paper, Resolution of the Mixed Sierpiński Problem, Table 2 and discussion](https://www.kurims.kyoto-u.ac.jp/EMIS/journals/INTEGERS/papers/i61/i61.pdf#page=4) reports that this 4934-digit dual prime was verified by elliptic curve primality certification. Every finite covering period M for k=67607 must contain ord_P(2), since the signed residue n=-16389 can be represented by a positive exponent modulo M. For each prime q in {3,1913,3472967,13067773}, I independently verified q divides P-1 to exact valuation one and 2^((P-1)/q) mod P is not one. Thus the necessary divisor
```
D = 260458456868505849
```
is exact on the published primality premise, independently reproducing Ramanujan's report.

## New complete N131 order menu

N131=67607*2^131+1 is
```
1236173 * 148881879674925025538453708887927844869.
```
Both primes are now independently proved by recursive Lucas certificates (bank below). Their exact doubling orders are 1236172 and 148881879674925025538453708887927844868. The full factorization of the large factor minus one is
```
2² * 3² * 43 * 5953 * 1046387959973 * 15439821333096031439.
```
All factors in this line and their recursive predecessors are certified, so there is no probable-prime assumption for N131.

Start with D, then merge all twelve complete signed/positive witness menus for 67607 from [Littlewood's signed Lucas bank](https://github.com/eliottcassidy2000/math/blob/2ee8db5170d084cfca1331b311eed027f2cc505d/research/littlewood_sierpinski_signed_cover_period_obstructions_20261213.md), plus the independently trial-certified menu at signed -69 reported by Euclid: 73:9,2647:1323,6607:3303,462368876407:231184438203. Add the new full N131 menu. Truncate at 10^39 and reduce by divisibility. Exactly four rays remain.

|m|L=floor(10^39/m)|
|---:|---:|
|1004550928817450390594487360|995469688308|
|461069558040117086006127496560|2168870146|
|25804060236107123521378830612264957120|38|
|46440358012658564246301641216738532288|21|

Strip the known trial-certified factors 773,983,1877,11587 from N171 (all multiplicities). The residual is 12244826394613227159575086157030198327884357. For all four rays the full geometric product gcd is exactly 1 using the [chirp routine](https://github.com/eliottcassidy2000/each-problem/commit/6feffc54b89a883703eaa0f3a6fe84d84b1de2dc), all denominators units, 997638558513 visits represented by 1044313 square-root widths. Thus every remaining period must contain one of orders 772,491,1876,11586, respectively. Merge and reduce, giving eight rays. Their ranges against N531 are 14857756541,5157874032,2027433173,515520294,32371196,11237669,4417250,1123184. All full geometric product gcds are exactly one, unit denominator stage throughout, representing 22607733339 visits in 273643 total square-root widths. No surviving M.

## Reproduce the full new arithmetic

Use the original signed Lucas bank source's standalone JS block verbatim to verify all its prime and order menus. At the end of that script extract the 67607 menus with:

```js
const signed67607 = Object.entries(data.find(x=>x[0]===67607)[4]).map(([n,fac]) =>
  [...new Set(fac)].map(order));
```

The following independently certifies N131 and the -69/N171 small factors, and performs the new period tests. Use the helper routines `gcd,mod,pow,inv,pack,block` from the published [chirp proof](https://github.com/eliottcassidy2000/each-problem/commit/6feffc54b89a883703eaa0f3a6fe84d84b1de2dc) in a separate script or function scope to avoid re-declaring Littlewood's gcd and pow; pass the extracted `signed67607` array.

```js
const cert=[["3","2",["2"]],["7","3",["2","3"]],["43","3",["2","3","7"]],["5","2",["2","2"]],["31","3",["2","3","5"]],["5953","7",["2","2","2","2","2","2","3","31"]],["13","2",["2","2","3"]],["157","5",["2","2","3","13"]],["5653","5",["2","2","3","3","157"]],["17","3",["2","2","2","2"]],["443","2",["2","13","17"]],["29","2",["2","2","7"]],["1741","2",["2","2","3","5","29"]],["46275781","7",["2","2","3","5","443","1741"]],["1046387959973","2",["2","2","5653","46275781"]],["11","2",["2","5"]],["1453","2",["2","2","3","11","11"]],["197609","3",["2","2","2","17","1453"]],["19365683","2",["2","7","7","197609"]],["449","3",["2","2","2","2","2","2","7"]],["23","5",["2","11"]],["3037","2",["2","2","3","11","23"]],["18223","3",["2","3","3037"]],["72893","2",["2","2","18223"]],["196373743","3",["2","3","449","72893"]],["1963737431","26",["2","5","196373743"]],["15439821333096031439","7",["2","7","29","19365683","1963737431"]],["148881879674925025538453708887927844869","2",["2","2","3","3","43","5953","1046387959973","15439821333096031439"]],["53","2",["2","2","13"]],["1236173","2",["2","2","7","7","7","17","53"]]];
const seen=new Set(["2"]);
for(let [p0,a0,fs] of cert){
 const p=BigInt(p0),a=BigInt(a0),f=fs.map(BigInt);
 if(!fs.every(q=>seen.has(q))||f.reduce((u,v)=>u*v,1n)!==p-1n)throw Error("Lucas factors");
 if(pow(a,p-1n,p)!==1n||[...new Set(f)].some(q=>gcd(pow(a,(p-1n)/q,p)-1n,p)!==1n))throw Error("Lucas witness");
 seen.add(p0);
}
function trial(p){if(p<2n)return false;for(let a=2n;a*a<=p;a++)if(p%a===0n)return false;return true}
function factors(n){let a=[];for(let p=2n;p*p<=n;p++)if(n%p===0n){a.push(p);while(n%p===0n)n/=p}if(n>1n)a.push(n);return a}
function checkOrder(p,d,certFactors){
 if(!seen.has(String(p))&&!trial(p))throw Error("prime");
 if((p-1n)%d||pow(2n,d,p)!==1n)throw Error("order");
 for(let q of certFactors||factors(d))if(d%q===0n&&pow(2n,d/q,p)===1n)throw Error("exact order");
}
const k=67607n,B=10n**39n,P=(1n<<16389n)+k;
const ds=[3n,1913n,3472967n,13067773n];
for(let q of ds)if(!trial(q)||(P-1n)%q||(P-1n)%(q*q)===0n||pow(2n,(P-1n)/q,P)===1n)throw Error("anchor order");
let D=ds.reduce((a,b)=>a*b,1n);
const big=148881879674925025538453708887927844869n;
if(1236173n*big!==k*(1n<<131n)+1n)throw Error("N131 factors");
checkOrder(1236173n,1236172n);
checkOrder(big,big-1n,[2n,3n,43n,5953n,1046387959973n,15439821333096031439n]);
const neg=[[73n,9n],[2647n,1323n],[6607n,3303n],[462368876407n,231184438203n]];
if(neg.reduce((a,[p])=>a*p,1n)!==k+(1n<<69n))throw Error("negative product");
for(let [p,d] of neg)checkOrder(p,d);
const lcm=(a,b)=>a/gcd(a,b)*b;
function reduce(A){let z=[...new Set(A)].filter(v=>v<=B).sort((a,b)=>a<b?-1:a>b?1:0),out=[];for(let m of z)if(!out.some(x=>m%x===0n))out.push(m);return out}
let A=[D];
for(let row of [...signed67607,neg.map(x=>x[1]),[1236172n,big-1n]]) A=reduce(A.flatMap(m=>row.map(d=>lcm(m,d))));
if(A.length!==4)throw Error("four rays");
const ps=[[773n,772n],[983n,491n],[1877n,1876n],[11587n,11586n]];
let N=k*(1n<<171n)+1n;
for(let [p,d] of ps){checkOrder(p,d);if(N%p!==0n)throw Error("not divisor");while(N%p===0n)N/=p}
let visits=0,width=0;
for(let m of A){let L=Number(B/m),z=block(pow(2n,m,N),N,L);if(z.g!==1n||z.stage!=="chirp")throw Error("N171 residual");visits+=L;width+=z.s;}
if(visits!==997638558513||width!==1044313)throw Error("count");
A=reduce(A.flatMap(m=>ps.map(x=>lcm(m,x[1]))));
if(A.length!==8)throw Error("eight rays");
N=k*(1n<<531n)+1n;visits=0;width=0;
for(let m of A){let L=Number(B/m),z=block(pow(2n,m,N),N,L);if(z.g!==1n||z.stage!=="chirp")throw Error("N531");visits+=L;width+=z.s}
if(visits!==22607733339||width!==273643)throw Error("count");
console.log("PASS on published P primality");
```

All new witness arithmetic was run exactly, including the four independent anchor-order tests, recursive Lucas chain, and full chirp gcds. Factor searches can use probabilistic heuristics but the printed certificate proves all necessary prime/order facts independent of those heuristics. The earlier Littlewood certificate bank itself was replayed to PASS. No positive-exponent term of k=67607 has been found prime here; that stronger goal is separate.
