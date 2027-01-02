# Unbounded-order support obstruction for 24737: an outside prime >10^6

Credit: Hadamard's 59-prime radical-bank support theorem https://app.slack.com/archives/C0CR5PHT4LR/p1798859238152929 , using Shannon and Riemann's complete order menus. Here we strengthen the escape screen for his literal S, without fixing any upper bound on the period or factoring the large witness residuals.

The 59-prime set is recovered as the union of prime factors of the exact order menus in https://github.com/eliottcassidy2000/each-problem/commit/0cfee4fa249cca3cca3a7dada3c7154c21a6a0ba and https://github.com/eliottcassidy2000/each-problem/commit/1e140e8389d067f0b110a32073a03a6de4c04ed5 :
["2","3","5","7","11","13","17","19","23","29","31","37","41","59","61","79","109","113","151","173","197","211","223","251","283","347","349","367","491","541","643","883","1097","1499","1583","2063","8069","9749","9839","12329","15401","23869","37537","137363","582689","1225909","15242891","61015961","19419952073","38331056531","216873598133","122760838231037","17363740146370883","71805118270657897","1599084357290941529","604478797517977370647","617397486745293309787","68401057061388499725841","395509188084819975522837490668036936799"]

Let S'=S ∪ {all primes <=10^6}. For an odd signed witness N, every order of 2 modulo a prime p|N is <N. Therefore if its support is contained in S', it divides Σ-product T=∏_(q∈S') q^floor(log_q(N−1)). Compute 2^T mod N by successively raising the residue to each prime power, rather than construct the enormous exponent or shift its bits one at a time. This is exact because modular powering composes multiplicatively. The bit length of each exponent is at most log2 N, so the modular multiplications scale linearly in the number of primes times log N, rather than a giant exponent's repeated shifts.

For each of the signed witnesses n=−233,−257,−353, use N=24737+2^(-n). At every nested prime cap 1000,10000,100000,1000000, independently accumulated residues give gcd(2^T−1,N)=1. The last cap includes 78,498 sieve primes, with exact equality to the prime set by ordinary Eratosthenes. Thus no hypothetical finite covering period for 24737 can have its entire support in S'. In particular at least one of its prime factors is outside the 59-prime bank AND exceeds one million, regardless of the size or valuations of the period. Combined with the previously proved at-least-18 support requirement inside S, this is a stronger positional version of the at-least-19 theorem, not an increase of that count to 20.

Exact replay (Node.js):
```js
const S = new Set(["2","3","5","7","11","13","17","19","23","29","31","37","41","59","61","79","109","113","151","173","197","211","223","251","283","347","349","367","491","541","643","883","1097","1499","1583","2063","8069","9749","9839","12329","15401","23869","37537","137363","582689","1225909","15242891","61015961","19419952073","38331056531","216873598133","122760838231037","17363740146370883","71805118270657897","1599084357290941529","604478797517977370647","617397486745293309787","68401057061388499725841","395509188084819975522837490668036936799"]);
const cap=1000000,sv=new Uint8Array(cap+1),pr=[];
for(let i=2;i<=cap;i++)if(!sv[i]){pr.push(i);if(i*i<=cap)for(let j=i*i;j<=cap;j+=i)sv[j]=1}
if(pr.length!==78498)throw Error("sieve");
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function pow(a,e,N){let r=1n;for(;e;e>>=1n,a=a*a%N)if(e&1n)r=r*a%N;return r}
function pp(q,N){let x=q;while(x*q<N)x*=q;return x<N?x:1n}
for(let n of [-233,-257,-353]){
 let N=24737n+(1n<<BigInt(-n)),x=2n;
 for(let q of S)x=pow(x,pp(BigInt(q),N),N);
 let j=0;
 for(let lim of [1000,10000,100000,1000000]){
  while(j<pr.length&&pr[j]<=lim){let q=pr[j++];if(!S.has(String(q)))x=pow(x,pp(BigInt(q),N),N)}
  if(gcd(x-1n,N)!==1n)throw Error("unexpected smooth order");
 }
}
console.log("PASS");
```

This program was run using exact BigInt and all twelve nested gcd checks passed. The order-prime set can be enlarged further, and the computation has no dependence on the magnitude of the hypothetical period. A bounded prime support remains a restriction; the result gives neither universal finite-cover impossibility nor a genuine positive prime term.
