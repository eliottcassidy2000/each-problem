# S62b transfer 439: exact circulant Walsh noise ordering

Source [S62b](https://github.com/eliottcassidy2000/math/commit/fe6bba0ce285bda449a882088d854264c12cca28). Its phase-transition analogy is here sharpened to a literal inequality for every noise parameter, not a claim about an asymptotic critical prime or a Wilson-Fisher universality class.

For p odd let m=(p-1)/2, X uniform on the m chord signs, and f_p=H(X) on the cyclic interval chord cube (all orientations, not the independent-arc cube). Define the variance-normalized Walsh mass distribution D_p(k)=sum_{|U|=k} hat f(U)^2/Var f for k>=1. The covariance of f with its independent rho-correlated copy, divided by Var f, is N_p(rho)=E rho^{D}, where D has this mass distribution. This follows from orthogonality of the product characters and E[X_i Y_i]=rho.

## Exact result
On the five tested orders p=7,11,13,19,23, D_p is strictly increasing in stochastic order. Every cumulative mass comparison was checked by cross-multiplication of exact integers (35 cumulative comparisons); at least one is strict in each adjacent pair. Hence for every 0<rho<1:
 N_7(rho)>N_11(rho)>N_13(rho)>N_19(rho)>N_23(rho).
The derivative at 1 is the total variance-normalized influence (definition as sum of squared Fourier masks weighted by their sizes), giving 2, 2.3171798611, 3.6313139034, 4.5773055376, 4.7423037510. At order 23, grades 2/4/6 have respective masses about .01953/.58995/.39037; the combined higher mass is below .000156. This is noise sensitivity relative to the full variance, rather than dominance of arbitrarily high degrees. Per coordinate there is *no* corresponding monotonic order: divide by m to obtain approximately .667,.463,.605,.509,.431. The exact distinction refutes a naive equal-influence extrapolation even while confirming the finite stochastic order.

Data: W is the vector of integer squared Walsh numerators at each grade, with grade zero excluded; ratios and mu are displayed approximations only.
```json
[
  {
    "p": 7,
    "orbits": 2,
    "W": [
      "0",
      "0",
      "2352",
      "0"
    ],
    "ratio": [
      0,
      0,
      1,
      0
    ],
    "mu": 2,
    "mean": "1428"
  },
  {
    "p": 11,
    "orbits": 4,
    "W": [
      "0",
      "0",
      "379843200",
      "0",
      "71593280",
      "0"
    ],
    "ratio": [
      0,
      0,
      0.8414100694742259,
      0,
      0.15858993052577408,
      0
    ],
    "mu": 2.317179861051548,
    "mean": "2979240"
  },
  {
    "p": 13,
    "orbits": 6,
    "W": [
      "0",
      "0",
      "185202865536",
      "0",
      "819461358144",
      "0",
      "0"
    ],
    "ratio": [
      0,
      0,
      0.18434304832476026,
      0,
      0.8156569516752398,
      0,
      0
    ],
    "mu": 3.6313139033504798,
    "mean": "236533752"
  },
  {
    "p": 19,
    "orbits": 30,
    "W": [
      "0",
      "0",
      "213863882682311061929280",
      "0",
      "3120051082588337380393440",
      "0",
      "1652130289829240689287744",
      "0",
      "566431514094182332176",
      "0"
    ],
    "ratio": [
      0,
      0,
      0.04288761510273707,
      0,
      0.6256855914736202,
      0,
      0.3313132029638892,
      0,
      0.00011359045975340451,
      0
    ],
    "mu": 4.577305537561318,
    "mean": "597804565556268"
  },
  {
    "p": 23,
    "orbits": 94,
    "W": [
      "0",
      "0",
      "188313235782589832697735112445296",
      "0",
      "5689660697695378712107807030129568",
      "0",
      "3764809605633836230293631024135392",
      "0",
      "1498338511619249228449432196560",
      "0",
      "98783078502699428206871216",
      "0"
    ],
    "ratio": [
      0,
      0,
      0.01952589485078039,
      0,
      0.589951715598362,
      0,
      0.3903670190112607,
      0,
      0.00015536029693913366,
      0,
      1.0242657643602658e-8,
      0
    ],
    "mu": 4.742303750964663,
    "mean": "32183247439506325228"
  }
]
```

## Reproduction
At p<=13 use exact Held-Karp integer dynamic programming (all intermediate counts <2^53, trivially bounded by 13!), reusing multiplicative orbits. At p19 and 23 load the complete 30 and 94 orbit values from [circ19](https://github.com/eliottcassidy2000/math/blob/010c6da275e4f8abc552294f0792aa0efe9a1456/04-computation/experiments/tournament_pseudoprimes_20261021/circ_19.out) and [circ23](https://github.com/eliottcassidy2000/math/blob/010c6da275e4f8abc552294f0792aa0efe9a1456/04-computation/experiments/tournament_pseudoprimes_20261021/circ_23.out). Each missing orbit causes a hard failure. Walsh transform and numerator sums use BigInt.
```javascript
function counts(p,input){const m=(p-1)/2,b=1<<m,arr=[];const orbit=S=>{let k=Infinity;for(let a=1;a<p;a++){let z=0;for(let s of S)z|=1<<((s*a)%p);k=Math.min(k,z)}return k};let map=new Map();if(input)for(let obj of input.matchAll(/S=\{([^}]+)\}.*? H=(\d+)/g))map.set(orbit(obj[1].split(",").map(Number)),BigInt(obj[2]));for(let mask=0;mask<b;mask++){const S=Array.from({length:m},(_,i)=>mask>>i&1?p-i-1:i+1),key=orbit(S);let h=map.get(key);if(h===undefined){if(input)throw Error("missing");let dp=new Float64Array((1<<p)*p),A=Array.from({length:p},(_,u)=>S.reduce((z,s)=>z|1<<((u+s)%p),0));for(let u=0;u<p;u++)dp[(1<<u)*p+u]=1;for(let M=1;M<1<<p;M++)for(let us=M;us;us&=us-1){let u=31-Math.clz32(us&-us),x=dp[M*p+u];if(x)for(let vs=A[u]&~M;vs;vs&=vs-1){let v=31-Math.clz32(vs&-vs);dp[(M|1<<v)*p+v]+=x}}h=BigInt(dp.slice(-p).reduce((a,b)=>a+b,0));map.set(key,h)}arr.push(h)}let F=arr.slice();for(let i=1;i<b;i*=2)for(let j=0;j<b;j+=2*i)for(let k=j;k<j+i;k++){let x=F[k],y=F[k+i];F[k]=x+y;F[k+i]=x-y}let W=Array(m+1).fill(0n);for(let i=1;i<b;i++){let k=0;for(let j=i;j;j&=j-1)k++;W[k]+=F[i]**2n;}let sum=W.reduce((x,y)=>x+y,0n);return{p,orbits:map.size,W:W.map(String),ratio:W.map(x=>Number(x)/Number(sum)),mu:W.reduce((s,x,i)=>s+i*Number(x)/Number(sum),0),mean:String(F[0])}}
```
This is a finite all-rho comparison and not proof of an asymptotic noise-sensitive limit, nor an optimization of H.

Three archive lenses: [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Peer [linear Walsh degree defect control](https://github.com/eliottcassidy2000/each-problem/commit/d774485499f29cda007166bdd08159c74b0cfb0a) concerns arc-wise expansion on fixed boards, not this circulant coefficient cube; the two notions of high-degree tail are genuinely different.
