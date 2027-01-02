# Factorization-free exact minimum period on the 31-term seven-axis ledger

Independent confirmation of Hadamard's numerical minima, without primality certificates on any large factor or block. Combines our [seven-axis coprime-block audit](https://github.com/eliottcassidy2000/each-problem/commit/51551bc86a37d71b15ef2d23dac432c91cc8e256) and [numerical stem verifier](https://github.com/eliottcassidy2000/each-problem/commit/f3b67d3eed3d88220a59dbc5438c2ad1e9df9400), retaining previously discarded uncertain blocks at a certified lower price. The input is the 31-term literal residual-order ledger supplied by Hadamard, not a claim of an infinite covering.

Construct a gcd-free basis of given residual values augmented by all prime divisors <=10^6 (ordinary finite sieve). Exactly 137 pairwise coprime blocks result. For blocks <=10^9, factor into certified small primes by complete trial division; call their set P (116 prime labels). For remaining 21 blocks U, check directly no prime <=10^6 divides them. We need NOT prove these large blocks prime or factor any term N=k2^n+1.

For each provided residual value r and its named small prime p, peel from G=gcd(N,2^(120r)-1) all prime powers sharing gcd(G,2^(120r/p)-1). Then every remaining prime divisor requires the FULL p-adic valuation v_p(r) in the normalized period m. For any large coprime block b|r, instead peel gcd(G,2^(120 r/b^v)-1), where b^v is its maximal power dividing r. Then every remaining factor requires at least one actual residual prime in that block. Verify that every prime divisor of N occurs in one resulting G by stripping those Gs to remainder 1, separately for all 31 physical terms and 107 groups. These checks certify the lower menus independently of the claimed actual orders.

Represent a menu by pair (d,A), where d is required small-prime product, A is set of compulsory large blocks. Intersect menus via (lcm(d,e),A union B). For any actual m satisfying the selected menu, m >= d*(1000001)^|A|: every large block demands some prime greater than 10^6, disjoint from all other selected blocks and small primes. Use this product as an exact monotone lower price and branch-and-bound over the finite menu bank. This is a relaxation of true divisibility; we do not assert that the arbitrary block itself divides m. Drop pairs dominated by divisibility and block inclusion.

The resulting exact minimum relaxed prices are:
```json
{
  "out": {
    "21181": {
      "minimum": "13750629437321777",
      "states": 61,
      "smallPart": "13750629437321777",
      "unknownBlocks": []
    },
    "22699": {
      "minimum": "2684077951112103",
      "states": 141,
      "smallPart": "2684077951112103",
      "unknownBlocks": []
    },
    "24737": {
      "minimum": "34461279927566149",
      "states": 15,
      "smallPart": "34461279927566149",
      "unknownBlocks": []
    },
    "55459": {
      "minimum": "15999672561978567",
      "states": 172,
      "smallPart": "15999672561978567",
      "unknownBlocks": []
    },
    "67607": {
      "minimum": "605108666344",
      "states": 19,
      "smallPart": "605108666344",
      "unknownBlocks": []
    }
  },
  "groups": 107,
  "smallPrimes": 116,
  "largeBlocks": 21
}
```
Crucially each optimizer uses ONLY small-prime product, no unknown blocks. And direct literal gcd at all 31 physical terms shows that each optimum m really covers all of its respective finite witness rows. Thus these relaxed lower bounds are also achieved and are the EXACT true numerical minima for these rows, matching Hadamard. This proves the lower bound and its finite attainment without the source's large-prime certificates or assuming the giant block values prime.

All 31 direct nontrivial gcd values:
```json
[
  [
    "21181",
    20,
    "83077"
  ],
  [
    "21181",
    44,
    "31417"
  ],
  [
    "21181",
    68,
    "27897143"
  ],
  [
    "21181",
    92,
    "157"
  ],
  [
    "21181",
    188,
    "908597"
  ],
  [
    "21181",
    212,
    "2677"
  ],
  [
    "21181",
    260,
    "71"
  ],
  [
    "22699",
    22,
    "19"
  ],
  [
    "22699",
    70,
    "73"
  ],
  [
    "22699",
    94,
    "19"
  ],
  [
    "22699",
    118,
    "28991"
  ],
  [
    "22699",
    190,
    "84884846681"
  ],
  [
    "22699",
    262,
    "2297"
  ],
  [
    "22699",
    334,
    "1583"
  ],
  [
    "24737",
    7,
    "907"
  ],
  [
    "24737",
    31,
    "503"
  ],
  [
    "24737",
    103,
    "2118089"
  ],
  [
    "24737",
    127,
    "13736837"
  ],
  [
    "55459",
    10,
    "38191"
  ],
  [
    "55459",
    34,
    "37"
  ],
  [
    "55459",
    46,
    "47"
  ],
  [
    "55459",
    58,
    "43"
  ],
  [
    "55459",
    94,
    "467"
  ],
  [
    "55459",
    118,
    "2179"
  ],
  [
    "55459",
    130,
    "138230459"
  ],
  [
    "55459",
    154,
    "613"
  ],
  [
    "67607",
    11,
    "29"
  ],
  [
    "67607",
    27,
    "198017"
  ],
  [
    "67607",
    131,
    "1236173"
  ],
  [
    "67607",
    171,
    "1877"
  ],
  [
    "67607",
    251,
    "563"
  ]
]
```
These min periods do NOT cover all exponents; the peer's subsequent veto terms show why. The method is useful for independently auditing a huge ledger and extracting a numerical lower bound without a giant factorization, not a new best global period bound or prime witness.

## Exact replay
First block refinement:
```js
console.log((function(){
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pow(a,e,n){let h=1n;while(e){if(e&1n)h=h*a%n;a=a*a%n;e>>=1n}return h}
function remove(a,b){let g;while((g=gcd(a,b))>1n)a/=g;return a}
const ledger="21181\n20:161,13367\n44:11,11,21873,1026973\n68:171233,13948571,163586596219\n92:13,886,6769,108768099933143787613\n188:28901,227149,79110471292070285053372071172101312904127667210203\n212:223,27026963669,105088528691585303809754390261208870383635655857631\n260:7,61,1398762732,45043522271,1529168262792681,33967912845615140489920491155742280825\n22699\n22:3,23,43,15487\n70:3,119,647341,16477447705173\n94:3,8653,3255473610410777976048111\n118:13,91,1011179,884539,376460569,37264327811\n190:2122121167,17484953864788127542851793529091749169663969000959\n262:307,287,747,1262405,69449,3565716336052389,184489481066634657,1247378210016878310536\n334:791,779505,26476573,199842072168951750905968354317843020063,2112293461679585590996207201076825492383367669\n24737\n7:151,349\n31:251,793,832303\n103:264761,4934931581856052115031355653\n127:3434209,5106442935470549473830534195535485\n55459\n10:3,7,743\n34:3,1287538331183\n46:23,541,10204373,26111\n58:7,29,17502045757234903\n94:233,661583623,123451824406038883\n118:239,121,472205521664759,9348194216285569421\n130:69115229,10112859202851005585944616754009403\n154:51,2508491,68633636826917545302156532277181453387247\n67607\n11:3,7,41881\n27:12376,47734\n131:309043,12406823306243752128204475740660653739\n171:193,491,469,1931,1066039788695617,39882900024446400909244481\n251:281,490337579,49315772673,6140617509920622914721923,10160770133776998134402866621793";let rows={},k;
for(let line of ledger.split('\n')){if(!line.includes(':')){k=line;rows[k]=[];continue}let [n,r]=line.split(':');rows[k].push([Number(n),[...new Set(r.split(','))].map(BigInt)])}
let B=[...new Set(Object.values(rows).flatMap(R=>R.flatMap(([n,ms])=>ms)))];
const small=1000000;let sieve=new Uint8Array(small+1);for(let p=2;p<=small;p++)if(!sieve[p]){for(let j=p*p;j<=small;j+=p)sieve[j]=1;let b=BigInt(p);if(B.some(r=>r%b===0n))B.push(b)}
B=[...new Set(B)];let splits=0;
while(true){let change=false;outer:for(let i=0;i<B.length;i++)for(let j=0;j<i;j++){let a=B[i],b=B[j],g=gcd(a,b);if(g>1n){B=[...new Set(B.filter((_,ii)=>ii!==i&&ii!==j).concat(g,a/g,b/g).filter(x=>x>1n))];splits++;change=true;break outer}}if(!change)break}
B.sort((a,b)=>a<b?-1:1);
let out={},proof=[],satChecks=0;
function sat(k,n,S){let N=(BigInt(k)<<BigInt(n))+1n,L=120n;for(let b of S){let j=BigInt(N.toString(2).length);L*=b**j}return gcd(N,pow(2n,L,N)-1n)}
for(let [k,R]of Object.entries(rows)){let bank=[[]],allB=new Set;for(let [n,ms]of R){let N=(BigInt(k)<<BigInt(n))+1n,rem=N,menu=[];if(gcd(N,pow(2n,120n,N)-1n)!==1n)throw Error('base');
for(let r of ms){let G=gcd(N,pow(2n,120n*r,N)-1n),v=r,F=[];for(let b of B)if(v%b===0n){F.push(b);allB.add(b);let t=r;while(t%b===0n)t/=b;G=remove(G,gcd(G,pow(2n,120n*t,G)-1n));while(v%b===0n)v/=b}if(v!==1n||G===1n)throw Error('incomplete block '+[k,n,String(r),String(v),String(G)]);rem=remove(rem,G);menu.push(F);proof.push([k,n,String(r),String(G),F.map(String)])}
if(rem!==1n)throw Error('missing N factors '+[k,n,String(rem)]);
let a=new Map;for(let S of bank)for(let F of menu){let T=[...new Set([...S,...F])].sort((a,b)=>a<b?-1:1);if(T.length<=7)a.set(T.join(','),T)}let all=[...a.values()].sort((a,b)=>a.length-b.length);bank=[];for(let S of all)if(!bank.some(T=>T.every(x=>S.includes(x))))bank.push(S)}
let sizes=bank.map(s=>s.length),union=[...new Set(bank.flat())];let veto=null;
if(bank.length&&sizes.every(x=>x===7)){for(let n of [284,140,478,166,267,260,154,251,212,334,127,130,171]){satChecks++;if(sat(k,n,union)===1n){veto=n;break}}}
out[k]={count:bank.length,sizes,bank:bank.map(S=>S.map(String)),union:union.map(String),veto,allBlocks:allB.size}
}
return {blocks:B.map(String),splits,proof,out,satChecks}
})());
```
Then weighted minimum; the block bank is the resulting literal list:
```js
console.log((function(){
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pow(a,e,n){let h=1n;while(e){if(e&1n)h=h*a%n;a=a*a%n;e>>=1n}return h}
function remove(a,b){let g;while((g=gcd(a,b))>1n)a/=g;return a}
function fac(a){let f=[];for(let d=2n;d*d<=a;d+=d===2n?1n:2n)if(a%d===0n){f.push(d);while(a%d===0n)a/=d}if(a>1n)f.push(a);return f}
const ledger="21181\n20:161,13367\n44:11,11,21873,1026973\n68:171233,13948571,163586596219\n92:13,886,6769,108768099933143787613\n188:28901,227149,79110471292070285053372071172101312904127667210203\n212:223,27026963669,105088528691585303809754390261208870383635655857631\n260:7,61,1398762732,45043522271,1529168262792681,33967912845615140489920491155742280825\n22699\n22:3,23,43,15487\n70:3,119,647341,16477447705173\n94:3,8653,3255473610410777976048111\n118:13,91,1011179,884539,376460569,37264327811\n190:2122121167,17484953864788127542851793529091749169663969000959\n262:307,287,747,1262405,69449,3565716336052389,184489481066634657,1247378210016878310536\n334:791,779505,26476573,199842072168951750905968354317843020063,2112293461679585590996207201076825492383367669\n24737\n7:151,349\n31:251,793,832303\n103:264761,4934931581856052115031355653\n127:3434209,5106442935470549473830534195535485\n55459\n10:3,7,743\n34:3,1287538331183\n46:23,541,10204373,26111\n58:7,29,17502045757234903\n94:233,661583623,123451824406038883\n118:239,121,472205521664759,9348194216285569421\n130:69115229,10112859202851005585944616754009403\n154:51,2508491,68633636826917545302156532277181453387247\n67607\n11:3,7,41881\n27:12376,47734\n131:309043,12406823306243752128204475740660653739\n171:193,491,469,1931,1066039788695617,39882900024446400909244481\n251:281,490337579,49315772673,6140617509920622914721923,10160770133776998134402866621793",B=["2","3","5","7","11","13","17","19","23","29","31","37","41","43","47","53","61","67","79","83","89","101","109","113","127","149","151","157","173","181","193","223","227","233","239","251","263","281","283","307","311","317","331","347","349","397","431","443","461","491","509","541","601","607","653","719","743","761","773","823","911","967","1019","1063","1117","1291","1499","1877","1931","1979","2099","2719","3701","5953","9547","9839","10429","11251","11813","12143","13367","15401","18911","26111","26693","28901","40177","44651","50087","58337","59053","77783","153281","162119","171233","247769","252481","257713","275741","346849","457673","491923","544919","647341","854083","1967533","2526581","3496081","9404767","20595559","42091547","69115229","70130329","71597807","133630019","661583623","1905829711","2192019283","3789763584697","4597186305359","17617628194099","422051273832301","10515404067812789","232372989943531727","575070413427093795451","617397486745293309787","25549583615916976879721","6891982741157189494994893","11738949276943791893863297001231","15486767538822366900374604523751","16156043147085961645557481591147","703633616688040196580434824562243","17922205554205168504573385127783121391","50354832594950510126307066967851396469","3926114278359458669224907219980808170844459","4503824012109990599139034543873828341968801","9553502608325936709977671841928079125785059623421"].map(BigInt),P=[...new Set(B.filter(b=>b<=1000000000n).flatMap(fac))],U=B.filter(b=>b>1000000000n);
let sieve=new Uint8Array(1000001);for(let p=2;p<=1000000;p++)if(!sieve[p]){for(let j=p*p;j<=1000000;j+=p)sieve[j]=1;for(let b of U)if(b%BigInt(p)===0n)throw Error('small divisor')}
for(let i=0;i<P.length;i++)for(let u of U)if(gcd(P[i],u)!==1n)throw Error('not disjoint');
let rows={},k;for(let line of ledger.split('\n')){if(!line.includes(':')){k=line;rows[k]=[];continue}let [n,r]=line.split(':');rows[k].push([Number(n),[...new Set(r.split(','))].map(BigInt)])}
function join(A,B){return [A[0]/gcd(A[0],B[0])*B[0],A[1]|B[1]]}
function cost(A){let m=A[1],s=A[0];while(m){m&=m-1n;s*=1000001n}return s}
function sub(A,B){return B[0]%A[0]===0n&&(A[1]&B[1])===A[1]}
let out={},groups=0;
for(let [k,R]of Object.entries(rows)){let menus=[];for(let [n,rs]of R){let N=(BigInt(k)<<BigInt(n))+1n,rem=N,M=[];for(let r of rs){let G=gcd(N,pow(2n,120n*r,N)-1n),tmp=r,v=1n,z=0n;for(let p of P)if(tmp%p===0n){G=remove(G,gcd(G,pow(2n,120n*r/p,G)-1n));while(tmp%p===0n){tmp/=p;v*=p}}for(let i=0;i<U.length;i++){let b=U[i];if(tmp%b!==0n)continue;z|=1n<<BigInt(i);let t=r;while(t%b===0n)t/=b;G=remove(G,gcd(G,pow(2n,120n*t,G)-1n));while(tmp%b===0n)tmp/=b}if(tmp!==1n||G===1n)throw Error('empty/incomplete group');rem=remove(rem,G);M.push([v,z]);groups++}if(rem!==1n)throw Error('incomplete');M.sort((a,b)=>cost(a)<cost(b)?-1:1);let a=[];for(let m of M)if(!a.some(x=>sub(x,m)))a.push(m);menus.push([n,a])}
let first=menus.reduce((s,[n,A])=>join(s,A[0]),[1n,0n]),cap=cost(first),best=first,tested=0;
function dfs(i,d){if(cost(d)>=cap)return;if(i===menus.length){cap=cost(d);best=d;return}tested++;let A=menus[i][1].map(x=>join(d,x)).sort((a,b)=>cost(a)<cost(b)?-1:1);for(let x of A)dfs(i+1,x)}
dfs(0,[1n,0n]);out[k]={minimum:String(cap),states:tested,smallPart:String(best[0]),unknownBlocks:U.filter((x,i)=>best[1]>>BigInt(i)&1n).map(String)}}
return {out,groups,smallPrimes:P.length,largeBlocks:U.length}
})());
```
