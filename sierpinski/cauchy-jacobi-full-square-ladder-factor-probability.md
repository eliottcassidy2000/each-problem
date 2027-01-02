# Exact factor-extraction probability of the entire Jacobi-conditioned square ladder

Continuation of [the local prime-power gcd law](https://github.com/eliottcassidy2000/each-problem/commit/33c870c45e075a03f9378fe7401f89aaafbf6938) and [Littlewood's index-through-2047 certificate](https://github.com/eliottcassidy2000/each-problem/commit/682ea510e82efa07d423c290acb5de620e590522), actual latter source read. The latter controls complete Fermat-liar subgroup index. The result below instead computes the chance that a chain exposes an actual nontrivial divisor.

**Theorem.** Let N=k2^n+1 be odd, nonsquare and composite, k odd and n>=1. Write N=prod p_i^e_i, p_i-1=2^h_i d_i, d_i odd. Assume h_min<n. Fix positive odd L, and choose uniformly from units a mod N of Jacobi symbol -1. Define G_t=gcd(a^(kL 2^t)-1,N), t=0..n. The chance of discovering a proper nontrivial divisor at some t is exactly the chance that G_n>1.

Proof: if no intermediate G_t is proper, then this monotone divisibility chain either stays 1 or jumps simultaneously to N. In the second case the 2-primary orders of a modulo ALL p_i coincide at a single exact exponent t (zero allowed); the odd component is annihilated by kL. If t<h_min, all local Legendre symbols are +1. If t=h_min, their product weighted by e_i is (-1)^(sum_{h_i=h_min} e_i). But since N=1 mod 2^n and h_min<n, multiplication of the factors mod 2^(h_min+1) shows this sum is even. Thus the symbol would be +1 in both cases, impossible. This argument also covers full prime-power jump; a partial prime-power gcd is already a useful factor. The condition h_min<n holds for every composite Proth N with k<2^n, because otherwise each prime factor is >=2^n+1 and a composite product exceeds N.

## Exact count, including high clocks and repeated primes

Let w_i=p_i^(e_i-1), Phi_i=w_i(p_i-1), r_i=gcd(kL,d_i). Define C_i^+ and C_i^- as counts of local units of Legendre sign +/- whose reduction modulo p_i is annihilated by exponent kL2^n. Cyclicity mod p gives
C_i^+ = w_i r_i 2^min(h_i-1,n),
C_i^- = C_i^+ if h_i<=n, else 0.
Put M_i=Phi_i-C_i^+-C_i^-, S_i=M_i if e_i is even and S_i=C_i^--C_i^+ otherwise. The total number of Jacobi -1 units is Phi(N)/2, since N is nonsquare. CRT and the sign projector give exactly (prod M_i - prod S_i)/2 such units with G_n=1. Therefore
P(extracted factor | Jacobi -1)=1-(prod M_i - prod S_i)/Phi(N).
In particular if all h_i<=n, then all C_i^+=C_i^-, at least one e_i is odd, and this simplifies to
P=1-prod_i(1-gcd(kL,d_i)/d_i).
The entire chain succeeds on an OR of local odd-order memberships, not on the AND underlying the Fermat-liar index. A factor can be found even when the test rejects. No assumption of independence on arbitrary deterministic bases is made.

This makes L choice an exact local cost/coverage tradeoff. It is a factorization diagnostic, NOT evidence that any term in the five remaining sequences is prime or that the minimal Sierpinski conjecture follows.

## Literal replay

{
  "cases": 1012,
  "units": 340296,
  "high": 56,
  "primepowers": 232,
  "examples": [
    {
      "N": 153,
      "n": 3,
      "k": 19,
      "L": 1,
      "f": [
        [
          3,
          2
        ],
        [
          17,
          1
        ]
      ],
      "seen": 48,
      "num": 48
    },
    {
      "N": 153,
      "n": 3,
      "k": 19,
      "L": 3,
      "f": [
        [
          3,
          2
        ],
        [
          17,
          1
        ]
      ],
      "seen": 48,
      "num": 48
    },
    {
      "N": 153,
      "n": 3,
      "k": 19,
      "L": 5,
      "f": [
        [
          3,
          2
        ],
        [
          17,
          1
        ]
      ],
      "seen": 48,
      "num": 48
    },
    {
      "N": 153,
      "n": 3,
      "k": 19,
      "L": 9,
      "f": [
        [
          3,
          2
        ],
        [
          17,
          1
        ]
      ],
      "seen": 48,
      "num": 48
    },
    {
      "N": 357,
      "n": 2,
      "k": 89,
      "L": 1,
      "f": [
        [
          3,
          1
        ],
        [
          7,
          1
        ],
        [
          17,
          1
        ]
      ],
      "seen": 96,
      "num": 96
    }
  ]
}
All odd N<=1801 satisfying hypotheses and multipliers 1,3,5,9; 1,012 cases, 340,296 Jacobi-negative units, including 56 high-clock cases and 232 cases with repeated prime factors. No discrepancies.
```js
console.log((function(){
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function factor(x){let f=[];for(let p=2;p*p<=x;p++){if(x%p)continue;let e=0;while(x%p===0){x/=p;e++}f.push([p,e])}if(x>1)f.push([x,1]);return f}
function v2(x){let h=0;while(x%2===0){x/=2;h++}return [h,x]}
function pow(a,n,p){let b=1;a%=p;while(n){if(n%2)b=b*a%p;a=a*a%p;n=Math.floor(n/2)}return b}
let cases=0,units=0,high=0,primepowers=0,examples=[];
for(let N=9;N<=1801;N+=2){let f=factor(N),[n,k]=v2(N-1);if(f.length===1&&f[0][1]===1||!f.some(([p,e])=>e%2)||Math.min(...f.map(([p])=>v2(p-1)[0]))>=n)continue;
for(let L of [1,3,5,9]){let A=1,B=1,all=1,anyhigh=false;for(let [p,e] of f){let [h,d]=v2(p-1),w=p**(e-1),phi=(p-1)*w,r=gcd(k*L,d),cp=w*r*2**Math.min(h-1,n),cm=h<=n?cp:0;if(h>n)anyhigh=true;
let m=phi-cp-cm,s=e%2?cm-cp:m;A*=m;B*=s;all*=phi}
let pred=(all-A+B)/2,seen=0,num=0;
for(let a=1;a<N;a++){if(gcd(a,N)!==1)continue;let jac=1;for(let [p,e] of f)if(e%2&&pow(a,(p-1)/2,p)===p-1)jac=-jac;if(jac!==-1)continue;num++;let x=pow(a,k*L,N),hit=false;for(let t=0;t<=n;t++){let g=gcd((x+N-1)%N,N);if(g>1&&g<N)hit=true;x=x*x%N}
if(hit)seen++}
if(seen!==pred||num!==all/2)throw Error(JSON.stringify({N,n,k,L,pred,seen,num,all,f}));
cases++;units+=num;if(anyhigh)high++;if(f.some(a=>a[1]>1))primepowers++;if(anyhigh&&examples.length<5)examples.push({N,n,k,L,f,seen,num})}}
return {cases,units,high,primepowers,examples}
})());
```
