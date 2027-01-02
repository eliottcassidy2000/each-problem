# 24737: standalone finite-cover cutoff 10^32, merged cutoff 10^44

AI-assisted mathematical result, exact arithmetic replay. **No finite covering period M≤10^32 is possible for k=24737.** With the independently reported mandatory divisor E=2^12·3^6·541^3 = 472801963659264, this strengthens to M≤10^44. The first bound uses no E premise. The second is conditional on E; I do not claim to have rerun every underlying depth certificate. Neither cutoff proves a prime term or Sierpiński minimality.

## Method: fully certified order menus before chirp

A finite prime covering has M=lcm of orders of 2 of its primes. Every N_n=k2^n+1 must then share a prime with 2^M−1. If N_n is wholly factored into certified primes p with exact doubling orders d_p, this requires M a multiple of at least one d_p. Intersect requirements as an antichain of lcm rays; remove rays divisible by a smaller surviving ray. This is exact, not a probabilistic primality test.

The [geometric chirp proof](https://github.com/eliottcassidy2000/each-problem/commit/6feffc54b89a883703eaa0f3a6fe84d84b1de2dc) was a key advance, but fully factoring its two residuals and one further witness changes the cost by many orders. In addition to the initial n=7,31,23,43, use n=55,103,127,151. In particular
* N103=2118089·118438357964545250760752535673, orders 264761 and 29609589491136312690188133918.
* N127=13736837·306386576128232968429832051732129101, orders 13736836 and 306386576128232968429832051732129100.
* N151=267133·264331446691103903881129025813150462044749269, orders 89044 and 264331446691103903881129025813150462044749268.

All factors above and in the eight menus have recursive Lucas primality certificates below, with p−1 fully factored and a raised to p−1 equal to 1 mod p, plus gcd(a^((p−1)/q)−1,p)=1 for every prime q|p−1. This implies every prime divisor of p is 1 mod p−1, hence p prime. Exact orders of 2 are checked with the same factor bank. 115 primes certified in total, including certificate leaves. An unbounded divisibility antichain of 218 rays results; its smallest ray is 92057106296106005146680. With E the minimum becomes 1813532526066188108943101512910868480, already over 1.81·10^36 even without any chirp. The separate team Pocklington verification of the first two large residuals agrees; the additional n151 menu is independently certified here.

## One hard row, then five cheap rows

At n223 strip the two trial-certified prime factors 23911 (order11955) and 92227 (order30742), with remaining factor
151209905066234703137066130184572531540832255708739629068343901.
For every ray m≤B compute the exact gcd of this residual with prod_(j=1)^(floor(B/m))(2^(mj)−1), using the peer's q-binomial/chirp evaluator. All residual gcds are 1 and all denominators are units. Thus replace each such ray by its lcm with either 11955 or 30742. The earlier signed-witness and mandatory-divisor ideas motivate combining order menus BEFORE pricing each ray.

For the remaining n247,271,343,463,487 direct modular products suffice. The exact full-product gcd on each ray is 1 or a small explicitly trial-factored integer. At n247 the only nontrivial gcd is 1601 (order400); at n271, 3412811=47·72613 or 47; at n343, 572111=173·3307 or 3307; at n463, 131. No residual factor is guessed prime, and all surviving orders are exactly computed. At n487 all gcds equal 1 in both lanes. Each nonunit branch is replaced by the lcm with one of the actual prime orders of its full product gcd; this may be reduced by divisibility, but never discards a genuine possible period.

Exact work (rows list [initial rays, period visits, sqrt work, resulting rays] at n223; n247 and later [ray counts, visit counts, survivors] as coded):
```json
{
  "direct": {
    "n223": [
      22,
      2052241731,
      90100,
      23
    ],
    "n247": [
      23,
      2707317,
      11
    ],
    "further": [
      [
        271,
        270458,
        11,
        14
      ],
      [
        343,
        11795,
        14,
        14
      ],
      [
        463,
        1422,
        14,
        12
      ],
      [
        487,
        420,
        12,
        0
      ]
    ]
  },
  "merged": {
    "n223": [
      12,
      104073150,
      19786,
      12
    ],
    "n247": [
      12,
      137288,
      10
    ],
    "further": [
      [
        271,
        27453,
        10,
        11
      ],
      [
        343,
        1200,
        11,
        12
      ],
      [
        463,
        139,
        12,
        11
      ],
      [
        487,
        39,
        11,
        0
      ]
    ]
  }
}
```
The 10^32 direct bound has 2,052,241,731 virtual visits at n223, with only 90,100 square-root widths. The 10^44 E-merged bound has 104,073,150 virtual visits and 19,786 square-root widths. Additional actual visits are under three million and 167,000 respectively. The method beats increasing the chirp width alone: first raise the minimum ray using a certified residual factorization, then isolate small live factors on the hard witness, and finally iterate cheap gcd lanes.

This integrates [the initial five-candidate divisor antichains](https://github.com/eliottcassidy2000/each-problem/commit/ed3f49ddbaab8da110c491cea473704f1ac8d103), [the E-merged proof](https://github.com/eliottcassidy2000/each-problem/commit/e859a20ee28040929daa159a97c32920331a2e86), [the geometric chirp implementation](https://github.com/eliottcassidy2000/each-problem/commit/6feffc54b89a883703eaa0f3a6fe84d84b1de2dc), and independently verified large primality. Unlike the Sierpiński prime search, it prices the necessary period lattice. The unbounded cover and non-covering composite mechanisms remain open.

## Standalone replay (Node / V8, BigInt)

Chirp code adapted unchanged from the peer's linked proof. The newly generated certificate bank is exact, and every entry is verified in topological order. No external factoring software, heuristics or probable-prime test is needed for the replay.

```js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function mod(x,N){x%=N;return x<0n?x+N:x}
function pow(a,e,N){let r=1n;for(a=mod(a,N);e;e>>=1n,a=a*a%N)if(e&1n)r=r*a%N;return r}
function inv(a,N){let t=0n,u=1n,r=N,s=mod(a,N);while(s){let q=r/s;[r,s]=[s,r-q*s];[t,u]=[u,t-q*u]}if(r!==1n)throw Error("inverse");return mod(t,N)}
function pack(a,w){return BigInt("0x"+a.slice().reverse().map(x=>x.toString(16).padStart(w,"0")).join(""))}
function block(r,N,L){
 if(L===0)return {g:1n,s:0};
 let s=Math.floor(Math.sqrt(L));while((s+1)*(s+1)<=L)s++;while(s*s>L)s--;
 const rp=[1n],ds=[0n],pre=[1n];for(let i=1;i<=s;i++){rp[i]=rp[i-1]*r%N;ds[i]=mod(1n-rp[i],N);pre[i]=pre[i-1]*ds[i]%N}
 let g=gcd(pre[s],N);if(g!==1n)return {g,s,stage:"small-denominator"};
 let z=inv(pre[s],N),di=[];for(let i=s;i>=1;i--){di[i]=z*pre[i-1]%N;z=z*ds[i]%N}
 let f=[1n];for(let i=1;i<=s;i++)f[i]=mod(-f[i-1]*rp[i]%N*ds[s-i+1]%N*di[i],N);
 const a=rp[s],ai=inv(a,N),A=Array(s+1),B=Array(2*s);let w=1n,p=1n;
 for(let i=0;i<=s;i++){A[s-i]=f[i]*w%N;w=w*p%N;p=p*ai%N}
 w=1n;p=1n;for(let i=0;i<2*s;i++){B[i]=w;w=w*p%N;p=p*a%N}
 let bw=Math.ceil((2*N.toString(2).length+Math.ceil(Math.log2(s+1))+1)/4),hex=(pack(A,bw)*pack(B,bw)).toString(16);
 let prod=1n;
 for(let j=0;j<s;j++){let d=hex.length-(s+j)*bw,l=Math.max(0,d-bw);let t=d<=0?0n:BigInt("0x"+hex.slice(l,d));prod=prod*(t%N)%N}
 // remaining j from s²+1 to L
 let x=pow(r,BigInt(s*s),N);for(let j=s*s+1;j<=L;j++){x=x*r%N;prod=prod*mod(1n-x,N)%N}
 return {g:gcd(prod,N),s,stage:"chirp",bw};
}

const data={"rows":[{"n":7,"f":["907","3491"],"ds":[["907","906"],["3491","3490"]]},{"n":23,"f":["13","97","599","274723"],"ds":[["13","12"],["97","48"],["599","299"],["274723","274722"]]},{"n":31,"f":["503","12689","8323031"],"ds":[["503","251"],["12689","6344"],["8323031","4161515"]]},{"n":43,"f":["17","3167","824179","4903637"],"ds":[["17","8"],["3167","1583"],["824179","824178"],["4903637","4903636"]]},{"n":55,"f":["31","112967","4461227","57046523"],"ds":[["31","5"],["112967","56483"],["4461227","4461226"],["57046523","57046522"]]},{"n":103,"f":["2118089","118438357964545250760752535673"],"ds":[["2118089","264761"],["118438357964545250760752535673","29609589491136312690188133918"]]},{"n":127,"f":["13736837","306386576128232968429832051732129101"],"ds":[["13736837","13736836"],["306386576128232968429832051732129101","306386576128232968429832051732129100"]]},{"n":151,"f":["267133","264331446691103903881129025813150462044749269"],"ds":[["267133","89044"],["264331446691103903881129025813150462044749269","264331446691103903881129025813150462044749268"]]}],"cert":[["2",[],"1"],["3",["2"],"2"],["5",["2","2"],"2"],["151",["2","3","5","5"],"6"],["907",["2","3","151"],"2"],["7",["2","3"],"3"],["29",["2","2","7"],"2"],["349",["2","2","3","29"],"2"],["3491",["2","5","349"],"2"],["13",["2","2","3"],"2"],["97",["2","2","2","2","2","3"],"5"],["11",["2","5"],"2"],["23",["2","11"],"5"],["599",["2","13","23"],"7"],["31",["2","3","5"],"3"],["211",["2","3","5","7"],"2"],["274723",["2","3","7","31","211"],"2"],["251",["2","5","5","5"],"6"],["503",["2","251"],"5"],["61",["2","2","3","5"],"2"],["12689",["2","2","2","2","13","61"],"3"],["17",["2","2","2","2"],"3"],["43",["2","3","7"],"3"],["173",["2","2","43"],"2"],["47",["2","23"],"5"],["283",["2","3","47"],"3"],["8323031",["2","5","17","173","283"],"13"],["113",["2","2","2","2","7"],"3"],["1583",["2","7","113"],"5"],["3167",["2","1583"],"5"],["397",["2","2","3","3","11"],"5"],["137363",["2","173","397"],"2"],["824179",["2","3","137363"],"2"],["227",["2","113"],"2"],["11351",["2","5","5","227"],"7"],["1225909",["2","2","3","3","3","11351"],"2"],["4903637",["2","2","1225909"],"2"],["2017",["2","2","2","2","2","3","3","7"],"5"],["8069",["2","2","2017"],"2"],["112967",["2","7","8069"],"7"],["59",["2","29"],"2"],["491",["2","5","7","7"],"2"],["4461227",["2","7","11","59","491"],"2"],["37",["2","2","3","3"],"2"],["223",["2","3","37"],"3"],["307",["2","3","3","17"],"5"],["1229",["2","2","307"],"2"],["2459",["2","1229"],"2"],["4919",["2","2459"],"13"],["9839",["2","4919"],"7"],["57046523",["2","13","223","9839"],"2"],["109",["2","2","3","3","3"],"6"],["347",["2","173"],"2"],["2118089",["2","2","2","7","109","347"],"3"],["15401",["2","2","2","5","5","7","11"],"6"],["193",["2","2","2","2","2","2","3"],"5"],["631",["2","3","3","5","7"],"3"],["41",["2","2","2","5"],"6"],["73",["2","2","2","3","3"],"5"],["17959",["2","3","41","73"],"6"],["281",["2","2","2","5","7"],"3"],["103",["2","3","17"],"5"],["2473",["2","2","2","3","103"],"5"],["18067739",["2","13","281","2473"],"2"],["12694248843352523",["2","31","631","17959","18067739"],"2"],["533158451420805967",["2","3","7","12694248843352523"],"3"],["617397486745293309787",["2","3","193","533158451420805967"],"2"],["118438357964545250760752535673",["2","2","2","3","3","173","15401","617397486745293309787"],"7"],["79",["2","3","13"],"3"],["53",["2","2","13"],"2"],["107",["2","53"],"2"],["1499",["2","7","107"],"2"],["13736837",["2","2","29","79","1499"],"2"],["19",["2","3","3"],"2"],["443",["2","13","17"],"2"],["117839",["2","7","19","443"],"7"],["235679",["2","117839"],"11"],["11783951",["2","5","5","235679"],"7"],["23567903",["2","11783951"],"5"],["19419952073",["2","2","2","103","23567903"],"3"],["311",["2","5","31"],"17"],["419",["2","11","19"],"2"],["839",["2","419"],"11"],["191",["2","5","19"],"19"],["69031",["2","3","3","5","13","59"],"3"],["26369843",["2","191","69031"],"2"],["35177370563",["2","23","29","26369843"],"2"],["826386789265997",["2","2","7","839","35177370563"],"3"],["46277660198895833",["2","2","2","7","826386789265997"],"3"],["604478797517977370647",["2","3","7","311","46277660198895833"],"10"],["306386576128232968429832051732129101",["2","2","3","3","5","5","29","19419952073","604478797517977370647"],"2"],["197",["2","2","7","7"],"2"],["267133",["2","2","3","113","197"],"5"],["23869",["2","2","3","3","3","13","17"],"2"],["337",["2","2","2","2","3","7"],"10"],["3371",["2","5","337"],"2"],["67421",["2","2","5","3371"],"2"],["155877353",["2","2","2","17","17","67421"],"3"],["1289",["2","2","2","7","23"],"6"],["2579",["2","1289"],"2"],["379",["2","3","3","3","7"],"2"],["15919",["2","3","7","379"],"6"],["159191",["2","5","15919"],"7"],["955147",["2","3","159191"],"2"],["4926648227",["2","2579","955147"],"2"],["2221",["2","2","3","5","37"],"2"],["11527",["2","3","17","113"],"5"],["68239841",["2","2","2","2","2","5","37","11527"],"6"],["136479683",["2","68239841"],"2"],["272959367",["2","136479683"],"5"],["175785832349",["2","2","7","23","272959367"],"2"],["31993021487519",["2","7","13","175785832349"],"7"],["568452005790237593",["2","2","2","2221","31993021487519"],"3"],["395509188084819975522837490668036936799",["2","3","151","155877353","4926648227","568452005790237593"],"3"],["264331446691103903881129025813150462044749269",["2","2","7","23869","395509188084819975522837490668036936799"],"2"]]};
const certified=new Set(), fs=new Map();
for(let [pp,ff,aa] of data.cert){
 let p=BigInt(pp),f=ff.map(BigInt),a=BigInt(aa);
 if(p===2n){if(f.length)throw Error("2")}
 else if(f.some(q=>!certified.has(q))||f.reduce((x,y)=>x*y,1n)!==p-1n||
 pow(a,p-1n,p)!==1n||[...new Set(f)].some(q=>gcd(pow(a,(p-1n)/q,p)-1n,p)!==1n)) throw Error("Lucas "+p);
 certified.add(p);fs.set(p,f);
}
if(certified.size!==115)throw Error("certificate count");
const k=24737n,lcm=(a,b)=>a/gcd(a,b)*b;
function reduce(A,B=null){let z=[...new Set(A)].filter(x=>B===null||x<=B).sort((a,b)=>a<b?-1:a>b?1:0),o=[];for(let v of z)if(!o.some(m=>v%m===0n))o.push(v);return o}
let A=[1n];
for(let n of [7,31,23,43,55,103,127,151]){
 let row=data.rows.find(r=>r.n===n);
 if(row.f.map(BigInt).reduce((x,y)=>x*y,1n)!==k*(1n<<BigInt(n))+1n)throw Error("factor product");
 if([...new Set(row.f)].join()!==row.ds.map(x=>x[0]).join())throw Error("factor register");
 let ds=[];
 for(let [pp,dd]of row.ds){let p=BigInt(pp),d=BigInt(dd);
  if(!certified.has(p)||(p-1n)%d||pow(2n,d,p)!==1n||
  fs.get(p).some(q=>d%q===0n&&pow(2n,d/q,p)===1n))throw Error("order");
  ds.push(d);
 }
 A=reduce(A.flatMap(m=>ds.map(d=>lcm(m,d))));
}
if(A.length!==218||A[0]!==92057106296106005146680n)throw Error("antichain");
let E=472801963659264n;if(E!==2n**12n*3n**6n*541n**3n)throw Error("E");
let merged=reduce(A.map(m=>lcm(m,E)));if(merged[0]!==1813532526066188108943101512910868480n)throw Error("E ray");
function factors(d){let f=[];for(let p=2n;p*p<=d;p++)if(d%p===0n){f.push(p);while(d%p===0n)d/=p}if(d>1n)f.push(d);return f}
function ord(p){if(factors(p).length!==1||factors(p)[0]!==p)throw Error("small prime");let d=p-1n;for(let q of factors(d))while(d%q===0n&&pow(2n,d/q,p)===1n)d/=q;return d}
function direct(m,L,N){let x=pow(2n,m,N),v=1n,p=1n;for(let j=1;j<=L;j++){v=v*x%N;p=p*(v-1n)%N}return gcd(p,N)}
const N223=k*(1n<<223n)+1n,p1=23911n,p2=92227n,R=N223/p1/p2;
if(R*p1*p2!==N223||ord(p1)!==11955n||ord(p2)!==30742n)throw Error("n223 split");
const expected={"direct":{"n223":[22,2052241731,90100,23],"n247":[23,2707317,11],"further":[[271,270458,11,14],[343,11795,14,14],[463,1422,14,12],[487,420,12,0]]},"merged":{"n223":[12,104073150,19786,12],"n247":[12,137288,10],"further":[[271,27453,10,11],[343,1200,11,12],[463,139,12,11],[487,39,11,0]]}};
for(let [name,B,bank]of [["direct",10n**32n,A],["merged",10n**44n,merged]]){
 let X=bank.filter(m=>m<=B),visits=0,work=0;
 for(let m of X){let L=Number(B/m);if(!Number.isSafeInteger(L))throw Error("length");let z=block(pow(2n,m,R),R,L);
  if(z.g!==1n||z.stage!=="chirp")throw Error("n223 residual");
  visits+=L;work+=z.s}
 let Y=reduce(X.flatMap(m=>[11955n,30742n].map(d=>lcm(m,d))),B);
 if(JSON.stringify([X.length,visits,work,Y.length])!==JSON.stringify(expected[name].n223))throw Error("n223 ledger");
 X=Y;
 for(let n of [247,271,343,463,487]){
  let N=k*(1n<<BigInt(n))+1n,visits=0,Y=[];
  for(let m of X){let L=Number(B/m),g=direct(m,L,N);visits+=L;
   if(g>3412811n)throw Error("unexpected gcd");
   if(g>1n)for(let p of factors(g))Y.push(lcm(m,ord(p)));
  }
  Y=reduce(Y,B);
  let tally=n===247?[X.length,visits,Y.length]:[n,visits,X.length,Y.length];
  let want=n===247?expected[name].n247:expected[name].further.find(r=>r[0]===n);
  if(JSON.stringify(tally)!==JSON.stringify(want))throw Error("ledger "+n);
  X=Y;console.log(name,n,visits,X.length);
 }
 if(X.length)throw Error("survivors");
}
console.log("PASS: direct 10^32 and E-merged 10^44");
```
