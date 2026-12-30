# Transfer S67b: exact degree-four maximizer at p=19

Source [opus S67b](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). The archive proved quartic Walsh maximality computationally at p=13 and17 only. Here is the next prime case, using the literal Hamilton path polynomial (not the full edge Walsh polynomial on arbitrary tournament orientations).

At p=19 there are 512 skew halfsets and 30 multiplier orbits. Compute each rooted Hamilton path count by subset DP on the 18 nonroot sites and multiply by 19 (translation symmetry). All counts are exact integers (even the crude per-root bound 18! < 2^53 ensures exact Number additions; multiplying verified values remains below the safe bound). Calculate the Walsh transform with BigInt and for each grade inverse-transform its restricted coefficients. The following values are multiplied by 512, i.e. unnormalized integer Walsh coefficients / grade numerators; energy is the sum of squares of those coefficients.

{
  "summ": {
    "0": {
      "energy": "357370298599918324836274087824",
      "max": "597804565556268",
      "min": "597804565556268",
      "zero": "597804565556268",
      "maxcount": 512,
      "best": 0
    },
    "2": {
      "energy": "213863882682311061929280",
      "max": "862491525808",
      "min": "-1254425589360",
      "zero": "286039961504",
      "maxcount": 18,
      "best": 52
    },
    "4": {
      "energy": "3120051082588337380393440",
      "max": "6083294950360",
      "min": "-2504337316648",
      "zero": "6083294950360",
      "maxcount": 18,
      "best": 0
    },
    "6": {
      "energy": "1652130289829240689287744",
      "max": "3848971035024",
      "min": "-2615905943952",
      "zero": "2119265988800",
      "maxcount": 2,
      "best": 134
    },
    "8": {
      "energy": "566431514094182332176",
      "max": "55532917356",
      "min": "-71399465172",
      "zero": "23799821724",
      "maxcount": 18,
      "best": 6
    }
  },
  "min": {
    "i": 480,
    "margin": "1262806137328",
    "rest": "1606136477200",
    "total": "2868942614528"
  },
  "worst": {
    "i": 480,
    "margin": "1262806137328",
    "rest": "1606136477200",
    "total": "2868942614528"
  },
  "loses": 20,
  "totalMaxCount": 18
}

Consequences:
* Degree four maximizes exactly on the 18-member interval orbit, with strict next gap 1,262,806,137,328/512. The full H also maximizes precisely on the same orbit at H=1,184,212,824,763, with runner-up gap 5,603,403,544.
* The degree-2 value at the interval is now POSITIVE (286,039,961,504/512), contrary to extending the p=13 sign heuristic. It is not the degree-2 maximizer. Degree six and eight individually favor other boards.
* Quartic/quadratic L² energy ratio is about 14.58896, quartic/sextic 1.88850. Dominant variance is still not a pointwise margin argument; at 20 off-orbit orientations the sum of the other grades actually opposes the quartic margin, but the literal quartic gap dominates them.

Replay (self-contained; runtime depends on JS engine):
```js
const p=19,m=9,N=1<<(p-1),n=1<<m,seen=new Set,H=Array(n),dp=new Float64Array(N*(p-1));
for(let x=0;x<n;x++){
 if(seen.has(x))continue;let O=new Set;
 for(let a=1;a<p;a++){let y=0;for(let j=1;j<=m;j++){let k=a*j%p,b=(x>>(j-1))&1;if(k>m){k=p-k;b^=1}y|=b<<(k-1)}O.add(y)}
 for(let y of O)seen.add(y);let D=[];for(let j=1;j<=m;j++)D.push((x>>(j-1))&1?j:p-j);
 let adj=[];for(let i=0;i<p;i++){let v=0;for(let d of D){let k=(i+d)%p;if(k)v|=1<<(k-1)}adj[i]=v}
 dp.fill(0);
 for(let b=adj[0];b;b&=b-1){let bit=b&-b,v=31-Math.clz32(bit);dp[bit*(p-1)+v]=1}
 for(let mask=1;mask<N;mask++){let k=mask*(p-1);for(let e=mask;e;e&=e-1){let bit=e&-e,v=31-Math.clz32(bit),val=dp[k+v];if(!val)continue;for(let f=adj[v+1]&~mask;f;f&=f-1){let q=f&-f,w=31-Math.clz32(q);dp[(mask|q)*(p-1)+w]+=val}}}
 let h=0;for(let v=0;v<p-1;v++)h+=dp[(N-1)*(p-1)+v];h*=p;if(!Number.isSafeInteger(h))throw Error("unsafe");for(let y of O)H[y]=BigInt(h);
}
function transform(F){F=F.slice();for(let j=0;j<m;j++)for(let a=0;a<n;a+=2<<j)for(let i=0;i<1<<j;i++){let u=F[a+i],v=F[a+i+(1<<j)];F[a+i]=u+v;F[a+i+(1<<j)]=u-v}return F}
function pc(s){let c=0;for(;s;s&=s-1)c++;return c}
const F=transform(H),V={};for(let r of [0,2,4,6,8]){let A=F.map((v,i)=>pc(i)===r?v:0n),E=A.reduce((a,b)=>a+b*b,0n);V[r]=transform(A);let max=V[r].reduce((a,b)=>a>b?a:b);console.log(r,E.toString(),max.toString(),V[r][0].toString(),V[r].filter(v=>v===max).length)}
```

Archive lenses: [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) keeps signed assisting terms separate from obstructions; [chain-coarsened B5](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4) distinguishes lower-degree savings from an actual higher-degree closure; [two-defect rooted carousel repair profiles](https://github.com/eliottcassidy2000/math/commit/4f533b6aa69fcdb43aa35fc92dd4d6bedc17de6f) illustrate why exact named discrepancies are necessary beyond an aggregate energy. Peer bridge: Hadamard's rank-two gluing relation removes the residual signs by an exact dependence; here they cannot be removed by energy dominance alone, so we retain grade margins. No all-prime quartic maximization or general Chan–Pak proof.
