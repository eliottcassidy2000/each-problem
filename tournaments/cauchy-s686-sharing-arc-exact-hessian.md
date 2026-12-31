# S686 — exact sharing-arc Hessian lower bound and two-rail/broken-seam ledger

Source [S686](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69070-L69075): adjacent arc interactions empirically never cancel. Here is an all-order proof and an exact stronger named formula.

Let T be a tournament, e=uv, g=vw distinct edges sharing v. Let H count directed Hamilton paths and M=H(T)−H(T^e)−H(T^g)+H(T^{eg}). Set U=V(T) minus {u,v,w}, with H(empty)=1. Then

    |M| = 2 H(T[U]) + A + B ≥ 2 H(T[U]) ≥ 2.

The nonnegative integers A and B are explicit below.

Every path using neither or only one of the physical edges cancels in the four-term difference. A Hamilton path using both must contain the consecutive triple u,v,w or w,v,u. These two orders require simultaneous opposite settings of the two arc switches, so their signs in the mixed difference AGREE. Thus |M| is the sum of the two directed two-port block quotient path counts (with the internal triple arcs treated as forced). This is the exact derivative mechanism of [S682](https://github.com/eliottcassidy2000/each-problem/commit/8976ebfc3bf78453191a3d426f67ef2b6c363630), not an odd-cycle support approximation.

For any ordered list x_1,...,x_r of U, let a_i=1{x_i→u}, b_i=1{x_i→w}. If it is an actual Hamilton path, the number of insertions of the two triple orientations (including at the ends) is precisely

    (1−b_1)+a_r+Σ_i a_i(1−b_(i+1))
    +(1−a_1)+b_r+Σ_i b_i(1−a_(i+1))
    = 2 + Σ_i [(1−a_i)b_(i+1)+(1−b_i)a_(i+1)].

The telescoping equality follows by following the two alternating binary rails a_1,b_2,a_3,... and b_1,a_2,b_3,...: (1−first)+last+descents = 1+ascents. Define A as the sum of the two-rail ascent counts on all actual Hamilton paths of U.

There is also a **broken-seam contribution**, which cannot be discarded: deleting the triple from a Hamilton path can leave an ordering of U with one backward consecutive edge x_i←x_(i+1). Conversely such an ordering, if all other consecutive edges are forward, admits the triple exactly at that one seam. It has a_i(1−b_(i+1))+b_i(1−a_(i+1)) valid choices. Define B to be the sum of these numbers over all orderings with exactly one backward seam. No ordering with two or more backwards seams can contribute. This proves the exact formula, including r=0 where the two triple paths contribute 2, and r=1 where A=B=0.

The formula determines both the noncancellation and its size: equality in the lower bound occurs iff every actual outsider Hamilton path has zero cross ascent and every one-backward-seam ordering has zero permitted bridge. The total A+B is even by Rédei parity, another condition not visible from orientation-free support alone.

## Independent exact census

Using direct subset Hamilton-path DP on all four arc orientations, and separately enumerating every outsider ordering with at most one backward seam, checked all 33,864 labeled tournaments n=3..6 at the named pair 01,12 (symmetry covers other sharing pairs). No disagreements:
    
    n=3, 8 boards: |M|=2:8
    n=4, 64 boards: |M|=2:64
    n=5, 1024 boards: 2:576, 4:384, 6:64
    n=6, 32768 boards: 2:5376, 4:8448, 6:5632, 8:7680, 10:5376, 12:256

The first test deliberately omitting B failed at n=5: in the lex-upper-triangle board mask 8, H,H^e,H^g,H^{eg}=9,5,9,9, so |M|=4; 2H(U)+A gives 3. The broken seam adds exactly one. This is why actual outsider Hamilton paths alone are not a complete transport register.

This theorem sharpens the sharing-arc branch of the archived arc interaction graph, but does not establish that its realized disjoint-arc cancellations are orientation-free. Those four quotient charts have opposite mixed signs and can cancel.

Replay (JS):
```js
function hp(n,a,mask){
 if(!mask)return 1;
 let memo=new Map();
 function f(v,S){if(!S)return 1;let key=S*n+v;if(memo.has(key))return memo.get(key);
  let b=a[v]&S,r=0;while(b){let q=b&-b;b-=q;r+=f(Math.log2(q),S^q)}memo.set(key,r);return r}
 let s=0;for(let v=0;v<n;v++)if(mask>>v&1)s+=f(v,mask^1<<v);return s
}
for(let n=3;n<=6;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let hist={};
 for(let m=0;m<2**E.length;m++){
  let a=Array(n).fill(0);E.forEach(([i,j],k)=>{if(m>>k&1)a[i]|=1<<j;else a[j]|=1<<i});
  let full=(1<<n)-1;const flip=(i,j)=>{a[i]^=1<<j;a[j]^=1<<i};
  let h=hp(n,a,full);flip(0,1);let he=hp(n,a,full);flip(1,2);let heg=hp(n,a,full);flip(0,1);let hg=hp(n,a,full);flip(1,2);
  let sum=0;
  function f(v,S,ac,broken){if(!S){sum+=broken?ac:2+ac;return}
   for(let bits=S;bits;bits&=bits-1){let q=bits&-bits,w=Math.log2(q);
    if(a[v]&q){let z=Number(!(a[v]&1)&&Boolean(a[w]&4))+Number(!(a[v]&4)&&Boolean(a[w]&1));f(w,S^q,broken?ac:ac+z,broken)}
    else if(!broken){let z=Number(Boolean(a[v]&1)&&!(a[w]&4))+Number(Boolean(a[v]&4)&&!(a[w]&1));f(w,S^q,z,true)}
   }
  }
  let out=full&~7;if(!out)sum=2;else for(let v=3;v<n;v++)f(v,out^1<<v,0,false);
  if(Math.abs(h-he-hg+heg)!==sum)throw Error([n,m,h,he,hg,heg,sum]);hist[sum]=(hist[sum]||0)+1;
 }
 console.log(n,hist);
}
```
