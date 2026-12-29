# Uniform last-root strip bound and square-root exact positive decoder

Transfer 584, index 5231, S200. The [root-weighted archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session200/root-weighted-height/PROOF.md) keeps the deletion sidecar d at every root injection. The [Carmichael-style fiber](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session200/carmichael-fibers/PROOF.md) asks about actual sources of a balanced parent G=D+2U. Extend the [bit-reversal strip theorem](https://github.com/eliottcassidy2000/each-problem/commit/166c61bb928ed7ea9295ac278c3627e0f8e7109b).

**Results.** The signed strip bound is uniform in the *entire seed profile*, including arbitrarily large deletion sidecar d. For a specified actual seed, the positive balanced scalar G has a deterministic exact decoder listing all retained-root suffixes of height N in O(sqrt(N/d) polylog N) bit operations (for seed height at most N); in particular there are O(sqrt(N/d)) such suffixes at all lengths combined. There is no guarantee that any suffix exists. This improves the exact fixed-prefix inverse, not the unrestricted all-source spectrum problem.

## 1. Uniform signed strip

Recall physical D<=U, E<=d, U>=2d>=2 and, writing B=2^k, A for the chronological bit word in little-endian order, x=rev_k(A)/B,

    U'=B(U−dx)
    D'=A(U−dx)+D+dT−eps_0 E,

where |T|<=k and T changes by at most 4 per bit. For alpha U'−beta D'=r, beta>0, let delta=alpha B−beta A. Put R=U/d>=2 and K=k+1+|r|/d. Then

    |delta| <= (|r|/d + beta(R+k+1))/(R−1) = O_beta(1+K/R).

For a dyadic band H<=|delta|<2H, count at most O_beta(H) A's trivially. If H>=R, use aligned A blocks of size L a power of two with L~sqrt(H/R), capped by B. The low log_2 L bits are the only varying bits, so solution x-values lie on a shifted 1/L grid. Comparing two solutions as in the earlier strip proof now gives

    |x_i−x_j| <= beta (R L +4 log_2 L+1)/H = O_beta(R L/H).

At most O_beta(1+R L²/H)=O_beta(1) solutions in each block; there are O_beta(1+H/L) blocks, or just one if L capped by B. Hence the band costs O_beta(min(H,sqrt(RH))) when H>=R, and O_beta(H) otherwise (the same min). Sum the dyadic bands as a geometric series. If R>=sqrt(K), the trivial endpoint Hmax=O_beta(1+K/R)=O_beta(sqrt K) suffices. If R<sqrt K, sqrt(R Hmax)=O_beta(sqrt K). At most one case delta=0.

Thus the number of exact words is O_beta(sqrt(k+1+|r|/d)), with no seed-dependent constant and independent of alpha. This applies after *any* last J, without assuming a bounded root deletion, and permits a separate arbitrary earlier physical prefix. It does not sum over all those prefixes.

## 2. Exact positive scalar decoder

Given target N and one seed, for each suffix depth k the possible balanced height is

    G'=D'+2U'=(A+2B)(U−dx)+D+dT−E eps_0.

The physical inequalities force BU<=G'<=3BU (since U'>=B U/2 and D'<=U'). Therefore only at most two values of k can contribute to N, lying in [log2(N/(3U)), log2(N/U)]. For each depth choose L the largest power of two with L² U<=B d, or L=1 if none. Partition A in [0,B) into aligned blocks of length L. If U/d>B there are B<=sqrt(BU/d) singleton blocks. Otherwise at most 2sqrt(BU/d) blocks.

For a block starting A0 compute R0=rev_k(A0) and the integer

    J0=B G(A0)−(A0+2B)(B U−d R0).

The correction J(A)=B(D+dT−E eps_0) differs from J0 by at most err=B(4d log2 L+E). Every actual solution in the block lies in the following closed interval of R'=rev_k(A):

    t0=A0+2B, t1=t0+L−1,
    lo=B N−J0−err, hi=B N−J0+err,
    ceil((t0 B U−hi)/(t0 d)) <= R' <= floor((t1 B U−lo)/(t1 d)).

This follows from (A+2B)(BU−dR')=BN−J(A) and positivity of BU−dR'. The R' bank is exactly R0+j B/L for 0<=j<L. Test only its members in this interval, reversing j in ell=log2 L bits to recover A=A0+rev_ell(j). Replay the actual word and retain if G'=N. Completeness follows from the interval necessity; soundness is literal replay.

The interval length divided by B is O(R L/B): the difference of reciprocal denominators t0,t1 is O(L/B²); |BN−J0|/B=O(BU+dk) by |T|<=k; and k<=B, E<=d, log L<=L. The two error endpoints contribute O(d log L/B), before division by d. Thus the number of grid points is O(1+R L²/B)=O(1) on nonsingleton blocks; singleton blocks have one grid point anyway. The depth bound and BU<=N give total O(sqrt(N/d)) words and candidate checks, with O(polylog N) exact arithmetic per check. If U>N, reject all lengths immediately. The positive balanced closure OJ gives a literal tournament witness for each accepted suffix.

This complements the archive's physical root-budget constraint: the last root injection can have any size, and the decoder charges its actual d rather than a fixed guessed deletion count. A global algorithm must still choose earlier root changes; the conditional speedup is not a universal logarithmic constructor.

## 3. Replay

Four physical seeds: t; J(t); J(O(J(t))); and O^5(t). The exact decoder is tested against literal all-word banks through k=8, including target gaps. BigInt intervals avoid rounding.

```js
const step=([D,E,U,d],z)=>z?[D-E+U,d,2n*U-d,d]:[D,0n,2n*U,d];
const evalWord=(base,k,A)=>{let q=base;for(let i=0;i<k;i++)q=step(q,Number((A>>BigInt(i))&1n));return q};
const rev=(A,k)=>{let r=0n;for(let i=0;i<k;i++)r=2n*r+((A>>BigInt(i))&1n);return r};
const floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b);
const G=q=>q[0]+2n*q[2];
function decode(base,k,N){
 let [D,E,U,d]=base,B=1n<<BigInt(k);if(N<B*U||N>3n*B*U)return [];
 let L=1n,ell=0;while(4n*L*L*U<=B*d){L*=2n;ell++}
 let out=[];
 for(let A0=0n;A0<B;A0+=L){
  let R0=rev(A0,k),q0=evalWord(base,k,A0);
  let J0=B*G(q0)-(A0+2n*B)*(B*U-d*R0);
  let err=B*(4n*d*BigInt(ell)+E),lo=B*N-J0-err,hi=B*N-J0+err;
  let t0=A0+2n*B,t1=t0+L-1n;
  let rlo=ceil(t0*B*U-hi,t0*d),rhi=floor(t1*B*U-lo,t1*d);
  let a=ceil(rlo-R0,B/L),b=floor(rhi-R0,B/L);
  if(a<0n)a=0n;if(b>=L)b=L-1n;
  for(let j=a;j<=b;j++){let A=A0+rev(j,ell);if(G(evalWord(base,k,A))===N)out.push(A)}
 }
 return out.sort((a,b)=>a<b?-1:a>b?1:0)
}
let checks=0;for(let base of [[1n,0n,2n,1n],[3n,1n,3n,1n],[9n,3n,9n,3n],[1n,0n,64n,1n]])for(let k=0;k<=8;k++){
 let B=1n<<BigInt(k),bank=new Map();
 for(let A=0n;A<B;A++){let N=G(evalWord(base,k,A)),v=bank.get(N)??[];v.push(A);bank.set(N,v)}
 for(let [N,v] of bank){if(decode(base,k,N).join()!==v.join())throw Error('decoder');checks++}
 for(let N=B*base[2];N<=3n*B*base[2];N+=17n){if(decode(base,k,N).join()!==(bank.get(N)??[]).join())throw Error('gap');checks++}
}console.log(checks);
```

6,037 target/bank comparisons pass. The uniform theorem is proved by the displayed inequalities, not empirical scaling.

## Cross-domain lenses

- [Valuation-weighted Smith matching](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/riemann_seam_order_smith_matching_20261211.md): charge a named valuation rather than the aggregate height.
- [Dyadic disjoint prefix tilings](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/gilbreath-all-dyadic-tiling-primes-finite-fixed-prefix-menu.md): aligned prefix/suffix boxes are what make grid separation exact.
- [Shared-prime cancellation into content](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/session199/content-normalization/dependencies/GAUSSIAN_CONTENT.md): normalize by the actual deletion sidecar to keep uniform constants.

The peer's [opposite-response finite search](https://github.com/eliottcassidy2000/each-problem/commit/61f8797fde13222edcf69affbdf931cf3a3b84ac) retains both pulled-back rows; this result offers a different pruning tool for an arbitrary completed prefix. The all-order full-grammar opposite-response collision question remains open.
