# Arithmetic winding-cycle compiler: local triangles plus a global CRT seam

[S384](https://github.com/eliottcassidy2000/math/commit/7332e069e631c5e21c11c657ad76861df8d32f0a) proved endpoint-protection cycle necessity and exhibited abstract circular-arc covers that do not meet the arithmetic constraints. The later [pair-sum denominator bound](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-1002-pair-sum-denominator-bound-and-the-bounded-gap-case.md) identifies pair-local constraints. We give an exact winding-support gluing test and a hostile example that passes both all adjacent tests and total winding.

## The local triangle law

At threshold 1/n, the unsafe interval of speed u centered at c=j/u has halfwidth 1/(nu). In a forward chain of proper arcs with strictly advancing starts AND ends, let u,v be successive speeds and let delta be the positive difference of their lifted centers. The arcs overlap strictly without either containing the other iff

    |1/u-1/v| / n < delta < (1/u+1/v)/n.

Writing g=gcd(u,v), U=u/g, V=v/g, the center lattice gives delta=k/lcm(u,v), where k is a positive integer. Consequently the exact permitted step labels are

    |U-V| < n k < U+V.

These are literally strict triangle inequalities for (U,V,nk). In particular U+V>n is necessary for nonnested strict overlap. For each allowed k the pair of named centers has exactly g realizations mod 1: solve u c and v(c+delta) integral, by CRT. This local count is not independently multiplicative around a chain.

For a full open cover the finite set of maximal noncontained intervals suffices. Lifting the maximal arcs orders their centers and left/right endpoints together; consecutive such arcs overlap strictly (otherwise a gap is uncovered). Exact duplicate arcs may be reduced to one. Thus they furnish a winding-one chain of the indicated kind. Conversely any such chain going around the circle once covers it by open arcs. We use n>=3 so each proper arc has length <1; the winding-one chain rule is valid for general finite speed banks at that threshold.

## Global lift criterion

Fix a cyclic word of R speeds u_0,...,u_(R-1), including repetitions of a speed on different centers. Choose positive k_i satisfying the triangle law for each adjacent pair, including the final pair returning to u_0. Put delta_i=k_i/lcm(u_i,u_(i+1)), and S_0=0, S_i=sum_{j<i} delta_j. Suppose S_R=1.

The word realizes a genuine winding cover if and only if

    lcm(u_i,u_j) * (S_j-S_i) is integral   for EVERY 0<=i<j<R.

When realizable, exactly gcd(u_0,...,u_(R-1)) initial centers c_0 mod 1 produce it. Indeed all marks require c_0+S_i to belong to the finite subgroup (1/u_i) Z/Z. Choose M=lcm(all speeds). The partial sums have integral M-coordinates. Write c_0=x/M. Then the requirements become

    x = -M S_i  (mod M/u_i).

The generalized CRT gives the stated pairwise congruences because gcd(M/u_i,M/u_j)=M/lcm(u_i,u_j). If consistent the solutions modulo M form one class modulo lcm(M/u_i)=M/gcd(all speeds). Thus the exact count follows. The pairwise checks are on all named sites, not just the adjacent chart joins. One can equivalently merge the CRT congruences in a sequential scan.

## A winding-one hostile word

Take n=3, the ordered speeds (5,8,5,8,3,2,3,2), and steps (2,3,2,3,1,1,1,2). Every local triangle test passes. With M=120 the partial sums are (0,6,15,21,36,56,76,96,120)/120, so winding is exactly one. Yet the first and third centers both have speed 5, with offset 15/120=1/8, which is not a multiple of 1/5. Hence no starting center exists. This is a hostile word in an abstract speed-bank cover system, not an LRC3 counterexample.

In contrast n=3, speeds (1,6,7,4,5,6), steps (2,4,2,2,2,2), partial sums (0,140,180,210,252,280,420)/420, is consistent and has exactly one start mod 1. It realizes a cover for a five-speed bank at a threshold meant for two moving runners; no contradiction to LRC.

## Exact independent controls

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function lcm(a,b){return a/gcd(a,b)*b}
let seed=7;function R(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
let tests=0,good=0,winding=0,hostilewind=null,example=null;
for(let t=0;t<200000;t++){
  let n=3+R(4),len=3+R(6),V=Array.from({length:len},()=>1+R(10)),M=V.reduce(lcm,1),K=[];
  for(let i=0;i<len;i++){
    let a=V[i],b=V[(i+1)%len],g=gcd(a,b),A=a/g,B=b/g,
      lo=Math.floor(Math.abs(A-B)/n)+1,hi=Math.ceil((A+B)/n)-1;
    if(hi<lo)break;K.push(lo+R(hi-lo+1))
  }
  if(K.length!==len)continue;
  let S=[0];for(let i=0;i<len;i++)S.push(S[i]+K[i]*M/lcm(V[i],V[(i+1)%len]));
  let ok=true;for(let i=0;i<len;i++)for(let j=i+1;j<len;j++)
    if((S[j]-S[i])%(M/lcm(V[i],V[j])))ok=false;
  let count=0;for(let a=0;a<M;a+=M/V[0])
    if(V.every((d,i)=>(a+S[i])%(M/d)===0))count++;
  if(count!==(ok?V.reduce(gcd):0))throw Error("bad");
  tests++;if(ok)good++;
  if(S[len]===M){winding++;if(!ok&&!hostilewind)hostilewind={n,V,K,S,M};if(ok&&!example)example={n,V,K,S,M}}
}console.log({tests,good,winding,hostilewind,example})
```

40,742 locally viable words, 2,374 compatible marked registers, 36 winding-one words. All direct counts match the criterion (the tests include nonclosing chains to audit the same CRT rule). This separates local pair feasibility, winding and literal named gluing. The compiler does not prove that winding-one realizations are absent for n-1 moving runners; that is still the LRC obstacle.
