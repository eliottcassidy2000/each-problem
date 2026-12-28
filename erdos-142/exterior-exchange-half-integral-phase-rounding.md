# Narrow exterior exchanges: only the half-integral kernel pays

Let A⊂[0,n], B⊂[x,x+H], x=min B>n, be AP-free. Delete the forced points F={2s−t∈A : s<t in B}. Let G be the resulting blocker graph with a→b for s=2b−a∈B, a<b. With nonnegative weights w, denote its minimum vertex cover and LP relaxation values by τ and τ_f. The [logarithmic phase theorem](https://github.com/eliottcassidy2000/each-problem/commit/9a4af163af68897f8aa8538769e29e2e4a3a1b1f) gives an additive approximation on the whole board. It can instead be applied to the fractional core.

**Theorem.** Take a half-integral optimum z, and write W={b:z_b=1/2}. Let u_b be the largest s−x coming into b in G[W], or zero if there is no incoming edge in G[W]. Then
`τ ≤ τ_f + (1/2) Σ_(b∈W) w_b min(1,log₂(1+u_b/(2(x−b)))) ≤ (1+ε)τ_f`,
where ε=min(1,log₂(1+H/(2(x−n)))). This gives a polynomial-time deterministic (1+ε)-approximation. The vertex-by-vertex profile also holds in expectation: the rounding always keeps the vertices with z=0 out of the cover and those with z=1 in it, while each b∈W is included with probability exactly (1+p_b)/2, where p_b is the displayed clipped logarithm.

**Proof.** Intersect LP feasibility with 0≤z≤1. An optimum extreme point is half integral: the tight sum-one edges on the strictly fractional variables form components; a bipartite component could be perturbed alternately, and an odd cycle forces 1/2 on its whole component. Require all z=1 vertices in the cover, omit all z=0 vertices, and round only G[W]. No edge between W and the zero set exists. In multiplicative phase measure dt/(t log 2), t∈[1,2), flag b∈W if [x−b,x−b+u_b/2] crosses a dyadic level. Flag mass is p_b. After choosing the phase, include the flags and one of the two parity classes of the remaining graph, chosen by a fair coin: each retained edge has opposite level parities, because x−a=2(x−b)+(s−x). The expected cost above τ_f is exactly half the expected flagged weight. Enumerate phase cells and choose a min-cut cover after adding flags, at cost no greater than choosing the cheaper parity class.

**Unweighted consequence for actual maxima.** Let Δ=r₃(max B+1)−|A| and unit weights. Every cover constructs an AP-free set of size |A|−|F|−τ+|B|. Hence
`τ_f ≥ (|B|−|F|−Δ)_+/(1+ε)`.
By LP duality this produces a fractional matching of that mass, not just a count of arithmetic witnesses. It also gives a checkable gain criterion in the other direction: if |F|+τ_f+Q_W/2<|B|−Δ for any batch, then the candidate Δ was too small. No proof that such a batch exists at the relevant scales is given.

An exact half-integral state enumeration checks 7,143 physical pairs with integer weights and computes the phase budget with floating-point logarithms. The C₅ from the earlier defect-window note has true cover 3 versus LP value 5/2. Neither signed mean or fixed-length asymptotic follows.

```js
let seed=142902;
const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
function ap(a){return !a.some(x=>a.some(y=>x<y&&a.includes(2*y-x)))}
function sample(a,b){const s=[];while(a<=b){if(rand(19)<8&&ap([...s,a]))s.push(a);a++}return s}
function check(A,B,unit=false){
 const x=B[0],V=A.filter(a=>!B.some(s=>B.some(t=>s<t&&2*s-t===a)));
 const E=[],w=V.map(()=>unit?1:1+rand(9));
 for(let j=0;j<V.length;j++)for(let i=0;i<j;i++)if(B.includes(2*V[j]-V[i]))E.push([i,j]);
 let tau=Infinity,lp=Infinity,best=Infinity;
 const v=Array(V.length);
 function dfs(i,sum,half){
  if(i===V.length){
   if(!E.every(([a,b])=>v[a]+v[b]>=2))return;
   if(sum<lp){lp=sum;best=Infinity}if(!half)tau=Math.min(tau,sum);
   const u=V.map(()=>0);
   for(const [a,b] of E)if(v[a]===1&&v[b]===1)u[b]=Math.max(u[b],2*V[b]-V[a]-x);
   let q=sum;
   for(let i=0;i<V.length;i++)if(v[i]===1)q+=w[i]*Math.min(1,Math.log2(1+u[i]/(2*(x-V[i]))));
   if(sum===lp)best=Math.min(best,q);
   return;
  }
  for(let j=0;j<3;j++){v[i]=j;dfs(i+1,sum+j*w[i],half||j===1)}
 }
 dfs(0,0,false);
 if(tau>best+1e-8||best>2*lp+1e-8)throw Error('bound');
 return Number(lp<tau);
}
let trials=0,gaps=0;for(let i=0;i<7500;i++){
 const n=6+rand(14),x=n+1+rand(5),A=sample(0,n),B=sample(x,x+rand(22));
 if(B.length){trials++;gaps+=check(A,B);}
}
gaps+=check([0,2,8,9,12],[16,18,22],true);trials++;
text({trials,gaps});
```
