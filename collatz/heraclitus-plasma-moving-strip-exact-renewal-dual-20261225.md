# Plasma moving-strip cost: exact renewal dual, width profile and first same-cost distinction

25 Dec 2026. Read pinned [index of notation L601–720, end of file](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/appendices/index_of_notation.tex#L601-L720) and re-read the actual [rising-block source](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/rising_blocks.tex#L1-L267). Its N bound involves the minimum variation of an admissible strip, or a separate count of disjoint minimal rising blocks. Here is an exact O(N) evaluator for every strip width, a dual witness, and a first finite distinction. No new non-repeating length bound on actual positive sources is inferred.

For a real finite sequence s_0,…,s_N and width w≥0 let I_i=[s_i−w,s_i]. Write
    V(w)=min Σ |ψ_(i+1)−ψ_i|, ψ_i∈I_i.
Start with J=I_0 and V=0. Sweep the intervals in order. Whenever J and I intersect, replace J by their intersection. If I is strictly to the right (left), add the gap between J and I to V and replace J by the left (right) endpoint of I as a singleton.

The algorithm is exact: after each step the constrained optimal value function for final ψ_i=y∈I_i is V_i+dist(y,J_i). This holds initially with V_0=0. Minimizing the previous value plus |x−y| over x∈I_(i−1) gives V_(i−1)+dist(y,J_(i−1)), by triangle inequality and choosing a nearest point of J. Restriction to I_i now gives exactly the update above. This also reconstructs a minimizing path in a backward pass, retaining its named locations rather than just the cost.

## Truncated variation dual

Exactly
    V(w)=max_(0≤i_0<…<i_k≤N) Σ_(j<k) (|s_(i_(j+1))−s_(i_j)|−w)_+.
The right side is a lower bound by summing the disjoint subinterval costs of any admissible path. For equality, until the first positive motion the intersection is nonempty. If the first motion is upward, it starts at the smallest s seen so far and finishes at the largest subsequent s before the first downward move. Its total payment is max s−min s−w. A downward motion starts from that previous maximum (the strip coordinate at its top is s_max−w) and pays s_max−next min−w before the next upward motion. Similarly for a first downward motion. After the first move J is always a singleton; between changes of motion direction it remains at the most recently forced extreme. Choose the attaining extrema in chronological order (an extreme can be held until the later turn, but its first attaining index precedes the new extreme). Each entire run cost is exactly a charged gap between these extrema, which gives the claimed dual. If there is no motion both sides vanish. No probabilistic independence is used.

The width profile V(w) is continuous, decreasing and convex, as a maximum of sums of positive-part affine functions. The greedy update comparisons only compare s_i and s_j, or s_i and s_j−w, hence its linearity intervals are separated only by the pair differences |s_i−s_j|. On each open interval between these values the run count is constant and equals −V′(w). Thus the complete width profile is a deterministic multiscale renewal read, stronger than one fixed-width scalar. Its final zero width is the full score span. It is not the same as counting all upward minimal rising blocks.

## Exact distinction on parity words

Use the source score s_i=J_i−λi, λ=log_3 2, w=1. The largest disjoint rising-block count M can equally count any disjoint intervals with s_v−s_u>1: each such interval contains a minimal subinterval, and replacing them retains disjointness. Dynamic programming therefore gives M exactly. With words 1111011 and 1110111, both have the same width-one strip cost 5−7λ, but the first has M=1 and the second M=2. Their first start parity cylinders are physical, and finitely many starts cause repetition because distinct time slopes imply at most one equality per pair. Thus there are positive non-repeating segments realizing both. This is the first such length: independently replayed all 8190 binary words of lengths 1,…,12, checking the strip greedy against the truncated variation DP exactly. All comparisons of a−λb use integral powers of 2 and 3, not floating point thresholds.

```js
function run(n){
 function add(a,b){return [a[0]+b[0],a[1]+b[1]]}function sub(a,b){return [a[0]-b[0],a[1]-b[1]]}function cmp(a,b){let [A,B]=sub(a,b),P=3n**BigInt(Math.max(A,0))*2n**BigInt(Math.max(-B,0)),Q=3n**BigInt(Math.max(-A,0))*2n**BigInt(Math.max(B,0));return P>Q?1:P<Q?-1:0}
 let groups=new Map(),counter=0,witness=null;for(let a=0;a<2**n;a++){let s=[[0,0]],j=0;for(let i=0;i<n;i++){j+=(a>>i)&1;s.push([j,i+1])}let l=[-1,0],u=[0,0],cost=[0,0];for(let x of s.slice(1)){let lo=add(x,[-1,0]),hi=x;if(cmp(lo,u)>0){cost=add(cost,sub(lo,u));l=u=lo}else if(cmp(hi,l)<0){cost=add(cost,sub(l,hi));l=u=hi}else{if(cmp(lo,l)>0)l=lo;if(cmp(hi,u)<0)u=hi}}
 let D=s.map(()=>[0,0]),M=s.map(()=>0);for(let i=1;i<=n;i++){M[i]=M[i-1];D[i]=D[i-1];for(let h=0;h<i;h++){let x=sub(s[i],s[h]);if(cmp(x,[1,0])>0)M[i]=Math.max(M[i],M[h]+1);if(cmp(x,[0,0])<0)x=[-x[0],-x[1]];let v=add(D[h],sub(x,[1,0]));if(cmp(v,D[i])>0)D[i]=v}}if(cmp(D[n],cost)!==0)throw Error("dual");counter++;
 let key=cost.join(),w=Array.from({length:n},(_,i)=>(a>>i)&1).join("");let x=groups.get(key);if(x&&x.M!==M[n]&&!witness)witness={cost,first:x,second:{M:M[n],w}};if(!x)groups.set(key,{M:M[n],w})
 }return{n,counter,witness}
}
for(let n=1;n<=12;n++){let r=run(n);console.log(r);if(n<7&&r.witness)throw Error("first length")}
```

Three archive lenses: [minimum-map renewal](https://github.com/eliottcassidy2000/math/commit/5a798946cdb5b4dd88264c64026b16b3b16290fe) uses named first-descent blocks, while this is a deterministic score-excursion renewal; [Gilbreath cap-two pulse repair](https://github.com/eliottcassidy2000/math/commit/4b49eee585217572460b94dc262d436401419e30) keeps the named first arrival of the repairing signal, analogous to the first forced interval move; [Pascal profile horizon](https://github.com/eliottcassidy2000/math/commit/a4f78a65a2a63f8c14ccc9a6909e616f7c7386a8) distinguishes whole-width profiles from one width. Lagrange's [GE11 factor-complexity bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798231698271879) concerns literal repeated blocks rather than strip runs; a lower bound on strip-run entropy for physically reachable starts would be a genuinely separate next step. The synchronized-pairs paper's actual meeting deadlines likewise do not follow from sharing this scalar; cost reconstruction retains extreme positions but not the entire parity tape.
