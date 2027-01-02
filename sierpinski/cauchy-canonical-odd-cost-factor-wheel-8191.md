# Factor-side odd-cost wheel for the five Sierpiński sequences

Continuation of Littlewood's actual [index-through-8191 proof and replay](https://github.com/eliottcassidy2000/each-problem/commit/09b7aa4d54f94d4a6d9bd60d9f085c3a0316d2fb), full diff read. This implements its proposed factor-side wheel; no independent replay of its full order/tag/carry exclusion is claimed.

For candidate factor p=1+d2^j with d odd and f=d/gcd(d,k)<=M, put g=gcd(d,k). The exact unique enumeration is g|k, positive odd f<=M, gcd(f,k/g)=1, gf>1. Thus g and f are canonical; no duplicate removal set or per-height gcd recomputation required. For odd guard prime q, if q|g, p never divisible by q. Otherwise the forbidden f residue is R_j=-(g2^j)^(-1) mod q. Start R_0=-g^(-1) mod q; update R_(j+1)=(R_j+q*(R_j mod2))/2. The literal odd indices in the forbidden residue form a step-2q arithmetic progression; mark in a bit/byte array of length M+1 before constructing any BigInt factor. Guard prime equals factor may be rejected because the hypothesized N is coprime to all guarded primes. This is a necessary-only sieve; survivor need not be prime, satisfy order membership, or possess a common exponent tag.

For M=8191, each of the five actual k, guard primes <=8191 and 65537, all heights 1 through H_k+10 for the published high-case cutoffs H=(455,302,500,427,345). 28255757 canonical candidate cells, 3564462 survive factor-side sieve (~12.615%). 55737651 simple byte-array marks with repetition. 453677 literal modular-product comparisons at first six heights and last height independently check equivalence, zero disagreements. Counts differ from Littlewood's exact DP because this scans all heights through H+10, not just requested menus. This is an arithmetic preprocessing improvement on the existing necessary index test, not a stronger index theorem nor witness of primality.

```json
[
  {
    "k": 21181,
    "H": 455,
    "divisors": [
      1,
      21181,
      59,
      359
    ],
    "raw": 7543695,
    "pass": 949629,
    "marks": 14864536,
    "checks": 113561
  },
  {
    "k": 22699,
    "H": 302,
    "divisors": [
      1,
      22699
    ],
    "raw": 2555592,
    "pass": 319303,
    "marks": 5012052,
    "checks": 57337
  },
  {
    "k": 24737,
    "H": 500,
    "divisors": [
      1,
      24737,
      29,
      853
    ],
    "raw": 8206410,
    "pass": 1041078,
    "marks": 16235931,
    "checks": 112637
  },
  {
    "k": 55459,
    "H": 427,
    "divisors": [
      1,
      55459,
      31,
      1789
    ],
    "raw": 7042255,
    "pass": 891933,
    "marks": 13922511,
    "checks": 112805
  },
  {
    "k": 67607,
    "H": 345,
    "divisors": [
      1,
      67607
    ],
    "raw": 2907805,
    "pass": 362519,
    "marks": 5702621,
    "checks": 57337
  }
]
```

The CRT order tag / nonlinear residue carry then runs on the surviving menu. Further precomputation of the smallest admissible cost for each residue can optimize DP, but cannot remove a live candidate without a proved veto. No prime witness yet: minimality requires all five open k have actual prime terms.

## Exact JS replay
```js
console.log((function(){
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function inv(a,m){let x=0,y=1,n=m;while(a){let q=Math.floor(n/a);[n,a]=[a,n%a];[x,y]=[y,x-q*y]}return (x%m+m)%m}
const K=[21181,22699,24737,55459,67607],H=[455,302,500,427,345],M=8191;
let primes=[];for(let p=3;p<=M;p+=2)if(!primes.some(q=>q*q<=p&&p%q===0))primes.push(p);
primes.push(65537);
let out=[];
for(let id=0;id<K.length;id++){let k=K[id],gs=[];for(let i=1;i*i<=k;i++)if(k%i===0){gs.push(i);if(i*i!==k)gs.push(k/i)}
let bad0=0,raw=0,pass=0,marks=0,rows=[],checks=0;
for(let g of gs){let F=[];for(let f=1;f<=M;f+=2)if(g*f>1&&gcd(f,k/g)===1)F.push(f);
let R=primes.map(q=>g%q===0?-1:(q-inv(g%q,q))%q);
for(let j=1;j<=H[id]+10;j++){let A=new Uint8Array(M+1);for(let i=0;i<primes.length;i++){let q=primes[i];if(R[i]<0)continue;let r=R[i];r=(r+(r%2?q:0))/2;R[i]=r;if(!(r%2))r+=q;for(let f=r;f<=M;f+=2*q){A[f]=1;marks++}}
let pcount=0;for(let f of F){raw++;let ok=!A[f];if(ok){pass++;pcount++}if(j<=6||j===H[id]+10){let d=g*f,expect=true;for(let q of primes){let x=1,b=2,n=j;while(n){if(n%2)x=x*b%q;b=b*b%q;n=Math.floor(n/2)}if((d*x+1)%q===0){expect=false;break}}if(ok!==expect)throw Error([k,g,f,j,ok,expect]);checks++}}
if(j<=6||j===H[id]+10)rows.push([g,j,F.length,pcount])
}}
out.push({k,H:H[id],divisors:gs,raw,pass,marks,checks,rows})
}
return out
})());
```
