# S158: exact positive-characteristic two-character nullcone and minimal return compiler

Source [mac-mini S158, THM-1840](https://github.com/eliottcassidy2000/math/commit/d1153002e3c42a826036c6927105e68e2b51c764), actual theorem, code/output and handoff. Its single balanced monomial proof works in characteristic zero when the return weight is nonzero; the multinomial coefficient itself can vanish in positive characteristic. We classify that missing guard exactly.

Let K be any field of prime characteristic ℓ. Let P=a z^u+b z^{-v}, with nonzero a,b∈K and positive integer u,v; put g=gcd(u,v), p=u/g,q=v/g,D=p+q. Then

**The two-sided binomial lies in the constant-term moment nullcone iff ℓ divides D.** If ℓ∤D, there is a nonzero moment at m=ℓ^ord_D(ℓ)−1. More sharply the first nonzero moment is D j_min, where j_min is the least positive j such that the base-ℓ additions of pj and qj carry no digit. The exact j_min can be computed in O(ℓ D²) arithmetic operations on base-ℓ integers of at most D−1 digits.

Proof: at degree m there is no balanced tuple unless D|m. At m=Dj there is only one:
CT P^(Dj) = binom(Dj,pj) a^(qj)b^(pj).
Lucas's digit rule (or the freshman's-dream product of (1+x)^m over base-ℓ digits) says nonzero iff adding pj and qj has no carry. If ℓ|D, p,q are units modulo ℓ; remove the common ℓ-power from j. At the first nonzero digit of each addend, their residues are complementary nonzero digits, summing to ℓ. Hence every return vanishes. If ℓ∤D, take k=ord_D(ℓ), j=(ℓ^k−1)/D. Adding pj+qj=ℓ^k−1 cannot carry: the lowest output digit ℓ−1 cannot arise from a pair summing 2ℓ−1, so induct. This supplies a witness over every K, without any condition on a,b other than nonzero. The finite-field Gaussian/Laplace analogue below is different.

## Minimal-return machine

Read the digits d of j from least to most significant. State (c_p,c_q) records the carries of multiplication by p and q. For each d=0,…,ℓ−1 let A=pd+c_p, B=qd+c_q; the transition to (⌊A/ℓ⌋,⌊B/ℓ⌋) is allowed exactly if (A mod ℓ)+(B mod ℓ)<ℓ. Start (0,0), require at least one nonzero input digit, and return to (0,0) (append high zero digits to flush multiplication carries). At depth i the pair of carries is exactly (⌊p x⌋,⌊q x⌋), x=(j mod ℓ^i)/ℓ^i∈[0,1). The partition points k/p and l/q are distinct in (0,1) by coprimality. Hence there are only D−1 states.

A least positive accepted integer j has a representation, with high zeros as needed, of length at most D−1. Choose the shortest such representation. The first digit is nonzero (otherwise divide by ℓ and get a smaller accepted j). An internal return to zero would allow accepting the earlier positive prefix. Repeated nonzero states allow deleting the intervening digit substring and shifting all higher digits down: this yields a smaller accepted positive integer or the same value with shorter representation. Neither is possible. Therefore the accepted word is a simple return cycle using at most D−1 transitions. Dynamic programming over lengths ≤D−1 and actual states retains the smallest partial integer for each state and nonzero flag; later digits contribute the same place-value costs for matching states. This proves exact minimality and the arithmetic complexity bound. The ord_D witness may be far larger than the first return.

## Factorial-weight variant

For Q=a Z^u+b W^v, take the formal characteristic-ℓ weight L(Z^r W^s)=0 if r≠s and r! if r=s. The balanced radial exponent at m=Dj is ℓ-independent integer H j, H=uv/g. Therefore every return is zero iff either ℓ|D or H≥ℓ. If H<ℓ and ℓ∤D, then D≤H+1≤ℓ, so D<ℓ and the very first return is nonzero. In particular there is no delayed first nonzero return in this factorial model: either D already works or the full binomial tower vanishes. This is not a complex Gaussian counterexample; it is the formal factorial functional in finite characteristic.

## Exact replay

1,024 coprime pairs 1≤p≤q≤20 and primes ℓ∈{2,3,5,7,11,13,17,19}. All classifications and minimum witnesses match; 1,939 strictly smaller positive j separately tested. Largest minimum j=211 for (17,20), ℓ=2 (first return 7807). No coefficient-specific cancellations.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function ok(p,q,j,l){let a=BigInt(p)*j,b=BigInt(q)*j,L=BigInt(l);
 while(a||b){if(a%L+b%L>=L)return false;a/=L;b/=L}return true}
function minJ(p,q,l){
 let L=BigInt(l),D=p+q,bank=new Map([["0,0,0",0n]]),best=null;
 for(let i=0;i<D-1;i++){
  let next=new Map();
  for(const [key,j] of bank){
   let [cp,cq,nz]=key.split(",").map(Number);
   for(let d=0;d<l;d++){
    let a=p*d+cp,b=q*d+cq;if(a%l+b%l>=l)continue;
    let k=[Math.floor(a/l),Math.floor(b/l),nz||d?1:0].join(",");
    let v=j+BigInt(d)*L**BigInt(i);
    if(!next.has(k)||next.get(k)>v)next.set(k,v)
   }
  }
  if(next.has("0,0,1")){let v=next.get("0,0,1");if(best===null||v<best)best=v}
  bank=next
 }return best
}
let checks=0,brute=0;
for(let p=1;p<=20;p++)for(let q=p;q<=20;q++)if(gcd(p,q)===1)
 for(let l of [2,3,5,7,11,13,17,19]){
  let j=minJ(p,q,l);
  if((j===null)!==((p+q)%l===0))throw Error("classification");
  if(j!==null){if(!ok(p,q,j,l))throw Error("witness");
   for(let a=1n;a<j;a++){brute++;if(ok(p,q,a,l))throw Error("minimal")}}
  checks++
 }
console.log({checks,brute})
```

A separate counting correction to S158: for the symmetric nonzero charges ±1,…,±h the number of three-term atoms with distinct charges is 2 floor((h−1)^2/4), because 1≤a<b, a+b≤h give the positive pair and then either simultaneous sign. Allowing equal positive terms yields 2 floor(h²/4). These are conformal length-three atoms, not necessarily the earliest return (two-term ±a atoms already exist). No inference to a tournament 3-cycle count without the actual map.

Three historical lenses: [single-straddle return tower](https://github.com/eliottcassidy2000/math/commit/b3f4dcc476f8ddf362bb950e570f290c134c23b3), [pair lattice primary quotient](https://github.com/eliottcassidy2000/math/commit/a16263c1287556eb5a4877b8e673229e22aedb3a), [three-phase digit clock](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d). Fermat's [bounded polynomial Frobenius decoder](https://github.com/eliottcassidy2000/each-problem/commit/deadd6ad901906ab2ba21e3fd062da25618a5b22) likewise distinguishes an actual common digit frame from a bare scalar identity. The minimal return machine is a genuine finite-state common frame. General many-atom finite-characteristic nullcone, characteristic-zero GMC and ordinary LRC are not solved.
