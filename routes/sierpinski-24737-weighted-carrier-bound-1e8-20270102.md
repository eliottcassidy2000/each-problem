# 24737: at least 28 period primes, with a 29-prime tariff beyond 4.3797 × 10^107

AI-assisted exact proof refining the [seven independent Fermat-carrier decompositions](https://github.com/eliottcassidy2000/each-problem/commit/4a1ee482a62d60caaeee5d42427f4ca55905b619), [weighted block tariffs](https://github.com/eliottcassidy2000/each-problem/commit/7226a91e211aeb794891fa52697f86b27be0df8b), [59-prime support screen](https://github.com/eliottcassidy2000/each-problem/commit/ef4b7e86ead0019645cbfe3432d3c7e32ff80153), and [minimum core ray verification](https://github.com/eliottcassidy2000/each-problem/blob/05eb1ff7566aa44df563b6220e8e97673858deb/research-index/riemann-sierpinski-24737-weighted-outsider-carriers-20270102.md). The exact prior core minimum used here is 70352720576197411067743054176660404733840, its order-prime support S has 59 elements, and every core ray has at least 18 distinct prime factors. No period cutoff, no assumption of primality of the huge guard blocks; this is NOT the positive prime-existence result.

**The new cardinality/size tradeoff.** Every hypothetical finite cover period M for 24737 has at least 28 distinct prime factors and M≥2718852920901636421755634073565091175351369365095832677076054063748854064409216746541589772308780080. If M has at most 29 distinct prime factors, it satisfies the much stronger bound M≥437972845373921291532015826596076908722867322098471331824044101762289489582035403721500513492454486716397040. Thus a cover below 4.3797·10^107 would need at least **30** distinct primes, not 26. This is an alternative-branch budget, not merely a weighted radical lower bound.

## Literal sequential carrier theorem
For signed witness N(n)=24737·2^n+1 for n≥0, or 24737+2^(−n) otherwise, let N=prod C_j where each C_j passes 2^(C_j−1)=1 mod C_j. Then every prime guard dividing C_j has order dividing C_j−1. Define L_n=lcm_j(C_j−1). Begin with the 59 order primes S. For each succeeding witness, a *fresh* prime means a prime not in S or any previous full L. All candidate cover periods must have one or more new order primes whenever a witness has no guard with order entirely supported on the previous union. The fresh sets for successive witnesses are disjoint, even if the complete L's need not be coprime outside S.

Refine the count at the block level: if a (certified) fresh prime q divides C−1, and gcd(C,2^((C−1)/q^v)−1)=1 with v=v_q(C−1), then every prime divisor of C has q in its order. A cover must meet at least one of the blocks, and pay all individually forced fresh primes for that chosen block. Also remove the fresh part of C−1 entirely, then adjoin the full powers of every fresh divisor ≤B; if the resulting gcd is 1, an additional distinct fresh prime >B is necessary. These tests use Fermat annihilators only; there is no need to assume the actual guard blocks prime.

I independently replayed the seven exact integer products, every base-2 Fermat congruence, and every sequential support escape. I verified 53 recursive full Lucas certificate primes for the two large order-factor banks, plus the 54-digit −233 order factor using the two-sided primality certificate given below. All other forced prime factors are individually trial-certified. For alternative blocks the exact verified **lower weights and minimum number of fresh primes** are:

| witness | alternative block products (lower bounds) | minimum fresh axes |
|---|---|---|
| 223 | 797 or 809 or 1303 or 12251 | 1 (alternatives 1,1,1,1) |
| -233 | 3812743141 or 6329296084493647092581735012553933397157309390181884137763 | 1 (alternatives 1,2) |
| -257 | 4484369751338291 or 722375294597052098003983 or 846234411127907032765973681139503 | 1 (alternatives 3,1,2) |
| -329 | 103 or 776693 or 17290919 | 1 (alternatives 1,1,2) |
| 511 | 127 or 127 | 1 (alternatives 1,1) |
| 607 | 14556854087 or 3803900803897 or 19447019447 | 2 (alternatives 2,3,2) |
| 751 | 1489357703 or 103967103967 or 3680341099264276399 or 4227230951 | 2 (alternatives 2,2,2,2) |
The weighted minima are respectively 797,3812743141,4484369751338291,103,127,14556854087,1489357703. In particular +607 and +751 need at least **two** fresh primes in *every* alternative block, even when not taking the minimum-weight branch. At −257 the first block needs three distinct fresh primes (199,18749,1201905241); the second needs one but of size 722375294597052098003983; the third needs two with product 846234411127907032765973681139503. This is what yields the stronger sparse-period bound.

For the eighth carrier I independently replayed the entire saturation of S, all SEVEN L's, and all 664,579 primes ≤10^7 on signed −353. GMP output gcd1, exact residue mod1000000007 = 962753747. Thus another prime >10^7 outside the entire prior union is necessary, irrespective of how large other factors are.

Count the mandatory distinct axes: 18 old + 1+1+1+1+1+2+2+1 = **28**. Multiplying the minimum weights by the full S-primary ray gives the first displayed integer. If there are at most 29 distinct primes, the −257 three-fresh-prime alternative cannot occur (it alone would raise the minimum total to 30). The minimum of the remaining two block weights is 722375294597052098003983, so replace the −257 minimum by this value, giving the second displayed integer. These are unconditional implications of the prior complete verified menu bank. The leading decimal 2.71885 of the first bound happens to be close to e, but that is a numerical coincidence and gives no identity involving e or the Cassidy constant.

## Two-sided certificate for the −233 order prime
p=14685141727363450330816090516366434796188652877452167373. The factors A=14062812 and B=3082366295348122 of p−1 and p+1 respectively are trial-prime products. The exact ordinary Fermat/gcd checks imply every prime divisor of p is 1 mod A. In the quadratic algebra sqrt(−2), let gamma=(a+sqrt(−2))/(a−sqrt(−2)), with a=2 at q=2 and a=1 otherwise, where q runs through prime divisors of B. The full p+1 powers equal 1; the divided powers have no pair of coordinates simultaneously equal to 1,0 modulo any prime divisor, by the two-coordinate gcd test. Since the norm-one group over a prime residue field has order that divides ell±1 according to the split/nonsplit case, these tests force every prime divisor ell≡±1 mod B. Together there are just two CRT classes mod lcm(A,B)=21673368863308557119532. Literal trial division of 176812 and 176813 candidates up to sqrt(p) yields none. Thus p is prime. This independently reproduces the team’s two-sided certification. No factoring of the huge remaining p−1 and p+1 cofactors is used.

## Standalone proof replay
The preceding certified menu bank and exact minimum core ray are linked above. Everything from the seven Fermat decompositions through the branchwise minima and the 54-digit prime certificate is independently reproducible below. GMP saturation code follows separately.

```js
const S=["2","3","5","7","11","13","17","19","23","29","31","37","41","59","61","79","109","113","151","173","197","211","223","251","283","347","349","367","491","541","643","883","1097","1499","1583","2063","8069","9749","9839","12329","15401","23869","37537","137363","582689","1225909","15242891","61015961","19419952073","38331056531","216873598133","122760838231037","17363740146370883","71805118270657897","1599084357290941529","604478797517977370647","617397486745293309787","68401057061388499725841","395509188084819975522837490668036936799"].map(BigInt);
const data=[[223,["23911","92227","422142341143390522727","358196490446033512504334464385831701822363"]],[-233,["1090444538327","12658592168987294185163470025107866794314618780363768275527"]],[-257,["2152497480642379681","2889501178388208392015933","37234314089627909441702841970138133"]],[-329,["8447","5666752129","22847141046236799901297912274357313331965624590013370984210142005215948385270700569823"]],[511,["132589","1250740803396171720324320480509763312399433860667152007273407822041591975246548852337478842565200318619072163135550858065032958236049454708780250154475493"]],[607,["1310116867831","56088473260408907605583","178801328079155210142152391172901916224866545084916789698183705125379004026825246765899283139635306749281112819449997552601422570190600723847472253928969"]],[751,["89361462181","3900321589133","14721364397057105597","57105117115791393928474489464591722431181081116268543382543137673754975821795995146825533151390925097412543693466471604575368474793995413165090536534704404543322192504653508215924158052917"]]];
const spec=[[[[797],0],[[809],0],[[1303],0],[[12251],0]],[[["3812743141"],0],[["431","14685141727363450330816090516366434796188652877452167373"],0]],[[["199","18749","1201905241"],0],[["722375294597052098003983"],0],[["529629939131","1597784318077602646813"],0]],[[[103],0],[[776693],0],[[103,167873],0]],[[[127],0],[[],126]],[[[44279,328753],0],[[281,13537],1000000],[[19447],1000000]],[[[3257,457279],0],[[103967],1000000],[["43","85589327889866893"],0],[[23143,182657],0]]];
const cert=[["2",[],"1"],["3",["2"],"2"],["5",["2","2"],"2"],["13",["2","2","3"],"2"],["7",["2","3"],"3"],["19",["2","3","3"],"2"],["191",["2","5","19"],"19"],["2293",["2","2","3","191"],"2"],["192613",["2","2","3","7","2293"],"2"],["10015877",["2","2","13","192613"],"2"],["1201905241",["2","2","2","3","5","10015877"],"14"],["547",["2","3","7","13"],"2"],["29",["2","2","7"],"2"],["59",["2","29"],"2"],["709",["2","2","3","59"],"2"],["12763",["2","3","3","709"],"2"],["17",["2","2","2","2"],"3"],["31",["2","3","5"],"3"],["53",["2","2","13"],"2"],["11",["2","5"],"2"],["23",["2","11"],"5"],["599",["2","13","23"],"7"],["1074607",["2","3","13","23","599"],"6"],["816701321",["2","2","2","5","19","1074607"],"12"],["1633402643",["2","816701321"],"2"],["5748443721925759",["2","3","3","7","17","31","53","1633402643"],"7"],["722375294597052098003983",["2","3","3","547","12763","5748443721925759"],"3"],["443",["2","13","17"],"2"],["43",["2","3","7"],"3"],["1033",["2","2","2","3","43"],"5"],["4133",["2","2","1033"],"2"],["73",["2","2","2","3","3"],"5"],["1607",["2","11","73"],"5"],["28927",["2","3","3","1607"],"3"],["529629939131",["2","5","443","4133","28927"],"10"],["2081",["2","2","2","2","2","5","13"],"3"],["66593",["2","2","2","2","2","2081"],"3"],["2930093",["2","2","11","66593"],"2"],["109",["2","2","3","3","3"],"6"],["1091",["2","5","109"],"2"],["6547",["2","3","1091"],"2"],["911",["2","5","7","13"],"17"],["19841",["2","2","2","2","2","2","2","5","31"],"3"],["108450907",["2","3","911","19841"],"3"],["45441797640257",["2","2","2","2","2","2","6547","108450907"],"3"],["1597784318077602646813",["2","2","3","2930093","45441797640257"],"2"],["47",["2","23"],"5"],["199",["2","3","3","11"],"3"],["1289",["2","2","2","7","23"],"6"],["673",["2","2","2","2","2","3","7"],"5"],["464371",["2","3","5","23","673"],"3"],["8380039067",["2","7","1289","464371"],"2"],["85589327889866893",["2","2","3","7","13","47","199","8380039067"],"5"]];
const k=24737n,V=n=>n>=0?k*(1n<<BigInt(n))+1n:k+(1n<<BigInt(-n));
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a},lcm=(a,b)=>a/gcd(a,b)*b;
function pow(a,e,N){let z=1n;for(a%=N;e;e>>=1n,a=a*a%N)if(e&1n)z=z*a%N;return z}
function prime(p){if(p<2n)return false;for(let q=2n;q*q<=p;q++)if(p%q===0n)return false;return true}
// Two-sided certificate from the actual Lucas/norm-one tests:
const p0=14685141727363450330816090516366434796188652877452167373n,A=14062812n,B=3082366295348122n;
let fa=[2n,3n,19n,37n,1667n],fb=[2n,191n,20443n,394708297n];
if(A!==2n*fa.reduce((a,b)=>a*b,1n)||B!==fb.reduce((a,b)=>a*b,1n)||!fa.concat(fb).every(prime)||(p0-1n)%A||(p0+1n)%B)throw Error("small cert");
for(let q of fa){let a=q===3n?7n:2n;if(pow(a,p0-1n,p0)!==1n||gcd(pow(a,(p0-1n)/q,p0)-1n,p0)!==1n)throw Error("minus")}
function inv(a,N){let u=1n,v=0n,r=a,s=N;while(s){let t=r/s;[r,s]=[s,r-t*s];[u,v]=[v,u-t*v]}if(r!==1n)throw Error("inverse");return (u%N+N)%N}
const mod=x=>(x%p0+p0)%p0,mul=([a,b],[c,d])=>[mod(a*c-2n*b*d),mod(a*d+b*c)];
function power2(x,e){let r=[1n,0n];while(e){if(e&1n)r=mul(r,x);x=mul(x,x);e>>=1n}return r}
for(let q of fb){let a=q===2n?2n:1n,i=inv(a*a+2n,p0),gamma=[mod((a*a-2n)*i),mod(2n*a*i)],z=power2(gamma,p0+1n),w=power2(gamma,(p0+1n)/q);
 if(z[0]!==1n||z[1]!==0n||gcd(gcd(w[0]-1n,w[1]),p0)!==1n)throw Error("plus");
}
let L0=lcm(A,B),t1=7620679063205043382333n;
if(t1%A!==1n||(t1+1n)%B||t1>=L0)throw Error("CRT");
let counts=[];for(let t of [1n,t1]){let c=0;for(let d=t;d*d<=p0;d+=L0){if(d===1n)continue;if(p0%d===0n)throw Error("divisor");c++}counts.push(c)}
if(counts.join()!=="176812,176813")throw Error("CRT count");
const certified=new Set([String(p0)]);
for(let [pp,ff,aa]of cert){let p=BigInt(pp),f=ff.map(BigInt),a=BigInt(aa);
 if(p!==2n&&(f.some(q=>!certified.has(String(q)))||f.reduce((x,y)=>x*y,1n)!==p-1n||pow(a,p-1n,p)!==1n||f.some(q=>gcd(pow(a,(p-1n)/q,p)-1n,p)!==1n)))throw Error("Lucas");
 certified.add(pp)
}
function verifyPrime(p){if(!certified.has(String(p))){if(!prime(p))throw Error("not prime");certified.add(String(p))}}
let U=S.reduce((a,b)=>a*b,1n),mins=[],ls=[],minCounts=[];
for(let j=0;j<data.length;j++){
 let [n,ff]=data[j],f=ff.map(BigInt),N=V(n);
 if(f.reduce((a,b)=>a*b,1n)!==N||f.some(x=>pow(2n,x-1n,x)!==1n))throw Error("factor");
 let L=f.reduce((a,b)=>lcm(a,b-1n),1n),o=L;for(let d=gcd(o,U);d>1n;d=gcd(o,U))o/=d;
 if(gcd(pow(2n,L/o,N)-1n,N)!==1n)throw Error("escape");
 let costs=[],cnts=[];
 for(let i=0;i<f.length;i++){
  let p=f[i],l=p-1n,r=l;for(let d=gcd(r,U);d>1n;d=gcd(r,U))r/=d;
  let [list,cap]=spec[j][i],F=list.map(BigInt),cost=1n;
  for(let q of F){verifyPrime(q);if(r%q===0n){let e=l;while(e%q===0n)e/=q;if(gcd(pow(2n,e,p)-1n,p)!==1n)throw Error("not forced")}else throw Error("not fresh");cost*=q}
  if(cap){let e=l/r;for(let q=2n;q<=BigInt(cap);q++)while(r%q===0n){r/=q;e*=q}
   if(gcd(pow(2n,e,p)-1n,p)!==1n)throw Error("extra");
   // All forced primes in such a capped row are <=cap, so the additional prime is distinct.
   if(F.some(q=>q>BigInt(cap)))throw Error("bad tariff");
   cost*=BigInt(cap+1);
  }
  costs.push(cost);cnts.push(F.length+(cap?1:0));
 }
 mins.push(costs.reduce((a,b)=>a<b?a:b));minCounts.push(Math.min(...cnts));ls.push(L);U*=L;
 console.log(n,costs.map(String),cnts);
}
if(mins.map(String).join()!=="797,3812743141,4484369751338291,103,127,14556854087,1489357703")throw Error("minima");
console.log("cardinality before eighth",18+minCounts.reduce((a,b)=>a+b,0));
console.log("M lower bound",70352720576197411067743054176660404733840n*mins.reduce((a,b)=>a*b,1n)*10000001n);
console.log("M29 lower bound",70352720576197411067743054176660404733840n*mins.reduce((a,b)=>a*b,1n)/4484369751338291n*722375294597052098003983n*10000001n);
```

```cpp
#include <gmpxx.h>
#include <vector>
#include <iostream>
int main(){
 mpz_class N=(mpz_class(1)<<353)+24737,x=2,q,t,z,g;
 auto apply=[&](mpz_class q){if(q>=N)return;mpz_class t=q;while(t*q<N)t*=q;mpz_powm(x.get_mpz_t(),x.get_mpz_t(),t.get_mpz_t(),N.get_mpz_t());};
 const int B=10000000;std::vector<bool> c(B+1);int count=0;
 for(int q=2;q<=B;q++)if(!c[q]){if((long long)q*q<=B)for(int j=q*q;j<=B;j+=q)c[j]=1;apply(mpz_class(q));count++;}
 for(auto s:{"2","3","5","7","11","13","17","19","23","29","31","37","41","59","61","79","109","113","151","173","197","211","223","251","283","347","349","367","491","541","643","883","1097","1499","1583","2063","8069","9749","9839","12329","15401","23869","37537","137363","582689","1225909","15242891","61015961","19419952073","38331056531","216873598133","122760838231037","17363740146370883","71805118270657897","1599084357290941529","604478797517977370647","617397486745293309787","68401057061388499725841","395509188084819975522837490668036936799"}){q=mpz_class(s);if(q>B)apply(q);}
 for(auto s:{"4631063045665389041664317765258743664377893312478845234748167395459610","6901746346784234491350262215184443717438555038773229245771797117404738","14474011154664524421222080964509501437608228035093508049756226202768220439520","2654116245420809910768097754024768315703718958150301650251138670448413083541303579356837437164928","1429596738281824276330698309222659466072552902742554744313505140593539627706805338221738317052023964181599482463934630768332671263804526732135825926565487356","1094896710691528252231267993121843485352091839598141425026467679751792536696219128393086092203959628041061401329669686551958168582508175581018337911145345471692183658975886207339788622840","4578189855671289328390516433197134005341903017587985866752884739558149158287615996151648698200668992035113442176353258162026500023122265803592386512242853765862190613412076726404308548102351918816580851216004073681298912499404740"}){q=mpz_class(s);for(unsigned i=0;i<mpz_sizeinbase(N.get_mpz_t(),2);i++)mpz_powm(x.get_mpz_t(),x.get_mpz_t(),q.get_mpz_t(),N.get_mpz_t());}
 z=x-1;mpz_gcd(g.get_mpz_t(),z.get_mpz_t(),N.get_mpz_t());
 std::cout<<count<<" gcd "<<g<<" residue "<<x%1000000007<<std::endl;
}

```
GMP output: 664579 gcd 1 residue 962753747.

Three archive lenses: [coprime Hall components](https://github.com/eliottcassidy2000/math/commit/c98d7735615e45fe0a73892a685995fd6124955e), [prime-support Smith closure](https://github.com/eliottcassidy2000/math/commit/69d99ee732abfcd02ddd06d98fd1441b471ceb33), [named boundary tariffs](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). The previous 26-prime count treats all seven first obligations as single-axis; preserving the actual block choices gives the stricter count and the 29-prime tradeoff. This work does not prove that any positive term 24737·2^n+1 is prime or that 78557 is minimal.
