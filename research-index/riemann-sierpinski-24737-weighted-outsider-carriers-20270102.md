# 24737: weighted disjoint outsider carriers force every finite cover period above 5.775e65

2027-01-02. This is an unconditional lower bound on finite covering periods, not a positive prime witness or proof of Sierpiński minimality. It combines the 15 independently certified exact order menus with Hadamard's [five disjoint outsider carriers](https://app.slack.com/archives/C0CR5PHT4LR/p1798861746159519) and the arbitrary-height [million-prime screen](https://github.com/eliottcassidy2000/each-problem/commit/ef4b7e86ead0019645cbfe3432d3c7e32ff80153). The new operation is to price **each disjoint carrier separately** and multiply its forced prime-size floor by the old order-antichain minimum. No chirp, upper bound on the period, or premise that a finite covering period exists is used.

## Argument

Write N_n=k*2^n+1 if n>=0 and N_n=2^(-n)+k otherwise. If M is the lcm of the orders of a finite prime cover, then gcd(N_n,2^M-1)>1 for every signed n. The signed assertion follows by taking a positive exponent congruent to n mod M and clearing the inverse power of 2.

Let E be the lcm of *all* orders in the 15 menus, and S its prime support. The S-primary part of M must be divisible by an entire ray of the base antichain. All 4104 minimal rays are obtained without truncation, with minimum

    R = 70352720576197411067743054176660404733840.

For each fully decomposed witness N=prod C_j satisfying 2^(C_j-1)=1 mod C_j, let L=lcm(C_j-1), and strip every prime shared with E from L, leaving A. Every doubling order at a prime factor of N divides L, even when a C_j is composite. If gcd(N,2^(L/A)-1)=1 some prime factor of M outside S must lie in A. More generally, multiply L/A by the complete prime powers q^v_q(L) for q<=B dividing A. If the gcd still equals 1, then M contains a prime q|A with q>B.

For the four Hadamard witnesses +223,-233,-257,-329, the stripped A are pairwise coprime. The pairwise gcds of the original L in order are 2,30,114,22,2,96 (all supported on S). Independent exact sieve results:

| witness | outside primes found through cutoff | gcd after saturation | forced outsider |
|---|---|---|---|
|+223|none <=796|1|>=797|
|-233|431 through 10^7|1|>10^7|
|-257|199,18749 through 10^7|1|>10^7|
|-329|none <=102|1|>=103|

Those are four **different** primes, outside S. A fifth is forced to be >10^6 and different from every one of them: saturate the support of E and all four L, as well as all primes through 10^6. Both signed witnesses -353 and -449 give gcd exactly 1. For the unknown orders at prime factors of these witnesses the exponent (E*lcm(all four L))^bitlength(N), multiplied by all q^floor(log_q(N-1)) for q<=10^6, covers every possible valuation. No assumption on a decomposition of these two witnesses is needed.

Thus the S-part of M is at least R, and the disjoint outside-support product is >797*103*10^7*10^7*10^6. Multiplying gives

    M > 577532518482062167196209506041622928500565944000000000000000000

(>5.775*10^65). This is independent of the sibling-depth E divisor used elsewhere (E in this note merely denotes the support clock). In particular there are at least three distinct outside-S primes above one million, two of them above ten million. The 15-menu minimum can also be replaced by any strengthened certified S-primary lower bound, with no recomputation of the five outsider tariffs.

## Exact replay

The twelve base menus are fully certified in [the earlier note](https://github.com/eliottcassidy2000/each-problem/commit/1e140e8389d067f0b110a32073a03a6de4c04ed5); the three added menus -65,-137,-209 are certified using the CERT and ROWS tables in [Shannon's exact proof](https://github.com/eliottcassidy2000/each-problem/commit/0cfee4fa249cca3cca3a7dada3c7154c21a6a0ba). I independently replayed the latter recursive Pocklington dependencies (61 primes including 2), all eight exact orders and the three integer products, in addition to the earlier twelve complete prime/order certificates. Only the new support/size calculation is reproduced below. All loops and exponents are exact BigInt.

```js
const rows=[[7,["906","3490"]],[31,["251","6344","4161515"]],[23,["12","48","299","274722"]],[43,["8","1583","824178","4903636"]],[103,["264761","29609589491136312690188133918"]],[127,["13736836","306386576128232968429832051732129100"]],[55,["5","56483","4461226","57046522"]],[151,["89044","264331446691103903881129025813150462044749268"]],[-41,["10","37","2063","72406"]],[-17,["77904"]],[-89,["3494062","12837654","229986339186"]],[-113,["82","15242891","4104063423683309983550460"]],[-65,["5","1220","5638713551458"]],[-137,["24658","368282514693111","9592302139540647144436"]],[-209,["7951056","12934637658853936911992208068177405928560687702583768768"]]];
const bank=[
 [223,["23911","92227","422142341143390522727","358196490446033512504334464385831701822363"]],
 [-233,["1090444538327","12658592168987294185163470025107866794314618780363768275527"]],
 [-257,["2152497480642379681","2889501178388208392015933","37234314089627909441702841970138133"]],
 [-329,["8447","5666752129","22847141046236799901297912274357313331965624590013370984210142005215948385270700569823"]]
];
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a};
const lcm=(a,b)=>a/gcd(a,b)*b;
function pow(a,e,m){let r=1n;for(a%=m;e;e>>=1n,a=a*a%m)if(e&1n)r=r*a%m;return r}
const ok=(v,s)=>{if(!v)throw Error(s)};
const N=n=>n<0?24737n+(1n<<BigInt(-n)):24737n*(1n<<BigInt(n))+1n;
let E=rows.flatMap(([n,ds])=>ds.map(BigInt)).reduce(lcm,1n);
let R=[1n];
for(let [n,ds] of rows){let C=[];for(let v of [...new Set(R.flatMap(m=>ds.map(d=>lcm(m,BigInt(d)))))].sort((a,b)=>a<b?-1:a>b?1:0))if(!C.some(m=>v%m===0n))C.push(v);R=C}
ok(R.length===4104&&R[0]===70352720576197411067743054176660404733840n,"minimum");
function strip(x,base){let d=gcd(x,base);while(d>1n){x/=d;d=gcd(x,base)}return x}
const B=10000000,sieve=new Uint8Array(B+1),ps=[];
for(let i=2;i<=B;i++)if(!sieve[i]){ps.push(BigInt(i));for(let j=i*i;j<=B;j+=i)sieve[j]=1}
ok(ps.length===664579,"sieve");
let As=[],Ls=[],thresholds=[796n,10000000n,10000000n,102n];
for(let i=0;i<bank.length;i++){
 let [n,blocks]=bank[i],cs=blocks.map(BigInt),v=N(n);
 ok(cs.reduce((a,b)=>a*b,1n)===v,"product");
 ok(cs.every(c=>pow(2n,c-1n,c)===1n),"annihilator");
 let L=cs.reduce((a,b)=>lcm(a,b-1n),1n),A=strip(L,E),x=L/A;
 ok(As.every(a=>gcd(a,A)===1n),"disjoint");
 As.push(A);Ls.push(L);
 let a=A,small=[];
 for(let q of ps){if(q>thresholds[i])break;if(a%q)continue;let e=1n;while(a%q===0n){a/=q;e*=q}x*=e;small.push(q.toString())}
 ok(gcd(pow(2n,x,v)-1n,v)===1n,"weighted carrier");
 console.log(n,small.join(","),"PASS");
}
let T=Ls.reduce(lcm,E);
for(let n of [-353,-449]){
 let v=N(n),x=pow(2n,T**BigInt(v.toString(2).length),v);
 for(let q of ps){if(q>1000000n)break;let a=q;while(a*q<v)a*=q;x=pow(x,a,v)}
 ok(gcd(x-1n,v)===1n,"fifth large outsider");
}
let bound=R[0]*797n*103n*10000000n**2n*1000000n;
console.log("PASS",bound.toString());
```

## Cross-archive connections

- [Zsigmondy's invisible join at six](https://github.com/eliottcassidy2000/math/commit/fd0b7895e2fe18228e855db18a5771673929464d) distinguishes a new prime from a new order built from old primes. The saturated support test above excludes *all* joins of old primes, not merely primitive orders individually.
- [Saturated Hall components separated by denominator support](https://github.com/eliottcassidy2000/math/commit/c98d7735615e45fe0a73892a685995fd6124955e) gives a different exact coprime-component product principle. Here the constraints on M are multiplicative and the disjointness is checked by gcd.
- [Fixed progression Smith denominator closure](https://github.com/eliottcassidy2000/math/commit/69d99ee732abfcd02ddd06d98fd1441b471ceb33) explicitly separates prime support from valuation; the new tariff saturates valuations before charging an obligatory support escape.

Next: extend the carrier price using certified large prime factors of L or a deeper factor-free smoothness sieve; seek another independent carrier, or a positive prime witness. The unbounded-period and all-composite questions are still separate.
