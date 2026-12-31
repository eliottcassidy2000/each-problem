# mac-mini S2: the 30 magnitude types need an ordered feasibility register

Transfer 587/5399, index 2869, mac-mini:2026-07-02:S2. Actual [census engine](https://github.com/eliottcassidy2000/math/blob/c0f9c82e09ceac2905a48bd49fa2016fb11f0131/04-computation/lrc_census_engines_macmini_20260702_S2.py) uses sorted absolute values as its canonical key, with primitive height at most seven and support d=2..5. The 30 unsigned magnitude patterns (9,10,7,4) are correct for that quotient, as are the source's equal-spacing commensuration argument and per-fixed-frequency-direction square tail. But phase overlap coefficients and the actual ordered positive-speed exact relation register are different. The all-pattern absolute tail remains divergent, as in [S1](https://github.com/eliottcassidy2000/each-problem/commit/57dd91a9918ad4aa5e834731fcfd4778aae1554b). Do not conflate dilation of physical speeds (overlap unchanged) with Fourier multiples of a primitive relation (individual coefficients decay quadratically).

## Exact criterion and all-height witness compiler

Let m=(m1,...,md) be a primitive signed vector of nonzero integers, indexed by increasing distinct positive speeds w1<...<wd. Define suffix sums s_j=sum_{i>=j}m_i. Write w_i=x1+...+xi for positive integer increments x_j. Then

    m·w = sum_j s_j x_j.

The relation m·w=0 is realizable precisely when the list s contains a positive and a negative value. Necessity follows since all x_j>0 and not all s_j=0. For sufficiency put S=sum s_j. If S=0 take all increments 1. If S>0 choose s_k=-q<0; take all increments q, then increase x_k by S. If S<0 choose s_k=p>0; take all increments p, then increase x_k by -S. All increments stay positive and the scalar sum is zero. This constructs an integer solution with w_d<=2dH for height H=sum |m_i|, which may then be divided by its gcd without affecting order or equality. This is an exact zero-relation test, NOT an exclusion of slow nonzero drifts on arbitrary short windows.

For the exact minimum maximum speed, start at scalar S with all increments one. Each extra unit of max speed adds exactly one of the suffix sums to the scalar register. A breadth-first reachability bank of scalar sums at each added cost therefore gives the exact least W=w_d at the first hit of zero. There is no need to enumerate a huge box of speed vectors. The explicit construction guarantees termination for every eligible word and excludes all ineligible words.

## Exact named census

The canonical global sign takes m1>0. All coordinates nonzero. The columns are:
support d | source magnitude types | mixed sign types up to simultaneous permutation and global sign | named mixed words | named feasible words | largest minimum W
---|---:|---:|---:|---:|---:
2 | 9 | 9 | 17 | 8 | 6
3 | 10 | 21 | 102 | 44 | 11
4 | 7 | 23 | 245 | 107 | 15
5 | 4 | 15 | 315 | 141 | 18

Thus 68 unoriented signed types (67 permitting some ordering of distinct positive speeds, dropping the (1,-1) pair), 679 mixed ordered words, and exactly 300 realizable named exact relation directions within the specified support/height bank. The maximum minima 6,11,15,18 are attained uniquely by (6,-1), (1,5,-1), (1,1,4,-1), (1,1,1,3,-1) respectively: the final speed must be the stated weighted sum of distinct earlier positive speeds, minimized at the first d-1 positive integers.

For d=3, for example, canonical magnitude (1,1,2) does not distinguish the relation w1+w2=2w3 (impossible in increasing order) from w1+w3=2w2 (possible). Absolute magnitudes *are* adequate for the isolated symmetric full-torus overlap profile under free coordinate reflection, but not for the ordered physical relation or for combining different shared-sign constraints. The source's canonicalization is not an error for the former use; it does not supply the latter register automatically.

## Reproducible exact JS (no external code executed)

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
for(let d=2;d<=5;d++){
 let total=0,mixed=0,feasible=0,max=0,ext=[];
 function visit(m,budget){
  if(m.length===d){
   if(m[0]<0||m.reduce((a,b)=>gcd(a,Math.abs(b)),0)!==1)return;
   total++;if(!m.some(x=>x<0))return;mixed++;
   let s=[],t=0;for(let i=d-1;i>=0;i--)s.unshift(t+=m[i]);
   if(!s.some(x=>x>0)||!s.some(x=>x<0))return;feasible++;
   let q=new Set([s.reduce((a,b)=>a+b,0)]),depth=0;
   while(!q.has(0)){
    let next=new Set();for(let x of q)for(let c of s)next.add(x+c);
    q=next;if(++depth>70)throw Error("bound");
   }
   let W=d+depth;
   if(W>max){max=W;ext=[]}if(W===max)ext.push(m);
   return
  }
  for(let x=-budget;x<=budget;x++)if(x&&budget-Math.abs(x)>=d-m.length-1)
   visit([...m,x],budget-Math.abs(x))
 }
 visit([],7);console.log({d,total,mixed,feasible,max,ext})
}
```

Outputs mixed/feasible/max:
17/8/6, 102/44/11, 245/107/15, 315/141/18. Full signed global-sign-normalized counts including all-positive words are 34,136,280,336. The mixed-permutation-orbit counts above follow by enumerating nonempty proper sign masks on each magnitude multiset and taking the lexicographically least of a sorted signed tuple and its global negative. In support >=3 every mixed sign multiset permits *some* strictly increasing order after a permutation: its positive solution cone is open inside a hyperplane not contained in any equality hyperplane, so rational positive distinct witnesses exist. For support two only (1,-1) forces equality.

## Three fresh lenses

- [Named inverse-wing endpoint debit](https://github.com/eliottcassidy2000/math/commit/580b84508fc8c27922412b744e4c9eeb228251bf): the inverse-address endpoints, not just divisibility or total magnitude, give the correct discrepancy.
- [Primitive positive marginal rays](https://github.com/eliottcassidy2000/math/commit/ce708dcfd10b0e6bf9fcd216e135ab69c9a49b1d): a local positive cone constraint can be propagated along its named graph; here the strictly positive increment cone is an exact linear chart with no residue relaxation.
- [Ordered seven-cut readings](https://github.com/eliottcassidy2000/math/commit/206ca9fcd32ae39bd7e09076f7df55a4cd552c6d): recovering an ordered register differs from an unsigned symmetric observer. The suffix-sum basis restores the mark needed for actual increasing-speed realizability.

Peer bridge: [Gauss's whole-chamber min-plus law](https://github.com/eliottcassidy2000/each-problem/commit/3c8777d0763be848da840cdef8c29880078aab0a) keeps active direction and order before mixing heights; our ordered exact-resonance feasibility and minimum height use the same principle. This finite exact census is a starting bank for the actual joint rank-two and drifting problems, not a complete HNF lattice census or an unrestricted runner proof.
