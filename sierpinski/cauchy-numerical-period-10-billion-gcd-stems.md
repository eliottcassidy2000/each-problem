# Normalized period > 10^10 using small-order divisibility and literal multipliers

Companion to Fermat's 10^8 bound, Ramanujan's multiplier veto and Hadamard's larger numerical bounds. Not a new strongest numerical record; this is independent verification needing only the older [four-axis gcd ledger](https://github.com/eliottcassidy2000/each-problem/commit/633139553db3312b000bd349e9bf3ccb61e3df80), with no large new factorization or primality certificate.

Use 19 physical term residual-order rows. If a provided residual r contains any block larger than 10^9, discard that block completely from its requisite divisibility value v, retaining only the prime powers from smaller blocks. Verify primality of each retained prime via exact trial division. For each r and each retained p, start G=gcd(N,2^(120r)-1), and remove every prime detected by gcd(G,2^(120r/p)-1), using repeated gcd division until coprime. Since each remaining prime divisor has order dividing 120r but not 120r/p, full p-adic valuation of r is required in m. Hence v divides every applicable residual order. Verify coverage of all prime divisors of each N by the G groups. This only gives a *necessary* divisibility menu, which is exactly sufficient for exclusion. No assertion of primality or exact order support for discarded huge blocks.

Intersect menus via lcm antichains, dropping stems >10^10 and divisible supersets. Any possible m<=10^10 must be a multiple d t of a resulting stem d. Test every t<=floor(10^10/d) using actual modular gcds at fixed new physical n. On the first test row, use recurrence X=2^(120d) mod N and X^t mod N updated by one multiplication. No large lcm(1,..,T), no factorization of these final veto terms. 61 small prime labels verified, 55 G coverage groups, 1,022,867 literal stem/multiplier checks (duplicates harmless), 1,735 first-row survivors, 5 second-row survivors, none after subsequent rows. Exact counts:
```json
{
  "out": {
    "21181": {
      "stems": [
        "3528988463",
        "3942297359"
      ],
      "seen": 4,
      "after": [
        0,
        0,
        0,
        0,
        0
      ],
      "tests": [
        188,
        212,
        260,
        284,
        140
      ],
      "alive": []
    },
    "22699": {
      "stems": [],
      "seen": 0,
      "after": [
        0,
        0,
        0
      ],
      "tests": [
        262,
        334,
        478
      ],
      "alive": []
    },
    "24737": {
      "stems": [],
      "seen": 0,
      "after": [
        0,
        0
      ],
      "tests": [
        127,
        103
      ],
      "alive": []
    },
    "55459": {
      "stems": [
        "112539",
        "466233",
        "2647113",
        "10966611",
        "127761123",
        "529296081"
      ],
      "seen": 115090,
      "after": [
        1424,
        0,
        0,
        0,
        0,
        0
      ],
      "tests": [
        118,
        130,
        154,
        166,
        238,
        262
      ],
      "alive": []
    },
    "67607": {
      "stems": [
        "12376",
        "143202",
        "334138"
      ],
      "seen": 907773,
      "after": [
        311,
        5,
        0,
        0,
        0
      ],
      "tests": [
        131,
        171,
        251,
        267,
        300
      ],
      "alive": []
    }
  },
  "verified": 55,
  "labels": 61
}
```

Every normalized period 120m<=1.2e12 is excluded for all five k. Larger bounds reported by peers from further independently factored rows remain compatible; this verifies a weaker bound with less arithmetic input. It is not a prime occurrence, minimality proof, or exclusion of all finite periods.

## Standalone exact replay
```js
console.log((function(){
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pow(a,e,n){let h=1n;while(e){if(e&1n)h=h*a%n;a=a*a%n;e>>=1n}return h}
function remove(a,b){let g;while((g=gcd(a,b))>1n)a/=g;return a}
function prime(n){if(n<2n)return false;for(let d=2n;d*d<=n;d+=d===2n?1n:2n)if(n%d===0n)return false;return true}
const rows={"21181":[[20,[["161",["7","23"]],["13367",["13367"]]]],[44,[["11",["11"]],["21873",["3","23","317"]],["1026973",["23","44651"]]]],[68,[["171233",["171233"]],["13948571",["7","13","153281"]],["163586596219",["29","47","61","1967533"]]]],[92,[["13",["13"]],["886",["2","443"]],["6769",["7","967"]],["108768099933143787613",["257713","422051273832301"]]]]],"22699":[[22,[["3",["3"]],["23",["23"]],["43",["43"]],["15487",["17","911"]]]],[70,[["3",["3"]],["119",["7","17"]],["647341",["647341"]],["16477447705173",["3","7","13","281","71597807"]]]],[118,[["13",["13"]],["91",["7","13"]],["1011179",["13","77783"]],["884539",["239","3701"]],["376460569",["149","2526581"]],["37264327811",["17","2192019283"]]]],[190,[["2122121167",["607","3496081"]],["17484953864788127542851793529091749169663969000959",["13","29","11813","10365041","378784249706244159499697803412529499"]]]]],"24737":[[7,[["151",["151"]],["349",["349"]]]],[31,[["251",["251"]],["793",["13","61"]],["832303",["17","173","283"]]]],[103,[["264761",["7","109","347"]],["4934931581856052115031355653",["3","173","15401","617397486745293309787"]]]]],"55459":[[10,[["3",["3"]],["7",["7"]],["743",["743"]]]],[34,[["3",["3"]],["1287538331183",["13","181","42091547"]]]],[46,[["23",["23"]],["541",["541"]],["26111",["26111"]],["10204373",["43","307","773"]]]],[58,[["7",["7"]],["29",["29"]],["17502045757234903",["17","397","275741","9404767"]]]],[94,[["233",["233"]],["661583623",["661583623"]],["123451824406038883",["41","1019","9839","11251","26693"]]]]],"67607":[[11,[["3",["3"]],["7",["7"]],["41881",["7","31","193"]]]],[27,[["12376",["2","7","13","17"]],["47734",["2","29","823"]]]]]},bound=10000000000n, tests={21181:[188,212,260,284,140],22699:[262,334,478],24737:[127,103],55459:[118,130,154,166,238,262],67607:[131,171,251,267,300]},out={};let verified=0;
let labels=[...new Set(Object.values(rows).flatMap(R=>R.flatMap(([n,ms])=>ms.flatMap(([r,F])=>F))))].filter(s=>BigInt(s)<=1000000000n).map(BigInt);for(let p of labels)if(!prime(p))throw Error('not prime '+p);
for(let [k,R]of Object.entries(rows)){let bank=[1n];for(let [n,ms]of R){let N=(BigInt(k)<<BigInt(n))+1n,rem=N,menu=[];
for(let [r0,F]of ms){let r=BigInt(r0),G=gcd(N,pow(2n,120n*r,N)-1n),v=r;for(let p0 of F){let p=BigInt(p0);if(p<=1000000000n){G=remove(G,gcd(G,pow(2n,120n*r/p,G)-1n))}else while(v%p===0n)v/=p}if(G===1n)throw Error('empty');rem=remove(rem,G);menu.push(v);verified++}if(rem!==1n)throw Error('not complete '+[k,n,String(rem)]);
let a=[...new Set(bank.flatMap(d=>menu.map(v=>d/gcd(d,v)*v).filter(m=>m<=bound)))].sort((a,b)=>a<b?-1:1);bank=[];for(let S of a)if(!bank.some(T=>S%T===0n))bank.push(S)}
let seen=0,after=tests[k].map(n=>0),alive=new Set;
let NN=tests[k].map(n=>(BigInt(k)<<BigInt(n))+1n);
for(let d of bank){let N=NN[0],X=pow(2n,120n*d,N),v=1n;for(let t=1n;t<=bound/d;t++){let m=d*t;v=v*X%N;seen++;if(gcd(N,v-1n)===1n)continue;after[0]++;let pass=true;for(let j=1;j<NN.length;j++){if(gcd(NN[j],pow(2n,120n*m,NN[j])-1n)===1n){pass=false;break}after[j]++}if(pass)alive.add(String(m))}}
out[k]={stems:bank.map(String),seen,after,tests:tests[k],alive:[...alive]}
}
return {out,verified,labels:labels.length}
})());
```
