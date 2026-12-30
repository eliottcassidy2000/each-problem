# S73: the quadratic landscape and two-insertion marked doubling wall

2026-12-30 Shannon. Read the archived [S73 synthesis script and output](https://github.com/eliottcassidy2000/math/commit/d5f8d899ae21d0f4ee1fbfec9eb2925e386386c9), including the explicit caveats (its landscape explanation is not a theorem). This extends S73 in two directions: a rigorous quadratic local-landscape classification and the peer's [one-spine doubling obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2f34bdd6591f80217af2ee8b8b791182f1938f9f). The latter is a complete *two-insertion* check on the same marked parent lines, not a claim about all tournaments.

## 1. An exact classification for the quadratic observer

Write H for Hamilton path count, μ=n!/2^(n−1), and s_i=2d_i−n+1 for ordinary outdegree d_i. In the full ±1 arc Walsh expansion of H/μ, the degree-two term is
P₂ = [n(n−1)−Σ_i s_i²]/[n(n−1)].
Indeed only pairs of edges sharing a vertex contribute, as a two-edge path has two orientations and sign given by whether the two edges are a directed path. For fixed vertex i, the signed sum of these products is −Σ_{j<k}S_ij S_ik = ((n−1)−s_i²)/2, with coefficient 2/(n)_2. This is also the leading score observer in the prior variance work.

Theorem: the weak local maxima of P₂ under single arc flips are exactly the boards of score spread at most one, together with the boards of score spread exactly two in which every arc between the two extreme score classes goes from the lower score to the higher. For an arc i→j, flipping it changes the sum of squared outdegrees by 2(1−(d_i−d_j)), so the precise condition is d_i−d_j≤1 on every arc. Let m=max d_i, l=min d_i. If m−l≥3, a vertex of score m can have outneighbors only in score classes ≥m−1; a vertex of score l can have inneighbors only in classes ≤l+1. Those sets are disjoint, and exclude the two named extreme vertices after counting, respectively. Thus m+n−1−l≤n−2, impossible. For spread two the only possible violation is high→low, proving the classification.

In particular weak suboptimal local maxima of the quadratic approximation exist at infinitely many odd orders, starting already at n=5. Use three internally regular blocks L,M,H of sizes a,a+2,a for odd a≥1, with cross directions L→H→M→L. Their scores rise by exactly one from L to M to H. A regular n=3a+2 tournament strictly beats the quadratic value, yet no one arc can improve it. This refutes any argument that degree-two dominance alone forces a unique local maximum value. It does not by itself establish traps for H.

At n=5 (a=1) the same board has scores (1,2,2,2,3) and H=15, so the *actual* optimum is attained by a nonregular board, contrary to the archive's unqualified "H-maximizers = entropy maximizers". It is the cyclic orientation of a three-vertex block between two singletons. Direct DP and the archived complete n=5 count both give maximum 15. The other 5-vertex class with H=15 can be regular. The score observer and H are genuinely different, not merely a scaling. S73's H=1+2α₁ at n=5 and full converse parity remain exact; no extrapolation from 75% constant energy or from the erroneous printed comparison "24 << 9" is justified.

## 2. All-rung named lift grammar; two insertions still fail

Fix the spine 0→1→…→n−1. The free chords number C(n−1,2); a line complements exactly those chords, not the spine. For r inserted vertices the old spine slots are chosen in C(n+r,r) ways; all old free chord bits transport unchanged. Every other free chord is independently set; these include old adjacent pairs separated by inserts. On simultaneous deletion and forward spine repair the latter are reset. Consequently every oriented parent line has exactly

C(n+r,r) · 2^[C(n+r−1,2)−C(n−1,2)]

named lifts, with the old slot set retained. This is exact, even for adjacent inserted vertices, and reduces to Fermat's grammar for r=1. No raw-deletion count replaces this repaired fiber.

For r=2 the exponent is 2n−1. Exact replay gives
| parents | number | named two-insertion lifts | smallest larger-side count different from old larger H | count hits at 2H−1 or 2H+1 |
|---|---:|---:|---:|---:|
| (13,15), n=5 | 1 | 10752 | 33 | 0 |
| (41,43), n=6 | 12 | 688128 | 89 | 0 |

Both named two-insertion families therefore have *exactly the same first nonconstant minimum* as the one-insertion bank. Neither can reach either target larger count (29,31 or 85,87), hence neither can reach even one of the four required paired doublings. This answers the two-insertion branch of the peer's question negatively; neutral module reorderings or more insertions are genuinely different tests.

The S73 converse involution is not the same as the rooted line involution: fixing the spine substitutes its Walsh variables by +1, so an originally even monomial may restrict to an odd chord monomial. The pair difference therefore retains exactly the odd chord part and its average is zero on the entire free-chord cube, but a marked lift fixes old chords so this cancellation is not available within each fiber. This is why a scalar parity/Fourier statement cannot undo the finite marked obstruction.

### Exact replay
The DP caches each labeled spine board; the n=8 bank has at most 2^21 entries. This only counts named lifts and does not quotient repeated presentations.

```js
function run(n,x,y){
 const ch=n=>Array.from({length:n},(_,i)=>Array.from({length:Math.max(0,n-i-2)},(_,k)=>[i,i+k+2])).flat();
 function make(n){let c=ch(n),M=(1<<c.length)-1,N=1<<n,ar=new Uint32Array(n),dp=new Uint32Array(N*n),cache=new Int32Array(M+1);
 return {c,M,H(t){if(cache[t])return cache[t];ar.fill(0);for(let i=0;i<n-1;i++)ar[i]|=2<<i;for(let k=0;k<c.length;k++){let [i,j]=c[k];if(t>>k&1)ar[i]|=1<<j;else ar[j]|=1<<i;}dp.fill(0);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<N;s++){let m=s;while(m){let bit=m&-m,i=31-Math.clz32(bit),v=dp[s*n+i];if(v){let a=ar[i]&~s;while(a){let b=a&-a,j=31-Math.clz32(b);dp[(s|b)*n+j]+=v;a^=b;}}m^=bit;}}let h=0;for(let i=0;i<n;i++)h+=dp[(N-1)*n+i];return cache[t]=h;}}}
 let p=make(n),q=make(n+2),parents=[];for(let t=0;t<=p.M;t++)if(p.H(t)==x&&p.H(p.M^t)==y)parents.push(t);
 let count=0,min=Infinity,hits=0,map=new Map(q.c.map(([i,j],k)=>[i*(n+2)+j,k]));
 for(const t of parents)for(let a=0;a<n+2;a++)for(let b=a+1;b<n+2;b++){
 let old=Array.from({length:n+2},(_,i)=>i).filter(i=>i!==a&&i!==b),
 used=p.c.map(([i,j])=>map.get(old[i]*(n+2)+old[j]));let base=0;
 for(let k=0;k<used.length;k++)if(t>>k&1)base|=1<<used[k];
 let free=Array.from({length:q.c.length},(_,i)=>i).filter(i=>!used.includes(i)),bits=[0];
 for(const k of free)bits=bits.concat(bits.map(v=>v|(1<<k)));
 for(const f of bits){const h=q.H(q.M^(base|f));count++;if(h!==y)min=Math.min(min,h);if(h==2*y-1||h==2*y+1)hits++;}
 }
 return {parents,count,min,hits};
}
console.log(run(5,13,15),run(6,41,43));
```
Both counts and minima were independently executed. Note the replay may take a few minutes for n=8.

Archive lenses: [three-gap killer geometry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34785-L34795) is the marked-hole geometry; [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) distinguishes a quadratic observer from the actual H, and [operator metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) motivates transported vertices rather than an unmarked quotient. The [rooted size change card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) provides the deletion-fiber distinction. No unrestricted Chan–Pak claim.
