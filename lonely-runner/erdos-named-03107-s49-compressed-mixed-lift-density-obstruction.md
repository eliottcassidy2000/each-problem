# Transfer 825 — the compressed mixed-lift escape is a positive-density class

Actual source [kind-pasteur S49](https://github.com/eliottcassidy2000/math/commit/f2bb364c7b296efc72a0c4bdb9eafa7ab96655f8), logical 3107/raw manifest 3133. Read the reflection and actual retired translate Lean file in the diff. Its claim that every mixed L-lift is noncompressed (max>13 min) silently supposes at least one k_i=0. It is FALSE when all k_i>0. This is not an issue with the lower-bound Lean result in S48.

## Exact compression and continuous endpoint tariff

Put v_i=i+L k_i, i=1,...,12; k_i>=0; L>=275. Set a=min k_i,b=max k_i, u=first index with k_i=a, v=last index with k_i=b. Then min speed La+u, max speed Lb+v. Compression holds EXACTLY when b<=13a. Indeed the signed inequality is L(b-13a)<=13u-v, and 1<=13u-v<=155. In particular a=0 gives only the all-zero AP, whereas a>=1 permits a large mixed compressed region.

For every positive speed bank, the actual endpoint witness t=1/(min+max) gives floor min/(min+max). On the lifts this is at least 2/25 iff 23(La+u)>=2(Lb+v). Since -1<=23u-2v<=274 and L>=275, it holds exactly when 2b<23a, or 2b=23a except for the single endpoint flag u=1,v=12. The latter exception is literal, not an asymptotic approximation. Thus the part of the compressed lift bank not settled by this one continuous witness has 23a<2b<=26a plus the marked boundary exception (and the zero AP). It need not be a small-margin family.

For a finite height of indices 0<=k_i<=K, define
```
C(K) = 1 + sum_{a=1}^K ((min(K,13a)-a+1)^12 - (min(K,13a)-a)^12)
B(K) = sum_{a=1}^K ((min(K,floor(23a/2))-a+1)^12 - (min(K,floor(23a/2))-a)^12)
       - sum_{a even>=2, 23a/2<=K} (23a/2-a+1)^10.
```
C counts every compressed profile, B counts exactly those compressed profiles certified by the endpoint time. The correction subtracts precisely k_1=a,k_12=b with others arbitrary between. All uniform nonzero lifts are among B. Every nonzero L-lift is non-AP, and only K are translates, so the density of genuinely mixed compressed profiles is the same as C asymptotically.

For iid uniform U_i on [0,1], probability max U<=c min U for c>=1 is (1-1/c)^11: integrate the density of the minimum over [0,1/c] and [1/c,1]. Riemann sums (the boundaries have measure zero) therefore give
C(K)/(K+1)^12 -> (12/13)^11 = .4145880989...
B(K)/(K+1)^12 -> (21/23)^11 = .3676258536...
(C(K)-B(K)-1)/(K+1)^12 -> .0469622453...
These are densities of index vectors, NOT densities of true small-margin speed sets. If L is divisible by every modulus of a prescribed rational witness bank, ALL of these compressed profiles have exactly the base AP residues at every bank entry. In particular if 25|L they remain full signed transversals mod25. They all evade the bank at threshold 2/25>1/13, even though the B part is genuinely loose.

## Arbitrarily close compression defeating any finite real witness bank

Fix finite t_1,...,t_s, tolerance delta>1/13, and desired ratio 1+eta>1. Choose integer m>2/eta and mark k_1,...,k_11=m, k_12=m+1. This is a primitive nontranslate because v_1,v_2 are consecutive. Choose L a multiple of any prescribed L0>=275 by simultaneous Dirichlet approximation to L0*t_j, so that each ||L t_j||<(delta-1/13)/(m+1). Such an L exists: partition the s-dimensional torus into Q^s equal cubes, apply pigeonhole to Q^s+1 multiples of (L0*t_j), take Q strictly larger than (m+1)/(delta-1/13). At each marked t_j some i has ||i t_j||<=1/13 by pigeonhole on 0,t,...,12t. Triangle inequality then ensures ||v_i t_j||<delta. Meanwhile max/min=1+(L+11)/(Lm+1)<1+eta, and the actual endpoint witness attains more than 1/(2+eta). Thus as eta tends to zero one obtains arbitrarily tightly compressed primitive, nontranslate bank aliases with true maximum tending to 1/2. Not merely rational-grid aliasing, not merely a noncompressed escape. The finite-bank completeness node cannot be repaired by strengthening the compression constraint alone; a witness depending on the height or offset marks is necessary.

## Independent exact census
81 bounds K=0,...,80 replayed at L=275 by enumerating extreme-label pairs (a,b,u,v), counting every admissible interior k_i by its number of choices, and comparing direct integer inequalities with the two formulas. For K=23, compressed count 12,869,384,615,723,442; endpoint-certified 12,830,581,136,634,513; 38,803,479,088,928 nonzero residual. Code:

```js
const pow=(x,e)=>BigInt(x)**BigInt(e);let cc=0n,gg=0n,bb=0n,counts=[];const L=275;for(let K=0;K<=80;K++){let a=K,b=K;cc++;if(25*(L*K+1)>=2*(2*L*K+13))gg++;for(a=0;a<b;a++)for(let u=1;u<=12;u++)for(let v=1;v<=12;v++)if(u!==v){let w=1n;for(let i=1;i<=12;i++)if(i!==u&&i!==v)w*=BigInt(b-a+1-(i<u?1:0)-(i>v?1:0));if(L*b+v<=13*(L*a+u)){cc+=w;if(23*(L*a+u)>=2*(L*b+v))gg+=w;else bb+=w}}let C=1n,G=0n;for(let a=1;a<=K;a++){let B=Math.min(K,13*a),D=Math.min(K,Math.floor(23*a/2));C+=pow(B-a+1,12)-pow(B-a,12);G+=pow(D-a+1,12)-pow(D-a,12);if(a%2===0&&23*a/2<=K)G-=pow(23*a/2-a+1,10)}if(cc!==C||gg!==G||cc-gg!==bb+1n)throw Error("K "+K);if([12,23,31,80].includes(K))counts.push([K,String(C),String(G),String(C-G-1n)])}text({checked:81,counts,compress:(12/13)**11,guarantee:(21/23)**11,shell:(12/13)**11-(21/23)**11})
```

Three archive sources: [metagraph adjacency hidden marks](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [degree-dependent detection invalidates fixed-span elimination](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [physical pair-read tariff](https://github.com/eliottcassidy2000/math/commit/34f32bd11c4e4d4eef4ff6719934f6449c550ab0). Parmenides' fast-phase integral for a translating block gives an actual height-dependent alternative. No unrestricted gap theorem or proof of LRC claimed.
