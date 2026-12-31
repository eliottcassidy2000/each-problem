# S708: full prime-power homometry census, with two independent compilers

Source: [S708 reflection](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/signed-lrc-collision-count-is-a-subgroup-lattice-and-the-visibility-law-s708.md). It specifically asks for an unconditional structured count at 81. We resolve all odd prime powers and confirm the order-layer claim in that lane only. Contributions: Littlewood derived and independently reviewed the simultaneous-sums DP; Ramanujan independently derived the sharper conditional-variance graph and partition compiler; Littlewood reproduced the latter with independent integer code. Prior [prime-cube theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/d5385a993c70fca0cfe5186a615f5558ff43cc30).

## Spectral setup and theorem

On Z/q^a, q odd prime, f is a skew sign function as in the preceding theorem; f(0)=0, elsewhere f=±1 and f(−x)=−f(x). Every nontrivial Fourier coefficient is nonzero by reduction mod 2, and a homometry partner has an independent sign per exact conductor q^j (not per frequency), j=1,...,a. Gauge out global negation by keeping the last sign +. The q-ary coset tree partitions residues by mod q^j at depth j, with leaf depth a. Let μ_f(B) be the average on a node B; the conductor q^j projection equals the difference of conditional expectations at depths j,j−1 (martingale detail). This is a literal identity by geometric sums.

### Compiler 1: simultaneous sum constraints

Take any subset S of the 2^(a−1)−1 nontrivial candidate masks. At a noncentral parent of depth j, write x for f's sum, y_l for the sum for partner l∈S. For a child of fsum z the partner sum MUST be
    y'_l = s_l(j+1) z + (y_l − s_l(j+1)x)/q,
where s_l is the spectral sign. This follows by multiplying the conditional mean equation by the child size. With child size q^(a−j−1), enumerate its possible integer odd sums z; reject nonintegral/out-of-range/even candidate sums. At depth a all sums must be ±1. Count recursively, summing over ordered q choices summing to x and multiplying the child counts. This can be done by q-fold convolution in z.

For the central chain, x=y_l=0, and one child is central while (q−1)/2 opposite pairs of noncentral children are forced negatives. Each pair contributes the sum over z of the noncentral child counts with partner sums s_l(j+1)z. Multiply these contributions along the central chain. Central leaf zero is automatic. The raw count divided by 2 gives the gauge count for simultaneous validity of S, since global negation acts freely.

Let B_r be the sum of these counts over subsets S of size r. If N_k is the number of signings with exactly k valid nontrivial masks, B_r=Σ_k binom(k,r) N_k. Invert triangularly; #classes of size k+1=N_k/(k+1) and D=Σ_k k N_k/(k+1). This argument needs no assumption that admissible masks form a group. It provides an exact independent verifier for any prime power (cost exponential in number of candidate masks, not a claim of polynomial time).

### Compiler 2: Ramanujan's band-constraint graph (stronger)

For any homometry partner, the conditional variance below every noncentral node is invariant. Indeed all deeper martingale detail functions remain orthogonal when restricted to a node of an earlier depth (each detail averages to zero on its own parent), and multiplying by independent band signs preserves their norms. The mean-square of the leaves in a noncentral node is exactly 1, in both f and its valid partner. Thus partner mean ν=σμ with σ=±1; μ never zero there because node size is odd. Central means are zero by skewness.

In a noncentral parent, the child equation ν_c=σ μ_p+s_l(μ_c−μ_p) forces σ_child=σ_parent: if opposite, one of σ_child−s_l and σ_parent−s_l vanishes and the other is nonzero, contradicting the nonzero mean on the other side. Further, either s_l=σ or μ_c=μ_p. A whole noncentral subtree born from the central chain at depth j has σ=s_j, propagated all the way to its leaves. This proves necessity of the archived order-block restriction: birth depth j is exactly the q-adic valuation j−1 of the leaf. Conversely, join levels j,l (j<l) whenever a subtree born at depth j has some nonzero depth-l detail. Any sign assignment constant on those graph components produces a valid partner by propagating the means; every leaf is just its original ±1 times its birth sign. The graph itself is unchanged by such a flip. Hence each class is a coset of a sign subspace, of size 2^(number of connected components−1) in gauge.

Count graphs whose component partition refines a proposed set partition π of the a depths. For each birth j, start F(z)=1+z, counting a leaf by positives; process depths l=a,...,j+1 from leaves to root. If j,l in same π block, replace F by F^q (arbitrary children). Otherwise replace F by Σ_r ([z^r]F)^q z^(qr) (all q child positive counts must be equal; same-size child nodes have identical means iff same positive count). Each birth j has (q−1)/2 opposite pairs of subtrees. Thus the total raw count equals the product over birth j of F(1)^((q−1)/2); divide by 2. This counts precisely those graphs refining π. Subtract counts of proper refinements in descending number-of-blocks order to obtain exact component partitions, then divide by 2^(#blocks−1). Bell(a) partitions, no enumeration of signings.

## Exact replay
Both independent implementations give q=3,a=4:
size 1: 549651313296
size 2: 52171308
size 4: 39492
size 8: 1
total deficiency 52289791.
The simultaneous-sums raw moments after gauge are [549755813888,104816576,474072,158248,280,168,56,8], using only 13812 memo states summed across all mask subsets. Both methods agree also at q=3,a=3 and q=5,a=3. The partition method yields q=3,a=5: D=6355246355444889377641082055; q=3,a=6: D=4575238142605355917570508484470029610423633671668049784898522030779805698177907673280665947097.

This proves the archive's conjectured structural statement for prime powers and answers the 81 request, not the general mixed-factor order-block conjecture, not arbitrary affine equivalence, and not the Lonely Runner Conjecture.

## Independent executable replays (JavaScript, exact BigInt counts)
```js
function hist(q,a){
const M=2**(a-1)-1, moments=Array(M+1).fill(0n);let states=0;
for(let subset=0;subset<2**M;subset++){
const masks=Array.from({length:M},(_,i)=>i+1).filter((x,i)=>subset>>i&1);
const sign=(m,j)=>j===a?1:(m>>(j-1)&1)?-1:1;
const memo=new Map();
function dfs(j,x,ys){
 const n=q**(a-j);
 if(Math.abs(x)>n||x%2===0||ys.some(y=>!Number.isInteger(y)||Math.abs(y)>n||y%2===0))return 0n;
 if(j===a)return 1n;
 const key=[j,x,...ys].join(",");if(memo.has(key))return memo.get(key);
 const c=n/q;const offs=ys.map((y,l)=>(y-sign(masks[l],j+1)*x)/q);
 if(offs.some(t=>!Number.isInteger(t))){memo.set(key,0n);return 0n}
 let w=new Map();for(let z=-c;z<=c;z+=2){let v=dfs(j+1,z,offs.map((t,l)=>t+sign(masks[l],j+1)*z));if(v)w.set(z,v)}
 let d=new Map([[0,1n]]);for(let i=0;i<q;i++){let next=new Map();for(let [s,k] of d)for(let [z,v] of w)next.set(s+z,(next.get(s+z)||0n)+k*v);d=next}
 const ans=d.get(x)||0n;memo.set(key,ans);return ans
}
 let raw=1n;for(let j=1;j<=a;j++){let c=q**(a-j),w=0n;for(let z=-c;z<=c;z+=2)w+=dfs(j,z,masks.map(m=>sign(m,j)*z));raw*=w**BigInt((q-1)/2)}
 moments[masks.length]+=raw/2n;states+=memo.size;
}
const C=(n,k)=>{let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v};
let counts=Array(M+1).fill(0n);for(let k=M;k>=0;k--){counts[k]=moments[k];for(let j=k+1;j<=M;j++)counts[k]-=C(j,k)*counts[j];if(counts[k]<0n||counts[k]%BigInt(k+1))throw Error("bad count")}
const h=Object.fromEntries(counts.map((v,k)=>[k+1,(v/BigInt(k+1)).toString()]).filter(([k,v])=>v!=="0"));
const def=counts.reduce((s,v,k)=>s+v*BigInt(k)/BigInt(k+1),0n);
return {q,a,h,def:String(def),moments:moments.map(String),states}
}

function graphHist(q,a){
function parts(i,p){if(i===a)return [p];let ans=[];let mx=Math.max(-1,...p);for(let k=0;k<=mx+1;k++)ans.push(...parts(i+1,[...p,k]));return ans}
function polyMul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function pow(a,q){let r=[1n];for(let i=0;i<q;i++)r=polyMul(r,a);return r}
function eq(a,q){let r=Array(q*(a.length-1)+1).fill(0n);for(let i=0;i<a.length;i++)r[q*i]=a[i]**BigInt(q);return r}
let pp=parts(0,[]).sort((p,r)=>Math.max(...r)-Math.max(...p)), exact=[],hist={},def=0n;
function refines(p,r){for(let i=0;i<a;i++)for(let j=0;j<i;j++)if(p[i]===p[j]&&r[i]!==r[j])return false;return true}
for(let p of pp){let raw=1n;for(let j=0;j<a;j++){let f=[1n,1n];for(let l=a-1;l>j;l--)f=p[l]===p[j]?pow(f,q):eq(f,q);raw*=f.reduce((x,y)=>x+y,0n)**BigInt((q-1)/2)}
let n=raw/2n;for(let [r,x] of exact)if(refines(r,p))n-=x;
if(n<0n)throw Error("negative");exact.push([p,n]);
let c=2n**BigInt(Math.max(...p));if(n%c)throw Error("not divisible");hist[c]=(hist[c]??0n)+n/c;def+=n-n/c}
return {q,a,partitions:pp.length,h:Object.fromEntries(Object.entries(hist).map(([k,v])=>[k,String(v)])),def:String(def)}
}

console.log(hist(3,4));console.log(graphHist(3,4));console.log(graphHist(3,5));
```
