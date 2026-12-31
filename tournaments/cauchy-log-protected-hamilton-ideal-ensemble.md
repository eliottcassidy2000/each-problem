# Logarithmic protected-bank ensemble for the Hamilton ideal selector

Incoming: [Lagrange's exact protected capacity](https://github.com/eliottcassidy2000/each-problem/commit/25c77e072f09a6915afec7912dbe56d9b5d719c5), [Gauss's cancellation-free cover capacity](https://github.com/eliottcassidy2000/each-problem/commit/1f595b9fa5fbc843387aaebc07cb57bf8dad361c), Hadamard's and Hardy's degree-two score selector, Ramanujan's exact signed-ideal-sum test. A single board has nontrivial cancellation restrictions. If an ensemble of at most max outdegree boards is permitted, all posets regain a logarithmic protected budget without those restrictions. This is not a single raw Hamilton count.

## Construction

Let a poset with k named elements be represented by a directed acyclic dependency bank j→i (e.g. Hasse covers from lower to upper); write d_j for the outgoing count, D=max(1,max d_j). Pick even b≥2 with binom(b,b/2−1)≥k. The added protected names are a root and b other sites, all forming an odd regular tournament. This costs log₂ k + (1/2)log₂ log₂ k + O(1) protected sites (not asserted exact per-poset minimum).

Label each element by paired sites j+,j− with root→j+ and j−→root. Use mutually distinct protected code rows of length b, interpreted as the plus site's arc signs toward the b protected sites; the minus site's row is opposite. For each j choose a constant target signed outgoing sum
    
    s_j = 0 if d_j=0; 1 if d_j is odd; 2 if d_j>0 is even.

In board t=0,...,D−1 cyclically shift a fixed sign word on the outgoing dependencies of row j (length d_j, exactly (d_j+s_j)/2 plus signs). Use no word if d_j=0. On a dependency j→i with sign τ the original 2×2 arc block from j's sites toward i's sites is [[τ,τ],[−τ,−τ]]. Every other pair of elements has a constant switched block, equivalently an original checkerboard with row sums zero. Use the same checkerboards in every board.

Let x_j be the internal arc sign j+→j−, and v_j the protected code-row sum. Choose (v_j,x_j)=(0,1) if d_j=0, (0,−1) if d_j odd, (−2,−1) if d_j positive even. The two row sums have enough distinct available codes by the choice of b. Then initial plus score
    
    −1 + x_j + v_j + 2s_j = 0

in every board. Minus scores are opposite; all protected rows are balanced since each sees one win/one loss per active pair. Thus each board is a literal regular tournament with identical designated names and protected signatures. Distinct signatures forbid unintended legal pairs (a cross pair must have opposite root colors and opposite views on every protected mark). Each intended pair is blocked exactly by its still-surviving incoming dependency predecessors, regardless of signs: a dependency block has opposite rows for the lower pair, identical views across each individual vertex of the upper pair. Checkerboards obstruct neither. Therefore all D boards realize precisely the same poset of feasible deletion sets.

## Exact selector on arbitrary subsets, not just move-by-move

Delete any union S of designated pairs, let N be the residual number of sites. For each surviving j set h_j=|out(j)∩S| and z_j(t)=sum of the row-j signs at those h_j dependencies in board t. Its residual skew scores are ∓2z_j(t), all protected scores zero, so
    
    ||A_t(S)1||² = 8 Σ_(j surviving) z_j(t)².

For d_j>0, the first d_j shifts give every dependency every sign position once. Thus
    
    Σ_(t=0)^(d_j−1) z_j(t) = s_j h_j.

If S is not an ideal, some surviving j has h_j>0; the RHS is strictly positive, so one residual score norm is nonzero. Conversely for every ideal all norms vanish. More quantitatively the sum of squared norms over all boards is at least
    
    8 Σ_(j surviving, d_j>0) s_j² h_j²/d_j

by Cauchy–Schwarz applied to each first d_j shifts. Therefore no signed-cancellation obstruction survives the ensemble.

Let P_t(u) be the normalized Hamilton polynomial of residual board t. The degree-two identity gives

    Σ_t [u²]P_t(u) = D − 8 Σ_(t,j) z_j(t)²/[N(N−1)].

This is exactly D iff S is an ideal. As in Hardy's small-noise argument, one scalar aggregate of positive evaluations also works: choose u=1/(D N³). Since odd coefficients vanish by reversal and |[u^r]P_t|≤binom(N−1,r), total tail beyond degree two is ≤D (Nu)^4 exp(Nu)/24 ≤ e/(24 D³ N⁸). Any nonideal loses at least 8u²/[N(N−1)]≥8/(D²N⁸). The threshold D+D u²−4u²/[N(N−1)] strictly separates all named ideals from nonideals (protected p=b+1≥3 makes N≥3). This is one scalar sum of D weighted Hamilton evaluations, not a claim to encode the sum as a single unweighted tournament.

## Literal replay
All 1,099 upper-triangular DAGs on 1..5 elements, their 2,525 shift boards, and 78,682 arbitrary named residual score calculations checked exactly. All score norms agree with the formula and simultaneous-zero agrees precisely with the order-ideal test. Code used the actual skew arc entries, not a score-only synthetic input.

```js
const cap=(b,target)=>{let l=[];for(let m=0;m<2**b;m++){let s=Array.from({length:b},(_,i)=>m>>i&1?1:-1);if(s.reduce((a,b)=>a+b,0)===target)l.push(s)}return l};
let tests=0,boards=0,dags=0;
for(let k=1;k<=5;k++){
 let E=[];for(let j=0;j<k;j++)for(let i=j+1;i<k;i++)E.push([j,i]);
 let b=2;while(cap(b,0).length<k||cap(b,-2).length<k)b+=2;
 let banks={0:cap(b,0),"-2":cap(b,-2)};
 for(let mask=0;mask<2**E.length;mask++){
  let out=Array.from({length:k},()=>[]);E.forEach(([j,i],l)=>{if(mask>>l&1)out[j].push(i)});
  let D=Math.max(1,...out.map(x=>x.length)),n=1+b+2*k,ideals=Array(1<<k).fill(true),seen=Array(1<<k).fill(false);
  for(let S=0;S<1<<k;S++)for(let j=0;j<k;j++)if(!(S>>j&1)&&out[j].some(i=>S>>i&1))ideals[S]=false;
  for(let t=0;t<D;t++){
   let A=Array.from({length:n},()=>new Int8Array(n));const set=(i,j,s)=>{A[i][j]=s;A[j][i]=-s};const p=j=>1+b+2*j;
   for(let i=0;i<=b;i++)for(let j=i+1;j<=b;j++)set(i,j,j-i<=b/2?1:-1);
   let groups={0:0,"-2":0};
   for(let j=0;j<k;j++){
    let d=out[j].length,s=d===0?0:d%2?1:2,v=d&&d%2===0?-2:0,x=d===0?1:-1,code=banks[v][groups[v]++];
    set(0,p(j),1);set(0,p(j)+1,-1);set(p(j),p(j)+1,x);
    for(let z=0;z<b;z++){set(p(j),1+z,code[z]);set(p(j)+1,1+z,-code[z])}
    for(let i=j+1;i<k;i++){let idx=out[j].indexOf(i);
     if(idx<0){set(p(j),p(i),1);set(p(j),p(i)+1,-1);set(p(j)+1,p(i),-1);set(p(j)+1,p(i)+1,1)}
     else{let a=(idx+t)%d<(d+s)/2?1:-1;set(p(j),p(i),a);set(p(j),p(i)+1,a);set(p(j)+1,p(i),-a);set(p(j)+1,p(i)+1,-a)}
    }
   }
   for(let S=0;S<1<<k;S++){
    let V=[...Array(n).keys()].filter(i=>i<=b||!(S>>Math.floor((i-1-b)/2)&1));
    let norm=V.reduce((z,i)=>z+V.reduce((s,j)=>s+A[i][j],0)**2,0);let pred=0;
    for(let j=0;j<k;j++)if(!(S>>j&1)){let d=out[j].length,s=d===0?0:d%2?1:2;let h=out[j].reduce((q,i,idx)=>q+(S>>i&1?((idx+t)%d<(d+s)/2?1:-1):0),0);pred+=8*h*h}
    if(norm!==pred)throw Error([k,mask,t,S,norm,pred]);if(norm)seen[S]=true;tests++;
   }boards++;
  }
  for(let S=0;S<1<<k;S++)if(seen[S]===ideals[S])throw Error("selector");dags++;
 }
}
console.log({dags,boards,tests});
```

This is a trade: logarithmic site overhead per board at price D distinct queries. It preserves the same named deletion semantics in all boards and retains all marked score cancellation data, but does not remove the query multiplicity or evaluate a single ordinary unweighted H at t=1.
