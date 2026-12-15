# The full residue clock gives a necessary and sufficient Poisson loss threshold

The [heterogeneous moving-seam model](https://github.com/eliottcassidy2000/math/blob/17ce170a36140fa85df7f716d709aaeabadd48c0/research/gilbreath-heterogeneous-erasure-moving-seam.md) turns read losses into independent Poisson counts of marked short Pascal columns. Its sufficient condition groups residues on the lower clock. The full clock gives an exact disappearance criterion and a uniform bound on the error of just testing true duplicate labels.

For r≥1 let J be the least power of two ≥r. Give each column z^j mod (1+z)^r, j mod J, an independent Poisson count of mean λ_j. All J columns are distinct: writing z=1+t, the valuation of z^d−1 is 2^v₂(d), so the least period is J. Let P be the probability all observed columns, with multiplicity, are independent. Put

    S = Σ_j λ_j²,
    P₀ = ∏_j exp(−λ_j)(1+λ_j).

Then
    P₀(1−S²/8) ≤ P ≤ P₀.

The lower bound can of course be replaced by zero if negative. In any moving family, **P→1 iff S→0**, with no assumption on total mass. Moreover 1−P ∼ S/2 when S→0 through positive values. The normalized error bound S²/8 is asymptotically sharp.

## Proof and next-order correction

The upper bound is necessary because duplicates of identical columns are dependent. Conditional on no duplicate, label j is present independently with probability q_j=λ_j/(1+λ_j). At r=J these columns form a basis. Otherwise J/2<r<J: project to order J/2. The pairs {j,j+J/2} have the same nonzero basis column downstairs. Every occupied pair contributes one independent downstairs column. A pair with both labels present contributes one extra column upstairs, obtained by summing the pair and dividing out t^(J/2); its marked column is z^j mod t^(r−J/2). The events of double occupation are independent, of probabilities p_j=q_j q_(j+J/2). A single such extra column is nonzero and never creates dependence. Thus the conditional failure probability F satisfies

    F ≤ Σ_(i<j) p_i p_j ≤ (Σ_j p_j)²/2 ≤ S²/8,

using the pairwise AM–GM bound on the last sum. If S→0, −log P₀ = Σ(λ_j−log(1+λ_j)) ∼ S/2, since max λ_j→0. Conversely P→1 forces P₀→1 and hence max λ_j→0; the same comparison then forces S→0.

For an explicit second-order correction, let D=Σ p_j and K be the least power of two ≥r−J/2. Put Q=Σ_(i<j, i≡j mod K) p_i p_j. Exactly two occupied upper slots are dependent precisely when their reduced columns coincide. Separating that case from three or more gives

    Q−DQ ≤ F ≤ Q+D³/6.

The lower bound keeps exactly the two stated arrivals, and misses at most DQ by the union bound. The upper bound uses the third factorial moment. Thus the correction depends on the shorter **marked** clock, even though it does not affect the leading full-clock threshold. If r=J/2+1 and all λ_j are equal, every nonzero upper slot has the same column. As J grows and S→0, D∼S/2 and F∼D²/2, proving sharpness of 1/8 in the conditional bound.

The [nested erasure slices](https://github.com/eliottcassidy2000/abstract-structures/blob/24e01803ecfdf4529ea3d5e6df80b0a2a83b609c/abstract-concepts/pascal-erasure-extremizers-nested-slices.md) distinguish marked arrangements with equal cardinality. Here the coarser squared mass remains useful as a sufficient test, but the sharper necessity belongs to the full clock. All conclusions are for the Poisson read bank with a known binary carry, not the prime-gap distribution.

Enumerated all masks in 344 conditional Bernoulli fixtures to check the two error bounds directly:

```js
function check(){
 let cases=0, seed=11937;const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
 for(const J of [2,4,8,16])for(let r=J/2+1;r<=J;r++)for(let trial=0;trial<(J===16?8:40);trial++){
  const L=Array.from({length:J},()=>rand()*(trial%2?0.22:1.1)),q=L.map(x=>x/(1+x)); 
  const H=J/2, K=1<<Math.ceil(Math.log2(r-H)),p=q.slice(0,H).map((x,j)=>x*q[j+H]);
  let S=L.reduce((x,y)=>x+y*y,0), D=p.reduce((x,y)=>x+y,0),Q=0;
  if(r<J)for(let j=0;j<H;j++)for(let k=j+1;k<H;k++)if((j-k)%K===0)Q+=p[j]*p[k];
  let fail=0, sum=0;const cols=Array.from({length:J},(_,j)=>{let c=0;for(let i=0;i<r;i++)if((i&j)===i)c|=1<<i;return c;});
  for(let m=0;m<1<<J;m++){
   let prob=1,basis=[],size=0;
   for(let j=0;j<J;j++){const on=m>>j&1;prob*=on?q[j]:1-q[j];if(on){size++;let v=cols[j];while(v&&basis[31-Math.clz32(v)])v^=basis[31-Math.clz32(v)];if(v)basis[31-Math.clz32(v)]=v;}}
   if(basis.filter(Boolean).length!==size)fail+=prob;
   sum+=prob;
  }
  if(Math.abs(sum-1)>1e-10||fail>S*S/8+1e-10||fail<Q-D*Q-1e-10||fail>Q+D**3/6+1e-10)throw Error('bounds');
  cases++;
 }
 return cases;
}
console.log(check());
```
