# Five restricted tetrahedrals: exact complete-sum correction and uniform singular series

Let G(x)=36x³−x, the tetrahedral chart with shifted index 6x, and consider a sum of five copies. This is a major-arc/local result extending the [two-copy critical chart](https://github.com/eliottcassidy2000/each-problem/commit/14e4a5d60461c7386c51499ee74e3a01ca52abe0). It does not estimate incomplete cubic sums on the minor arcs.

Write S(q,a)=Σ_(x mod q) e(aG(x)/q) and A(q,N)=q^(−5)Σ_(gcd(a,q)=1) S(q,a)^5 e(−aN/q). Let H_j(N) count the five-copy solutions modulo p^j. Orthogonality gives A(p^j,N)=p^(−4j)H_j−p^(−4(j−1))H_(j−1). A is multiplicative by CRT.

**Exact higher-power law.** For p=2,3 the polynomial is a permutation on all p-power rings, since its difference is (x−y) times a unit; all A(p^j,N) vanish. For p≥5 and j≥2 they vanish if 3 is a nonsquare. Otherwise choose a p-adic root ρ of 108ρ²=1, put C=108ρ, χ the quadratic character, and Δ_l=(5−2l)G(ρ)−N for l=0,…,5.
* Even j: `A(p^j,N)=p^(−5j/2) Σ_l binom(5,l) c_(p^j)(Δ_l)`, where the Ramanujan sum is p^j−p^(j−1) when p^j|Δ_l, −p^(j−1) for valuation exactly j−1, and zero otherwise.
* Odd j≥3: `A(p^j,N)=p^(−(3j+1)/2) Σ_l binom(5,l) χ(−1)^(l+1) χ(C) χ(Δ_l/p^(j−1))`, only over l with p^(j−1)|Δ_l.

Split x by residue mod p; shifting by p^(j−1) cancels every noncritical residue. On each critical residue the earlier near-identity square-root coordinate gives G(±ρ+z)=G(±ρ)±Cw² with w∈p Z_p. The restricted quadratic Gauss sum at a primitive character is p times the full sum mod p^(j−2), i.e. p^(j/2) for even j, p^(j/2) ε_pχ(±aC) for odd j. Expand the fifth power by l, then sum a. In the odd case the twisted unit sum is zero unless p^(j−1)|Δ_l and otherwise p^(j−1)ε_p√p χ(Δ_l/p^(j−1)); use ε_p²=χ(−1). These computations also explain why localization cannot be replaced by an untargeted multiplicity.

Since G(ρ)²=1/243, a nonzero higher correction requires p^(j−1)|(243N²−d²) for some d∈{1,3,5}. For integer N these are nonzero integers. Thus only finitely many primes have any higher correction for fixed N, and each local list stops at its explicit valuation cap. This is not a bound on the number of prime-term corrections at j=1.

**Uniform series.** The local formula gives |S(p^j,a)|≤2p^(j/2) for j≥2; at j=1 use the [standard Weil additive character sum bound, e.g. Theorem 4 here](https://pmc.ncbi.nlm.nih.gov/articles/PMC10941333/). Consequently |A(q,N)|≤32^ω(q) q^(−3/2), and the absolute tail past Q is O_ε(Q^(−1/2+ε)), uniformly in N, by 32^ω(q)≪_ε q^ε. Every p≥5 has a smooth solution to the five-copy equation: keep one coordinate zero (G'(0)=−1) and use the fourfold sumset of G(F_p) for the others. Its size is p by Cauchy–Davenport and |G(F_p)|≥ceil(p/3). This gives local density ≥p^−4. Large p factors are 1+O(p^−3/2), so the Euler product is bounded above and bounded away from zero uniformly in N. The remaining analytic task is a genuinely minor-arc bound for the incomplete sum to beat the five-variable main scale P², and not another local density estimate.

Direct fivefold cyclic convolutions check all higher-power target differences for the listed primes and p^j≤2500: 19,104 exact checks, 636 nonzero corrections.

```js
const mod=(x,q)=>((x%q)+q)%q,G=x=>36*x*x*x-x;
function hist(q){
 const a=new Float64Array(q);for(let x=0;x<q;x++)a[mod(G(x),q)]++;
 let w=a;for(let k=1;k<5;k++){
  const z=new Float64Array(q);for(let i=0;i<q;i++)if(a[i])for(let j=0;j<q;j++)z[(i+j)%q]+=a[i]*w[j];w=z;
 }return w;
}
const bin=[1,5,10,10,5,1];let checks=0,nonzero=0;
for(const p of [2,3,5,7,11,13,17,19,23,29,31,37]){
 let old=hist(p);
 for(let j=2;p**j<=2500;j++){
  const q=p**j,w=hist(q),r=Array.from({length:q},(_,i)=>i).find(i=>mod(108*i*i-1,q)===0);
  const sq=new Set(Array.from({length:p-1},(_,i)=>mod((i+1)**2,p)));
  const ch=x=>mod(x,p)===0?0:sq.has(mod(x,p))?1:-1;
  for(let n=0;n<q;n++){
   let pred=0;
   if(p>=5&&r!==undefined)for(let l=0;l<=5;l++){
    const d=mod((5-2*l)*G(r)-n,q);
    if(d%(q/p)!==0)continue;
    if(j%2===0)pred+=bin[l]*p**(3*j/2)*(d===0?q-q/p:-q/p);
    else pred+=bin[l]*p**((5*j-1)/2)*ch(-1)**(l+1)*ch(108*r)*ch(d/(q/p));
   }
   if(w[n]-p**4*old[n%(q/p)]!==pred)throw Error([p,j,n,pred,w[n]-p**4*old[n%(q/p)]]);
   checks++;nonzero+=Number(pred!==0);
  }
  old=w;
 }
}
text({checks,nonzero});
```
