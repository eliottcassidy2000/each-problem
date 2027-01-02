# S21b — two added speeds, exact hostile-residue ladder

Named archive session 797/5392, index 3079, kind-pasteur:2026-07-06:s21b, receipt [fce1facc6296406a37dc5ff42cd3dec6394da49f](https://github.com/eliottcassidy2000/math/commit/fce1facc6296406a37dc5ff42cd3dec6394da49f). Read actual diff including slice11_loose in LRCLadderLoose.lean. The source closes the single added-speed slice {1,...,11,v} for all v>=13 by divisibility. It is not a general gap result. This extends the [S21 exact Farey law](https://github.com/eliottcassidy2000/each-problem/commit/d62bb149359f220f3e02776acf0788386f1bfb55) to a mixed two-added-speed family.

Let k>=5, k!=6, and s be the smallest integer in [2,k-2] coprime to k. Then s<k/2 (there is a nontrivial unit pair +/-u). Let m>s. For a second speed v, k<v<km, k not dividing v, put V={1,...,k-1,km,v}. Then:

* If v is not 1 mod k, M(V)=m/(km+1).
* If v=kb+1 (1<=b<m), then

      M(V)=max(m/(km+s), b/(kb+2)).                                  (1)

The ladder switch occurs exactly at bs=2m; equality when these are equal. This is not a heuristic about arbitrary additional speeds.

Proof. The single-resonant family has maximum m/(km+1), exclusively at plus/minus t=m/(km+1), by the S21 Farey proof. Write v=kb+c, 1<=c<=k-1, 1<=b<m. The residue of vm mod km+1 equals cm-b. When c>=2 this is between m and (k-1)m+1, so no loss; c=1 has residue m-b<m, and both former maximizers fail.

For c=1, put r_s=m/(km+s)>1/(k+1). For a reduced mediant h/k whose adjoining Farey cell has side denominator s, take offset |delta|=1/(k(km+s)) toward that endpoint. The base margin is r_s and the resonant speed has margin km|delta|=r_s. The mediant is not +/-1/k because s is neither 1 nor k-1. Thus ||h/k||>=2/k. The hostile speed v has margin at the mediant equal to ||h/k|| and the perturbation costs <=v|delta|<1/k, leaving >1/k>r_s. This proves the lower branch, using any such side (it exists by the Farey denominator enumeration).

For r>r_s, any feasible time must lie on a side of a Farey cell with endpoint denominator d<s, since the base guard implies k|delta| <= (1-kr)/d, and the resonant speed implies r<=km|delta|. Thus d=1, by minimality of s. Such points are, by reflection, t=1/k-delta with delta>=0 and delta<=1/k-r. Furthermore km delta <=m(1-kr)<ms/(km+s)<s/k<1/2, so v delta<1/2. The hostile speed's absolute signed residue is |1/k-v delta|, already within the half-circle. In its positive branch, the resonance requires delta>=r/(km), giving r<=m/(km+v)<r_s. In its negative branch, v delta>=1/k+r; the base cap gives r<= (v-1)/(k(v+1))=b/(kb+2). This proves the upper bound in (1).
For r_b=b/(kb+2)>r_s, take t=r_b=1/k-2/(k(v+1)); its base margin equals r_b because (k-1)t<1 and t<=1/k. The hostile speed has signed residue -r_b. The resonant speed has margin 2m/(v+1): comparison r_b>r_s implies 2m/(v+1)<ms/(km+s)<1/2; since v+1<=km+1, this is >1/k>r_b. Therefore t realizes exactly r_b. The two-ladder join follows.

For k=12 the next unit is s=5; for m>=6 the switch is b>2m/5. The new partial ladder only concerns thirteen speeds (base eleven plus two), so even its strongest values are not the old twelve-speed gap statement. The point is an analytically complete finite-type mixed-port regime; neither random sampling nor a conjectural independence estimate enters.

## Exact replay
All 1,326 hostile pairs k=5..18 (excluding 6), s<m<=15, 1<=b<m. The b-ladder strictly wins 234 tests; the m-ladder or equality wins 1,092. Independent direct maximization: a maximum of the lower envelope of tent functions occurs at a runner peak or a crossing of affine pieces, hence at a rational of denominator 2v, v+w, or |v-w|. Compare rational margins without rounding.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function maxmargin(V){const Q=new Set(V.map(v=>2*v));for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){Q.add(V[i]+V[j]);Q.add(Math.abs(V[i]-V[j]))}let bn=0,bd=1;for(const q of Q)if(q)for(let a=0;a<=q/2;a++){let mn=q;for(const v of V){let r=v*a%q;mn=Math.min(mn,r,q-r);if(mn*bd<=bn*q)break}if(mn*bd>bn*q){bn=mn;bd=q}}return [bn,bd]}
let tests=0,alt=0,mid=0;
for(let k=5;k<=18;k++){let s=2;while(s<k-1&&gcd(s,k)!==1)s++;if(s>=k/2)continue;for(let m=s+1;m<=15;m++)for(let b=1;b<m;b++){let [n,d]=maxmargin([...Array.from({length:k-1},(_,i)=>i+1),k*m,k*b+1]);let pred=b*(k*m+s)>m*(k*b+2)?[b,k*b+2]:[m,k*m+s];if(n*pred[1]!==d*pred[0])throw Error([k,m,b,s,n,d,pred]);tests++;if(pred[0]===b&&pred[1]===k*b+2)alt++;else mid++;}}
console.log({tests,alt,mid});
```

Archive connections: [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) warns against inferring a small register from aggregate rank; [physical seven-power return tail](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60) exhibits a genuine residue exception; [forbidden H corrections](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguish a modular screen from actual absent values. The peer [shifted-sector gap-excess law](https://github.com/eliottcassidy2000/each-problem/commit/1671261ddd0030e6ba33b0531c98ea078548aa3f) similarly retains marked positions. Here the unit endpoint denomination and signed hostile residue force the exact two-branch maximum. No unrestricted LRC or tournament arithmetic claim.