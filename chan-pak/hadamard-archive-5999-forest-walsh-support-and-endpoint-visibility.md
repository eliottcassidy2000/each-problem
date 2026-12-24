# S5999 — all swept forests: exact Walsh support, first visible shell and endpoint repair

Source: [four-vertex signed stencil and rational cycle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/four_vertex_prime_stencil_and_signed_cycle_20261209/README.md). Previous [S5998 cyclic chart](https://github.com/eliottcassidy2000/each-problem/commit/541d13625d301aeccd4f2e5b184bcdddf2a85780); next source Fueter–Pólya cusp obstructions. Supporting [marked recovery dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/main/marked-fiber-reconstruction/hadamard-ternary-code-and-return-flag-atlas.md).

Use independent sign variables s_uv=±1 indicating u→v relative to u<v (s_vu=−s_uv). H is the Hamilton path count, E_ab the named-endpoint count. For any swept undirected graph F on all n vertices, take the top mixed difference in its edges, as a polynomial in the remaining sign variables. The source proves the single spanning three-edge corridor can disappear in H while surviving in E; here is the complete all-order forest classification.

## Theorems

1. **Exact global Walsh coefficients.** H has a nonzero coefficient at precisely the linear forests S whose connected components all have odd vertex order (isolates included). If |S|=k with c nontrivial components, its coefficient is ±2^c (n−k)!/2^(n−1), with sign given by the product of comparisons along one traversal of each component. This gives exact scalar degree 2 floor((n−1)/2).

2. **First nonzero exterior shell for a swept F.** If F is not a linear forest, its entire mixed response is zero. Otherwise let e,o be its numbers of even- and odd-order components (include isolates). If o=0 the scalar mixed response is identically zero even as every unswept arc varies. If o>0 its first nonzero exterior Walsh degree is exactly e.

   Write s for its isolated components and a=o−s for nontrivial odd components. The number of terms in that first shell is

       e! [z^e] (1−2z)^(−2a) ((1+(1−2z)^(-2))/2)^s.

   Each term corresponding to an assignment with b occupied isolated anchors has absolute mixed coefficient 2^(|F|−(n−1)+a+b) o!. The squared Euclidean coefficient mass of the first shell is exactly

       2^(2|F|−2(n−1)+2a) (o!)² e!
       × [z^e] (1−2z)^(-2a) (2(1−2z)^(-2)−1)^s.

3. **Endpoint rescue.** The entire named-endpoint response has its first nonzero exterior degree exactly max(0,e−2) for every linear forest on n≥2. In particular the matching/perfect even-component forest is completely invisible to H, but its endpoint tensor is not identically invisible. A single even spanning path has e=1 and zero scalar mixed difference; its antisymmetric pair of terminal entries survives at exterior degree zero. For n=2m and a perfect matching, H never sees the simultaneous m-edge derivative, while the endpoint tensor starts at exterior degree max(0,m−2). This separates intrinsic blind scalar modes from the finite delayed modes.

These statements concern polynomial response over all completions, not a guarantee that every fixed background attains the first-shell coefficient or a new Hamilton count construction for Chan–Pak.

## Proof of exact Walsh support

Expand H=2^{-(n−1)} Σ_{π∈S_n}∏_{i=1}^{n−1}(1+s_{π_iπ_(i+1)}). The coefficient for S only comes from Hamilton orderings containing S in their adjacency graph. Such an ordering exists iff S is a linear forest. Contract each component to a block. Each nontrivial block can be traversed in either direction independently; its signed contribution changes by (−1)^(number of edges). The signed sum factor is zero for even-order components, and ±2 for nontrivial odd-order ones. The remaining (n−k)! block permutations are free. This proves the formula without needing the odd-cycle packing identity or any unproved equality of marked cycle and path bijections.

For mixed difference sweeping F, every Walsh monomial containing F survives with factor 2^|F| and all other terms vanish. Thus visibility is equivalent to an extension S⊃F that is an all-odd linear forest. Contract F once. A new arc can only merge two different original blocks end-to-end; any group of blocks in S must contain an odd number of odd-order original blocks. No such group exists when o=0. When o>0, at most o output components are possible, hence at least e extra arcs; attain by attaching every even component to a single odd anchor. Equality in that counting bound means every output component contains exactly one odd anchor and any number of even blocks.

On a fixed named nontrivial odd anchor, m distinct even blocks can be linearly ordered around it in (m+1)! ways, with 2^m orientation choices (orient anchor canonically, eliminating global reversal). For an isolated anchor, the same count is divided by 2 when m>0, because reversing the whole path fixes the anchor without a selected direction. For m=0 both counts are 1. Divide by m!, form the two exponential generating series (1−2z)^(-2) and (1+(1−2z)^(-2))/2, then multiply across anchors and multiply by e!. The Fourier coefficient formula gives the listed magnitude because the completed S has exactly o blocks and a+b nontrivial ones. Squared coefficients carry the extra multiplicative factor 4 for each occupied isolated anchor, giving the second generating series. Distinct completed forests remain distinct Walsh variables and thus cannot cancel these shells.

## Named terminal proof

For E_ab, an ordering containing S must have a,b as endpoints of their own swept blocks (not internal). If a and b lie in one component, that component must span the board; its orientation is fixed, giving coefficient ±2^{-(n−1)}. Otherwise they lie in two different terminal blocks, whose orientations are forced (isolates have no orientation). The remaining block order is arbitrary, and only the unpinned blocks suffer orientation cancellation. Therefore the coefficient is nonzero exactly when every unpinned block has odd order. Its magnitude is (B−2)!·2^{c_free}/2^(n−1), where B is the total number of blocks and c_free counts nontrivial unpinned blocks. This is a literal marked endpoint statement, stronger than a scalar parity count.

For an extension of F there may now be at most two even-order output blocks, both pinned. Every odd-order output block still needs an odd anchor. Thus output component count ≤o+2 and the number of extra arcs ≥e−2. If e≥2 retain two even blocks and attach all other even blocks to one of them; if e≤1 retain the original forest and choose endpoints on the even block, if any, and another block. In the single-component case mark its two ends. This attains the bound, proving the theorem.

## Independent replay

For H computed directly by subset Hamilton DP on all labelled tournaments up to n=6 (33,867 masks including orders 1 and 2), perform the integer Walsh transform, compare every coefficient including its sign, enumerate all sub-forests of nonzero support and compare first visible degree and term count against the generating series. 33,867 coefficient checks and 33,867 shell checks passed. For named E_ab independently use a starting-vertex subset DP through n=5, Walsh transform each endpoint matrix entry, test all 26,704 coefficient magnitudes and 1,098 endpoint-shell counts. All passed. Here is a compact replay of the scalar checks; sign convention of the difference transform is reversed from s but all nonzero degrees are even.

```js
const pc=x=>x.toString(2).replace(/0/g,"").length,fac=n=>{let r=1;for(let i=2;i<=n;i++)r*=i;return r};
function shape(E,F,n){
 let adj=Array.from({length:n},()=>[]);for(let j=0;j<E.length;j++)if(F>>j&1){let[u,v]=E[j];adj[u].push(v);adj[v].push(u)}
 if(adj.some(a=>a.length>2))return null;
 let seen=0,e=0,o=0,s=0,c=0,sign=1;
 for(let i=0;i<n;i++)if(!(seen>>i&1)&&adj[i].length<=1){let v=i,p=-1,len=0;while(v!==undefined){seen|=1<<v;len++;let w=adj[v].find(x=>x!==p);if(w===undefined)break;if(v>w)sign=-sign;p=v;v=w}
  if(len%2)o++;else e++;if(len===1)s++;else c++;
 }if(seen!==(1<<n)-1)return null;return{e,o,s,c,sign};
}
let checks=0,shadow=0;
for(let n=1;n<=6;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let N=1<<E.length,H=new Float64Array(N);
 for(let t=0;t<N;t++){let A=Array(n).fill(0);for(let k=0;k<E.length;k++){let[u,v]=E[k];if(t>>k&1)A[u]|=1<<v;else A[v]|=1<<u}
  let dp=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
  for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if((m>>i&1)&&dp[m*n+i])for(let j=0;j<n;j++)if(!(m>>j&1)&&(A[i]>>j&1))dp[(m|1<<j)*n+j]+=dp[m*n+i];
  for(let i=0;i<n;i++)H[t]+=dp[((1<<n)-1)*n+i];
 }
 for(let i=1;i<N;i*=2)for(let j=0;j<N;j+=2*i)for(let k=0;k<i;k++){let u=H[j+k],v=H[j+k+i];H[j+k]=u+v;H[j+k+i]=u-v}
 let min=Array(N).fill(Infinity),ct=Array(N).fill(0);
 for(let F=0;F<N;F++){
  let s=shape(E,F,n),k=pc(F),expected=s&&s.e===0?s.sign*2**s.c*fac(n-k)*N/2**(n-1):0;
  if(H[F]!==expected)throw Error("Walsh");
  if(H[F])for(let J=F;;J=(J-1)&F){let d=k-pc(J);if(d<min[J]){min[J]=d;ct[J]=0}if(d===min[J])ct[J]++;if(!J)break}checks++;
 }
 for(let F=0;F<N;F++){let x=shape(E,F,n),d=x&&x.o?x.e:Infinity;
  if(min[F]!==d)throw Error("degree");
  if(d!==Infinity){let p=Array(d+1).fill(0);p[0]=1;for(let i=0;i<x.o;i++){let q=Array(d+1).fill(0);for(let a=0;a<=d;a++)for(let b=0;a+b<=d;b++)q[a+b]+=p[a]*(b===0?1:(b+1)*2**(b-(i<x.s?1:0)));p=q}if(p[d]*fac(d)!==ct[F])throw Error("count")}
  shadow++;
 }
}
console.log({checks,shadow}); // 33867,33867
```

## Bridges and limitations

The signed quartet 1,−5,7,−3 loses its scalar cubic because the spanning four-block is even order; the endpoint theorem repairs it without an outside vertex. The old rational cycle −7,5,−1 uses its own arithmetic affine-square transport, not this Walsh support. The p-adic charts of S5998 and guarded Ferrers S5996 retain actual free blocks, rather than using unmarked scalar dimensions. Gauss's S186 top-degree port forests and Cauchy's anti-cycle expectation mismatch reinforce keeping the physical orientation and endpoint bank. A next target is exact small-support realization of desired exterior coefficient levels using named strong extensions, in the spirit of the Chan–Pak prime selector. No general prime count coverage or Collatz claim.
