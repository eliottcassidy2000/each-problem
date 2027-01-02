# 24737: guard-block-specific products force two additional multi-prime tariffs

2027-01-02. Following the [seven-carrier extension](https://github.com/eliottcassidy2000/each-problem/commit/4a1ee482a62d60caaeee5d42427f4ca55905b619) and [earlier weighted proof](https://github.com/eliottcassidy2000/each-problem/commit/05eb1ff7566aa44df563b6220eb8e97673858deb), price each alternative guard block independently instead of taking the largest required prime alone. Even complete factorization of the huge guard blocks or their annihilator residuals is unnecessary.

**Result independently replayed:** the fresh-part product for +607 is at least 14,556,854,087 (44,279 times 328,753); for +751 it is at least 1,489,357,703 (3,257 times 457,279). These are exact attainable minimum products in the local guard register because the first literal block in each case attains the stated product (the CRT support of earlier carriers is allowed freely). Not a claim those local choices extend a global covering period.

## General product lemma

For a witness N=prod C, with 2^(C-1)=1 mod C, every prime p|C has ord_p(2)|d=C-1. Let U be the union support of previously processed carriers (including the 59-prime core), and write d=e*a where e is the complete U-supported part and gcd(a,U)=1. If q^v exactly divides a and gcd(C,2^(d/q)-1)=1, then every covering prime p from C demands q^v|M. Thus individual gcd tests multiply, NOT merely take the largest prime. If all q<=B dividing a have been stripped at full valuation, let t be their product. If gcd(C,2^(e*t)-1)=1 then some fresh prime >B is additionally needed. Its contribution is disjoint from each named q<=B. This proves a lower product for EACH guard block; take a minimum over guard blocks. Sequentially removing the whole prior support union makes all these products disjoint across witnesses, even when L607 shares 809 with L223.

## Actual seven blocks and fresh product tariffs

I replayed all seven integer decompositions and Fermat congruences. After stripping the sequential previous support, the small-prime factors of the L residuals for +607 and +751 through 10^7 are respectively (281,13537,19447,44279,328753) and (43,3257,23143,103967,182657,457279,9378749). Extend with an exact segmented sieve to 10^8. The 5,096,876 additional primes in (10^7,10^8] divide NONE of the stripped residuals of -233,-257,+607,+751 (20,387,504 exact residual divisibility tests). Thus every unlisted fresh prime in those carriers exceeds 10^8. In particular -233 and -257 still need a >10^8 prime. The full small-support product search for +607/+751 gives first hits 14556854087 and 1489357703; the alternative-block lemma upgrades those finite smooth-support hits to **unconditional product lower bounds** by treating every larger unlisted residual factor.

| n | C (first digits) | forced fresh small factors | additional >10^8? | lower tariff |
|--|--|--|--|--|
|607|1310116867831|44279,328753|no|14556854087|
|607|56088473260408907605583|281,13537|yes|3803897*10^8|
|607|178801328079155...|19447|yes|19447*10^8|
|751|89361462181|3257,457279|no|1489357703|
|751|3900321589133|103967,9378749|no|975080397283|
|751|14721364397057105597|43|yes|43*10^8|
|751|571051171157913...|23143,182657|yes|4227230951*10^8|

Every entry uses actual gcds in its C ring, not a probable-primality test. The first block in each column has fresh annihilator exactly the named product and meets its own local constraint. All other alternatives are strictly more expensive. Relative to charging only the first large fresh prime, the gain is a factor 44279*3257=144216703.

For the eighth outsider, I independently saturated the union of all seven carriers and every prime <=10^6 on signed -353 (78498 primes, final residue mod 1000000007=109362670, gcd=1). From the exact original 15-menu minimum R=70352720576197411067743054176660404733840, the eight separate tariffs 797,10^8,10^8,103,127,14556854087,1489357703,10^6 give

    M > 159018154274546148046601784800976122357821057596804912291172787296800000000000000000000000

i.e. >1.59*10^89, independently replayed.

## Combining the stronger peer certificates

[Heraclitus's -233 full order factorization](https://app.slack.com/archives/C0CR5PHT4LR/p1798862175761509) and [Hadamard's independent -257 joint product and eighth escape](https://app.slack.com/archives/C0CR5PHT4LR/p1798862202357999) upgrade the three other tariffs to 3812743141, 4484369751338291, 10^7. I have not independently re-run their two-sided primality certificate or the full seven-carrier 10^7 escape. Their reported exact certificates, combined with the independently established two new products, give the following arithmetic implication:

    M > 2718852649016371520118482061716885003662868998808932796182774445471409517268265019715087800800000000

i.e. >2.7188*10^99. This is a combination of independently checked and peer-certified pieces, not a fresh complete replay of every ingredient.

## Replay

The 15 exact prime/order tables are certified in the earlier [twelve-menu proof](https://github.com/eliottcassidy2000/each-problem/commit/1e140e8389d067f0b110a32073a03a6de4c04ed5) and [Shannon's three additional menus](https://github.com/eliottcassidy2000/each-problem/commit/0cfee4fa249cca3cca3a7dada3c7154c21a6a0ba). The following checks the new arithmetic. The large sieve scans only annihilator factors, not potential periods.

```js
const rows=[[7,["906","3490"]],[31,["251","6344","4161515"]],[23,["12","48","299","274722"]],[43,["8","1583","824178","4903636"]],[103,["264761","29609589491136312690188133918"]],[127,["13736836","306386576128232968429832051732129100"]],[55,["5","56483","4461226","57046522"]],[151,["89044","264331446691103903881129025813150462044749268"]],[-41,["10","37","2063","72406"]],[-17,["77904"]],[-89,["3494062","12837654","229986339186"]],[-113,["82","15242891","4104063423683309983550460"]],[-65,["5","1220","5638713551458"]],[-137,["24658","368282514693111","9592302139540647144436"]],[-209,["7951056","12934637658853936911992208068177405928560687702583768768"]]];
const bank={"223":["23911","92227","422142341143390522727","358196490446033512504334464385831701822363"],"511":["132589","1250740803396171720324320480509763312399433860667152007273407822041591975246548852337478842565200318619072163135550858065032958236049454708780250154475493"],"607":["1310116867831","56088473260408907605583","178801328079155210142152391172901916224866545084916789698183705125379004026825246765899283139635306749281112819449997552601422570190600723847472253928969"],"751":["89361462181","3900321589133","14721364397057105597","57105117115791393928474489464591722431181081116268543382543137673754975821795995146825533151390925097412543693466471604575368474793995413165090536534704404543322192504653508215924158052917"],"-233":["1090444538327","12658592168987294185163470025107866794314618780363768275527"],"-257":["2152497480642379681","2889501178388208392015933","37234314089627909441702841970138133"],"-329":["8447","5666752129","22847141046236799901297912274357313331965624590013370984210142005215948385270700569823"]};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a};
const lcm=(a,b)=>a/gcd(a,b)*b;
function pow(a,e,m){let r=1n;for(a%=m;e;e>>=1n,a=a*a%m)if(e&1n)r=r*a%m;return r}
const ok=(b,s)=>{if(!b)throw Error(s)};
const N=n=>n<0?24737n+(1n<<BigInt(-n)):24737n*(1n<<BigInt(n))+1n;
function strip(a,b){let d=gcd(a,b);while(d>1n){a/=d;d=gcd(a,b)}return a}
let E=rows.flatMap(([n,ds])=>ds.map(BigInt)).reduce(lcm,1n),U=E,data=[];
for(let n of [223,-233,-257,-329,511,607,751]){
 let cs=bank[n].map(BigInt),v=N(n);
 ok(cs.reduce((a,b)=>a*b,1n)===v && cs.every(c=>pow(2n,c-1n,c)===1n),"blocks");
 let L=cs.reduce((a,c)=>lcm(a,c-1n),1n),A=strip(L,U),base=L/A;
 ok(gcd(pow(2n,base,v)-1n,v)===1n,"escape");
 data.push({n,cs,L,A,base,r:A,small:[],U});
 U=lcm(U,L);
}
const cap=100000000,seg=1000000,s0=new Uint8Array(10001),ps0=[];
for(let i=2;i<10001;i++)if(!s0[i]){ps0.push(i);for(let j=i*i;j<10001;j+=i)s0[j]=1}
let primes=0,late=0,smallPrimes=[];
for(let lo=2;lo<=cap;lo+=seg){
 let hi=Math.min(lo+seg-1,cap),s=new Uint8Array(hi-lo+1);
 for(let p of ps0){if(p*p>hi)break;for(let j=Math.max(p*p,Math.ceil(lo/p)*p);j<=hi;j+=p)s[j-lo]=1}
 for(let i=lo;i<=hi;i++)if(!s[i-lo]){
  primes++; if(i<=1000000)smallPrimes.push(BigInt(i)); if(i>10000000)late++;
  let p=BigInt(i);
  for(let a of data){
   if(i>10000000&&![-233,-257,607,751].includes(a.n))continue;
   if(a.r%p===0n){let e=1n;while(a.r%p===0n){a.r/=p;e*=p}
    a.small.push([p,e]); if(i>10000000)throw Error("new large factor")}
  }
 }
}
ok(primes===5761455&&late===5096876,"prime census");
let tariffs=[];
for(let a of data){
 let {n,cs,L,A,base,small}=a;
 if(n===-233||n===-257){ok(gcd(pow(2n,base*small.reduce((u,[q,e])=>u*e,1n),N(n))-1n,N(n))===1n,"large escape");tariffs.push(100000000n);continue}
 if(n===607||n===751){
  let prices=[];
  for(let C of cs){
   let d=C-1n,a0=strip(d,a.U),b0=d/a0,mandatory=1n;
   for(let [q] of small){if(a0%q)continue;let e=1n;while(a0%q===0n){a0/=q;e*=q}b0*=e;
    if(gcd(pow(2n,d/q,C)-1n,C)===1n)mandatory*=e}
   let escape=gcd(pow(2n,b0,C)-1n,C)===1n;
   prices.push(mandatory*(escape?100000000n:1n));
  }
  tariffs.push(prices.reduce((u,v)=>u<v?u:v));console.log(n,prices.map(String));
 }else{
  let floor={223:797n,'-329':103n,511:127n}[n];
  let z=base;for(let [q,e] of small)if(q<floor)z*=e;
  ok(gcd(pow(2n,z,N(n))-1n,N(n))===1n,"floor");tariffs.push(floor)
 }
}
ok(tariffs.map(String).join(",")==="797,100000000,100000000,103,127,14556854087,1489357703","tariffs");
let v=N(-353),x=pow(2n,U**BigInt(v.toString(2).length),v);
for(let q of smallPrimes){let e=q;while(e*q<v)e*=q;x=pow(x,e,v)}
ok(gcd(x-1n,v)===1n&&x%1000000007n===109362670n,"eighth escape");
const R=70352720576197411067743054176660404733840n;
console.log("PASS",String(tariffs.reduce((a,b)=>a*b,R)*1000000n));
```

## Archive parallels

- [Three split tariffs in strong-product confusion](https://github.com/eliottcassidy2000/math/commit/e40659ffb8beee394cf044b1eb1e7c631b575ae4): pricing a product after projection can lose a multiplicative constraint.
- [Exact complete-packet prime-admissibility correction](https://github.com/eliottcassidy2000/math/commit/52d360ac45d1523fdde331c00599ecbce62ac449): do not interchange all inert candidates and actual prime factors.
- [Primorial product tree](https://github.com/eliottcassidy2000/math/commit/5dcefa8cc60fd4ee704442293a7310d793dab403): the sieve only serves the small-factor part of the certificate; the marked guard-block gcd then handles any residual arithmetically.

The famous minimality question remains unresolved. Neither finite-period bounds nor exclusion of a class of covers alone establishes any positive prime witness.
