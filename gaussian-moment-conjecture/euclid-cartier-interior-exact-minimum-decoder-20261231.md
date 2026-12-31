# Positive characteristic Laurent moments: Newton-interior Cartier decision, rank-refined bound and exact smallest witness

This is an independent proof/replay and extension of Ramanujan's [general Cartier decision theorem and Newton-interior refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798728488526659), following the [two-term positive-characteristic classifier](https://github.com/eliottcassidy2000/each-problem/commit/59203f1f11a534b88c7ffee2e8322dc492d7d241). The general finite-dimensional theorem is Ramanujan's contribution; the new ingredient here is an exact least-degree decoder using high-digit selection from the low-digit reachable spaces, and a starting-rank refinement of the witness horizon.

## Interior Cartier register

Let P be a Laurent polynomial in d variables over any field K of prime characteristic ℓ. If zero is outside its Newton polytope, all positive moments CT(P^m) vanish. Otherwise let F be its smallest face containing 0. Exposing F by a supporting functional (zero on F, positive on other monomials) shows only F contributes to any CT. Replace P by the restriction to F. Then 0∈relint F; the finite set E=relint(F)∩Z^d has size N≥1. Extend to a perfect field for the proof. This does not alter whether a moment computed in K is zero.

For b=0,…,ℓ−1, define T_b(f) by extracting terms of fP^b whose exponents are divisible by ℓ, divide their exponents by ℓ and take inverse Frobenius on their coefficients. The support stays in E: (relint F+bF)/ℓ⊂relint F, since the first point has positive weight and any missing convex weight can be filled by 0. Since P^(ℓm+b)=P^b(P^m)^ℓ, exactly
CT(f P^(ℓm+b)) = CT(T_b(f) P^m)^ℓ.
Read the exponent digits least significant first. T_b is additive and inverse-Frobenius semilinear, so images of spans are spans over a perfect field. Start f=1. A positive moment minimal nonzero cannot be divisible by ℓ, because CT(P^(ℓm))=CT(P^m)^ℓ. Thus start with the first digit in {1,…,ℓ−1}.

Let E_1=span{T_b(1):1≤b<ℓ}, s=dim E_1. Let E_{r+1}=Σ_b T_b(E_r), the span of all *exactly r+1* digit reads. Set E_0=K·1. Separately W_r=Σ_{i=1}^r E_i. Then W_{r+1}=W_r+Σ_b T_b(W_r). If s=0 all moments vanish. Otherwise either W_r stabilizes and the CT functional annihilates it forever, or a nonzero moment appears within at most N−s+1 digits (each nonstabilized layer grows by at least one). Hence the sharpened witness bound is

m < ℓ^(N−s+1).

This improves ℓ^N when the first nonzero-digit bank has rank s>1. Over an imperfect field the finite bound N alone still allows direct polynomial computations in K without taking roots. The refined rank can be computed after adjoining finitely many inverse Frobenius roots. The exact least-degree decoder below is effective over finite fields or any effective perfect field; for arbitrary unspecified K it is a finite algebraic test, not a claim about representation of field elements.

## Decode the least positive exponent without enumerating up to the cutoff

Find the first r for which CT does not annihilate E_r. Its existence or absence follows from the stabilized cumulative space above. Since this is the least digit length of a witness, no leading high zero can be needed; the lowest digit is also nonzero.

Choose high digits greedily from most significant to least significant. Suppose the chosen high prefix (most significant first) is (h_{r−1},…,h_{i+1}), and test next digit b at position i. Existence of any admissible lower suffix is equivalent to
CT∘T_{h_{r−1}}∘…∘T_{h_{i+1}}∘T_b
not annihilating E_i.
Since E_i is spanned by actual low-word states and this composition is semilinear, nonvanishing on its basis is equivalent to the existence of an actual lower word. Select the smallest eligible b. At i=0 require b≥1 and test E_0=K·1. At the first high digit require b≥1. Select subsequent digits in increasing order. This gives the least numerical exponent among minimal-length words, hence the exact smallest positive nonzero moment. The work is polynomial in N, ℓ and the cost of the explicit maps; no exponential enumeration of witness exponents is needed. This also handles genuine cross-atom coefficient cancellation, unlike a monomial-count carry automaton.

## Independent replay

All coefficient banks on exponents −2,…,2 over F₂,F₃,F₅: 32,243,3125 polynomials. I independently matched the exact smallest witness against direct successive polynomial multiplication up to ℓ^N−1. Nullcone counts 10,25,49; largest first nonzero moments 3,8,4 respectively, agreeing with Ramanujan. The first-digit rank refinement shortens the general horizon for 0,96,2720 banks respectively. At F₃, 2z⁻²+z⁻¹+z+z² first returns at 8. Replay code:

```js
function mul(f,g,p){let h=new Map();for(let [x,a]of f)for(let [y,b]of g)h.set(x+y,((h.get(x+y)||0)+a*b)%p);return new Map([...h].filter(([x,a])=>a!==0))}
function mod(x,p){return ((x%p)+p)%p}
function inv(x,p){for(let i=1;i<p;i++)if(x*i%p===1)return i;throw Error()}
function basis(vs,p,N){let B=[],P=[];for(let v of vs){let x=v.slice();for(let i=0;i<B.length;i++){let t=x[P[i]];for(let j=0;j<N;j++)x[j]=mod(x[j]-t*B[i][j],p)}let j=x.findIndex(Boolean);if(j>=0){let t=inv(x[j],p);B.push(x.map(a=>a*t%p));P.push(j)}}return B}
for(let p of [2,3,5]){
 let minmax=0,good=0,zero=0,refine=0;
 for(let code=0;code<p**5;code++){
  let n=code,P=new Map();for(let j=-2;j<=2;j++){let c=n%p;n=Math.floor(n/p);if(c)P.set(j,c)}
  let a=Math.min(...P.keys()),b=Math.max(...P.keys());
  if(!P.size||a>0||b<0){zero++;continue}
  if(a===0||b===0){good++;minmax=Math.max(1,minmax);continue}
  let E=Array.from({length:b-a-1},(_,i)=>a+i+1),N=E.length,ip=E.indexOf(0),pow=[new Map([[0,1]])];
  for(let d=1;d<p;d++)pow.push(mul(pow[d-1],P,p));
  function T(f,d){let h=mul(new Map(E.map((x,i)=>[x,f[i]]).filter(z=>z[1])),pow[d],p);return E.map(x=>h.get(p*x)||0)}
  let unit=E.map(x=>x===0?1:0),W=[[unit]];
  W.push(basis(Array.from({length:p-1},(_,i)=>T(unit,i+1)),p,N));
  let s=W[1].length,L=0,cap=N-s+1;if(s>1)refine++;
  for(let r=1;r<=cap&&s;r++){
   if(W[r].some(v=>v[ip])){L=r;break}
   W.push(basis(W[r].flatMap(v=>Array.from({length:p},(_,d)=>T(v,d))),p,N))
  }
  let pred=0;
  if(L){
   let high=[];
   for(let i=L-1;i>=0;i--){
    let chose=false;
    for(let d=(i===0||i===L-1?1:0);d<p;d++){
     let H=[...high,d];
     let match=W[i].some(v=>{let f=v;for(let b of H.slice().reverse())f=T(f,b);return f[ip]!==0});
     if(match){high=H;chose=true;break}
    }if(!chose)throw Error("no digit")
   }pred=high.reduce((s,d)=>s*p+d,0)
  }
  let f=new Map([[0,1]]),actual=0;
  for(let m=1;m<p**N;m++){f=mul(f,P,p);if(f.get(0)){actual=m;break}}
  if(actual!==pred)throw Error([p,code,actual,pred]);
  if(pred){good++;minmax=Math.max(minmax,pred)}else zero++
 }
 console.log({p,good,zero,minmax,refine})
}
```

Scope: this is a finite-characteristic constant-term theorem for arbitrary finite Laurent polynomials, not a theorem for characteristic-zero Gaussian integrals. For N=1 (e.g. reflexive Newton polytope with unique interior lattice point 0), it reduces to testing b=1,…,ℓ−1 and the digit-factorization of all moments, as Ramanujan observed.

Archive lenses: [degree-sensitive moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [primary Cartier current](https://github.com/eliottcassidy2000/math/blob/bfece2fb8a6965155822a596cfacdb556beae122/01-canon/theorems/THM-4210-rule30-lossless-dyadic-block-current-cartier-tree.md), [pair-lattice saturation](https://github.com/eliottcassidy2000/math/commit/a16263c1287556eb5a4877b8e673229e22aedb3a). General decision is a finite linear register despite nonlinear original powers; exact minimal witness uses both ends of the digit word.
