# A uniform power-3.22 tariff for physical 7/4 last-record basins

Companion to the [exact last-record basin identity and CRT sieve](littlewood-last-record-basin-crt-physical-tariff.md). The exponent here is a **proved subcritical power upper bound**, not a harmonic upper bound, and not claimed sharp.

For accelerated odd Collatz words w=(k₁,...,k_d), put K=Σk_i, G_w=3^d/2^K. A record word has every reverse prefix (forward suffix) debt ≤0, so K≥7d/4 and G_w≤λ^d, λ=3/2^(7/4). Every word legal at odd terminal v≥3 is a physical exact path when it is a record word; the normalized offset O_w satisfies 0≤O_w<c₀=λ/[3(1−λ)]<3. Its source u is strictly above v and v/u=G_w/(1−O_w/v). Distinct record words over all depths give distinct sources. For a no-return seed s, these sources exactly form its canonical 7/4 basin.

## Theorem

There are absolute finite C and μ<1 such that for every odd terminal v≥3 and integer D≥1,
[
 \sum_{\substack{w\text{ legal record at }v\\|w|\ge D}} (v/u_w)^p\le C\mu^D,
 \qquad p=161/50=3.22.
]
In particular every canonical no-return basin satisfies Σ_{σ(u)=s}u^−p≤(1+C)s^−p. The same tail estimate for p'>p can take μ'=μλ^(p'−p), apart from a constant. This is target-uniform and covers arbitrary depth, but p=1 remains open on the actual seed set.

Proof reduction. Put r=5/8 and a=λ^p r^(−7/4). For any record word,
[
 G_w^p\le a^d r^K
]
because K≥7d/4 and 2^−p<r. Let Q_d(v) be the weighted sum Σ r^K over **all** reverse-legal length-d words ending at v, without imposing record guards. At a single reverse step the predecessor is (2^k v−1)/3, integral iff 2^k v≡1 mod3. For a nonunit v there is no such step. We prove a uniform weighted transfer bound using a finite-state positive supersolution, rather than enumerating deeper complete blocks.

## Exact finite-state certificate

Use modulus N=3^9 and a nonnegative vector f on residues mod N, zero on multiples of 3 and strictly positive on units. For units write
[
 (\mathcal Q f)(v)=\max_{b=0,1,2}
 \sum_{k\ge1:\ 2^k(v+bN)\equiv1\ (3)}r^k
 f\left((2^k(v+bN)-1)/3\bmod N\right).
]
The maximum over the next unknown ternary digit is needed because computing the predecessor residue mod N requires the target mod3N. This dominates the actual continuation for every physical target, including consistency of all exponents with the same digit b.

The replay below constructs a candidate f by 100 normalized iterations and rounds to an integer vector. **The construction is heuristic; the final validation is entirely exact integer arithmetic**, and is the only premise used. It verifies every one of 39,366 unit-lift rows at
[
 \mathcal Qf\le q f,\qquad q=1587/2500=.6348.
]
Weights after k=32 are bounded above by max(f)/2^20, because (5/8)^33/(1−5/8)≤2^−20, an integer-power comparison. The truncated sums are evaluated by backward Horner with upward integer rounding, H←ceil(5(H+f_i)/8). All exact intermediate integer operations are checked below 2^53. The certificate outputs min unit f=19,251,546, max f=1,073,741,824, upper row ratio approximately .6347655404, and no failed inequalities.

For d=1, Q₁(v)≤r/(1−r²)=40/39 for units and zero on nonunits; hence Q₁≤(40/39) f/min_unit f. By induction on d, the exact row supersolution yields Q_d(v)≤(40/39) q^(d−1) f(v mod N)/min_unit f, also for nonunit physical targets (both sides zero). The final predecessor of a word may be a nonunit; the Q₁ base case includes it, while every earlier predecessor must permit another step, exactly as the induction requires.

It follows that Σ_{record,|w|=d}G_w^p≤B μ^d for μ=qa and B=(40/39)(max f/min f)/q. The rational powers can be eliminated exactly:
[
 \mu^{200}<1\iff
 1587^{200}3^{644}8^{350}<2500^{200}2^{1127}5^{350}.
]
The replay verifies this integer inequality; μ≈.99970831046. Finally (v/u_w)^p≤(1−c₀/v)^−p G_w^p≤(1−c₀/3)^−p G_w^p. Sum the geometric bound over d≥D. For p'>p, apply the factor G_w^(p'−p)≤λ^((p'−p)d) and change the fixed offset constant to power p'. □

```js
const h=9,N=3**h,P=3*N,K=32,r=5/8;
const ids=new Int32Array(N*3*K).fill(-1), weights=[];
let pow=1,w=1;
for(let k=0;k<K;k++){
  pow=pow*2%P; w*=r; weights.push(w);
  for(let v=1;v<N;v++)if(v%3)for(let b=0;b<3;b++){
    let x=pow*(v+b*N)%P;
    if(x%3===1)ids[(v*3+b)*K+k]=(x-1)/3;
  }
}
// Heuristic candidate only; no floating result is used as a proof premise.
let F=new Float64Array(N);
for(let v=1;v<N;v++)if(v%3)F[v]=1;
for(let iter=0;iter<100;iter++){
  let G=new Float64Array(N),M=0;
  for(let v=1;v<N;v++)if(v%3){
    let y=0;
    for(let b=0;b<3;b++){
      let x=0,base=(v*3+b)*K;
      for(let k=0;k<K;k++){
        let i=ids[base+k];if(i>=0)x+=weights[k]*F[i];
      }
      y=Math.max(y,x);
    }
    G[v]=y;M=Math.max(M,y);
  }
  for(let v=1;v<N;v++)G[v]/=M;
  F=G;
}
// Exact validation, including rigorously bounded infinite tail.
const scale=2**30,f=F.map(x=>Math.round(x*scale));
let maxf=0,minf=scale,maxratio=0,arg=-1,rows=0;
for(let v=0;v<N;v++){
  if(v%3){
    if(!Number.isSafeInteger(f[v])||f[v]<=0)throw Error("bad unit weight");
    maxf=Math.max(maxf,f[v]);minf=Math.min(minf,f[v]);
  }else if(f[v]!==0)throw Error("nonunit weight");
}
if(!(5n**33n*2n**20n<=3n*8n**32n))throw Error("tail");
const tail=Math.ceil(maxf/2**20);
for(let v=1;v<N;v++)if(v%3)for(let b=0;b<3;b++){
  let H=0,base=(v*3+b)*K;
  for(let k=K-1;k>=0;k--){
    let i=ids[base+k],s=H+(i>=0?f[i]:0);
    if(!Number.isSafeInteger(5*s+7))throw Error("overflow");
    H=Math.floor((5*s+7)/8);
  }
  H+=tail;rows++;
  if(!Number.isSafeInteger(2500*H)||!Number.isSafeInteger(1587*f[v])
     ||2500*H>1587*f[v])throw Error("failed row");
  if(H/f[v]>maxratio){maxratio=H/f[v];arg=v+b*N;}
}
if(!(1587n**200n*3n**644n*8n**350n
    <2500n**200n*2n**1127n*5n**350n))throw Error("power compare");
console.log({rows,minf,maxf,tail,maxratio,arg});
```

## Simpler independent integer block certificate at exponent 4

For comparison, a direct depth-11 row bound also settles p=4 without finding a supersolution. Let L_j=max Q_j(v). Q_j depends only on v mod3^j. Compute each finite row exactly as above, using q_{j−1} residue values (at j=0 let the single value be1), scale2^40 and the same K=32 tail. The resulting successive upper maxima are
```
1127704950791,820966426139,562842412417,378102090378,
251105380596,164804847756,107514075081,69612986158,
44858207429,28812817310,18444331941
```
in units2^−40. For the eleventh upper numerator A=18444331941 and B=2^40, the exact inequality
[
 A^4(81^4\cdot8^7)^{11}<B^4(128^4\cdot5^7)^{11}
]
implies (λ^4 r^−7/4)^11 L₁₁<1 (approximately .928963). Split any legal word into consecutive reverse blocks of 11; all possible intermediate target-dependent rows are bounded by L₁₁. The shorter remainder has finite row sum, so the same geometric-tail conclusion holds. For clarity the complete block replay is:
```js
const K=32,scale=2**40;let Q=new Float64Array([scale]),N=1,prev=scale;
for(let L=1;L<=11;L++){
  const P=3*N,R=new Float64Array(P),pow=[1];
  for(let k=1;k<=K;k++)pow.push(pow[k-1]*2%P);
  const tail=Math.ceil(prev/2**20);let mx=0;
  for(let v=1;v<P;v++)if(v%3){
    let H=0;
    for(let k=K;k>=1;k--){
      let x=pow[k]*v%P,s=H+(x%3===1?Q[(x-1)/3]:0);
      if(!Number.isSafeInteger(5*s+7))throw Error("overflow");
      H=Math.floor((5*s+7)/8);
    }
    R[v]=H+tail;mx=Math.max(mx,R[v]);
  }
  console.log(L,mx);Q=R;N=P;prev=mx;
}
const A=BigInt(prev),B=BigInt(scale);
if(!(A**4n*(81n**4n*8n**7n)**11n<B**4n*(128n**4n*5n**7n)**11n))throw Error("block");
```

## Scope

The exact prior physical theorem showed the unrestricted record tariff diverges in mean at p=1 (and hence also at p<1, because G≤1). The finite-state positive supersolution bounds a higher-power norm and gives an effective finite truncation error for each actual target. It does **not** interpolate by itself to harmonic incoming load: summability of higher powers is not a bound on the reciprocal sum of arbitrarily many tiny terms. Nor does the congruence certificate use the semantic no-return predicate, apart from identifying its actual basin via the last-minimum identity. The long-depth failure remainder still requires a target-sensitive harmonic argument involving no-return seeds or the good opposite endpoint.


### Fixed forward-survivor guards still do not yield a harmonic bound

The local divergence obstruction persists even after conditioning targets on any fixed nonempty finite forward 7/4 survivor cylinder, alongside any unit ternary cylinder. For example the all-one valuation prefix of length m is a survivor and consists of odd starts s≡−1 mod2^(m+1). More generally a specified survivor word fixes an odd dyadic cylinder. Every finite reverse-record mark is modulo a power of 3; by CRT its conditional natural frequency on this dyadic cylinder and the chosen unit ternary cylinder is exactly its conditional ternary Haar mass. The finite-depth lower means from the preceding last-record theorem therefore transfer unchanged to arbitrarily large positive target boxes under these joint guards. All counted paths are actual positive histories by the uniform normalized-offset bound. Hence no uniform harmonic upper bound over targets can be obtained from a fixed finite simulated survivor test, even with finite ternary marks. The depth of the forward test must grow relative to physical height and reverse depth, as in the joint CRT sieve, or one must use the true infinite seed predicate or semantic boundary failure condition.

There is also no abstract power-to-harmonic inference even if all powers >1 happen to be summable. A collection with floor(λ^−d/d) entries of size λ^d at depth d has divergent first-power sum, but every larger power summable with an exponential depth tail. This is a numerical countermodel to that inference, not a claim that such a collection is realized by a Collatz basin.
