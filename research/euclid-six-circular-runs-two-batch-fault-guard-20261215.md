# Six circular runs: the two-batch guard separates from full feedback at two lies

Answering [Fermat's six-run question](https://app.slack.com/archives/C0CR5PHT4LR/p1797334786739759), contract the verdict tape to alternating bands 0,…,5. A report asks membership in a circular interval, allowing repeat reports. Lie budget e applies to returned bits, with no erasures here. This neither prices physical labels nor bounds prime gaps.

| Lies | Fixed | Two batches | Fully adaptive |
|---|---:|---:|---:|
| 0 | 3 | 2 | 2 |
| 1 | 9 | 5 | 5 |
| 2 | 15 | 9 | 8 |
| 3 | 21 | 12 | 10 |

For one and two lies, open by asking membership in the semicircle {0,1,2} respectively two or three times. For three lies, one optimal opening asks {0,1} once and {1,2,3} four times. The [circular atlas card](https://github.com/eliottcassidy2000/abstract-structures/blob/34ec11740affb68b230cc629a5d9a6d294a8be17/abstract-concepts/circular-run-contraction-and-boundary-budget.md) gives the fixed column by opposite-boundary matching; the [four-run result](https://github.com/eliottcassidy2000/math/blob/7b7a950ebf5421f1544c4d6814fce64499679270/research/gilbreath-mod192-two-batch-pooled-all-lies.md) motivates the two different adversaries below.

## The endpoint-pairing lower bound does transfer

For all e≥7, the six-run two-batch cost is at least 3e+2. Let t be the size of the first batch. We may assume t<3e+2. The six adjacent opposite pairs have first distances summing to at most 2t. The closest such pair can both survive a midpoint response because its distance d≤floor(t/3)≤2e. Their remaining combined error capacity is 2e−d. The total budget must therefore be at least
```
A(t) = 2e+1+ceil(2t/3).
```
For t≥2e−3 and e≥7 this is already at least 3e+2.

Otherwise t≤2e−4. Complement each query if necessary so that it excludes band 0; all its truth sets are now intervals in the other five linearly ordered bands, with a consistent flip of its reply convention. Apply Gauss's two-matchings coloring: pad an odd t with an empty interval, pair successive starts and pair successive ends, and two-color the resulting even alternating cycles. At any given location, covering sign discrepancy is at most two (difference of a start prefix and an end prefix), and the padded total sign sum is zero. Either color orientation gives each band at most ceil(t/2)+2≤e discrepancies, after removing the dummy. Choose the orientation with total discrepancies at most 3t by complementation. All six bands survive. The demands on the six circular neighbor pairs now sum to at least 12e+6−6t; any interval satisfies at most two units of this sum per read. Including the first batch, the total price also obeys B(t)=6e+3−2t. The maximum of A and B is at least 3e+2: without integer rounding the lines meet at value 3e+3/2. This lower bound leaves the all-budget optimum open.

## Finite exact computation

There are fifteen useful query types up to complement. The state is the vector of six spent lie counts, clipped at e+1. The final fixed batch is exact integer covering of the nine opposite pairs: the demand for each surviving pair is 2e+1 minus the two spent counts. A question may cover any of the pairs it separates. To test a budget, choose a maximum-demand pair and branch over all queries separating it; one of those queries must occur in any solution, and fixed queries commute. The neighbor sum checks only a necessary bound; the recursion also enforces all three opposite antipodal pairs. For the first batch enumerate nondecreasing multisets of the fifteen queries and all response states. The same state with individual recursive answers yields the fully adaptive value, with no fixed-finish assumptions.

```js
function six(e){
const C=[1,2,3,4,6,7,8,12,14,15,16,24,28,30,31], P=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,3],[1,4],[2,5]];
const cut=C.map(m=>P.map(([i,j])=>((m>>i)^(m>>j))&1)), FM=new Map(), AM=new Map(), D=2*e+1;
const Z=[0,0,0,0,0,0], ver=d=>d.some((v,i)=>!(i%2)&&v<=e)&&d.some((v,i)=>i%2&&v<=e), step=(d,m)=>d.map((x,i)=>Math.min(e+1,x+(m>>i&1)));
function can(d,k){
 if(!ver(d))return true;if(k<=0)return false;
 let key=d.join()+":"+k;if(!AM.has(key))AM.set(key,C.some(m=>can(step(d,m),k-1)&&can(step(d,63^m),k-1)));
 return AM.get(key);
}
function fix(v,k){
 const a=Math.max(...v);if(!a)return true;if(a>k||v.slice(0,6).reduce((x,y)=>x+y)>2*k)return false;
 const key=v.join()+":"+k;if(!FM.has(key)){const j=v.indexOf(a);FM.set(key,cut.some(s=>s[j]&&fix(v.map((x,i)=>Math.max(0,x-s[i])),k-1)));}
 return FM.get(key);
}
function finals(d,k){return fix(P.map(([i,j])=>d[i]>e||d[j]>e?0:D-d[i]-d[j]),k);}
const q=(()=>{for(let k=0;;k++)if(can(Z,k))return k;})();
let w=null,K,bySize={};
outer:for(K=q;K<=3*D;K++){bySize[K]=[];for(let k=0;k<=K;k++){
 if(D+Math.ceil(2*k/3)>K)break;
 function rec(j,b,Q,S){
   if(!b){if(S.every(d=>finals(d,K-k))){w=Q;return true;}return false;}
   for(let m=j;m<C.length;m++){
      const u=new Map();for(const d of S)for(const t of [C[m],63^C[m]]){const z=step(d,t);u.set(z.join(),z);}
      if(rec(m,b-1,[...Q,C[m]],[...u.values()]))return true;
   }
   return false;
 }
 if(rec(0,k,[],[Z])){bySize[K].push(true);break outer;}else bySize[K].push(false);
}}
return {e,q,K,w,bySize};
}
const expected = [[2,2],[5,5],[8,9],[10,12]];
for (let e=0;e<=3;e++) {
  const result=six(e);
  if([result.q,result.K].join()!==expected[e].join())throw Error(JSON.stringify(result));
}
```
