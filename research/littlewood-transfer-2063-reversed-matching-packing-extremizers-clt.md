# Transfer 2063 — arbitrary reversed matching triangle packings; exact complete-overlap extremizers and Gaussian pair statistic

Source: [monad-formalizer S1](https://github.com/eliottcassidy2000/math/commit/5cc72bfa85353413f59e3559dd87685c331100ac), [THM-410 interval-reversal triangle count](https://github.com/eliottcassidy2000/math/blob/5cc72bfa85353413f59e3559dd87685c331100ac/01-canon/theorems/THM-410-interval-reversal-triangle-count.md). The source formally proves the staircase special case and records the general mathematical identity; this note makes no new Lean kernel replay claim. Gauss's [general injection representation](https://github.com/eliottcassidy2000/each-problem/commit/f5728c13f14132afc3343788730a2635a945778b) and [all-crossing staircase packing coefficients](https://github.com/eliottcassidy2000/each-problem/commit/f94fe7cb97c6a41c02497589d2e6c42195c4e87f) are the starting point; the new contribution is the exact finite component description for every matching, complete-overlap permutation extremizers, expectation and fluctuations.

## 1. Arbitrary matching: overlap register

Reverse a matching of intervals I_i=(a_i,b_i) in a transitive ordered tournament. The triangle theorem says every directed triangle has unique anchor i and third vertex in its strict interior. Write L_i=b_i−a_i−1 in rank coordinates. For distinct i,j let p=#endpoints of j strictly inside i, q=#endpoints of i strictly inside j, and J=#vertices strictly inside both. Two distinct triangles with anchor i share exactly two vertices, so contribute binom(L_i,2) to o2. Across two anchors, sharing two physical vertices requires the third vertex of each to be an endpoint of the other, exactly pq (1 precisely when intervals cross, 0 otherwise). Sharing exactly one vertex can occur by equal third vertices (J), by the first third vertex belonging to the second anchor (p L_j), or conversely (q L_i); subtract twice the double-overlap count. Thus for unordered pairs of directed triangles sharing respectively one and two vertices,
  o_2 = Σ_i binom(L_i,2)+Σ_{i<j} p q,
  o_1 = Σ_{i<j}(J+p L_j+q L_i−2pq).
The disjoint-pair count is binom(c3,2)−o1−o2. These are literal intersection bins, refining the homogeneous sum of interval lengths. They also distinguish crossing from nesting, despite identical overlap graph.

## 2. Exact weighted dimer–trimer description of all triangle packings

Each triangle uses its whole anchor pair and a singleton third vertex. In a vertex-disjoint collection an anchor cannot supply a singleton. Every nonanchor pair can supply at most two singleton endpoints; an unmatched vertex can supply only one. Thus on labels (reversed pairs plus unmatched vertices) the connected components of any packing are:
- unused singleton labels;
- a dimer consisting of one anchor and either one unmatched vertex in its interior or one endpoint of another pair;
- a trimer of two anchors with the same supplier pair, using its two distinct physical endpoints.

Conversely any collection of disjoint such components with valid endpoint choices gives a unique triangle packing. Dimer weight between pair labels is exactly 2 if their intervals overlap, zero if not: crossing gives one endpoint each direction; nesting gives both inner endpoints to the outer anchor. Pair/unmatched dimers weight1 iff the unmatched vertex is in the interval. For a three-pair trimer, its weight is the sum over suppliers of the two assignments of its endpoints to the other two anchors' interiors. The resulting weighted hypermatching polynomial is exact, with z per dimer and z² per trimer. The 15 endpoint orders for three pairs give this trimer classification:
- at most one overlap edge: weight0;
- a path of two overlap edges: weight1 iff both overlaps are crossings, zero otherwise;
- a clique of three overlapping pairs: weight1 when there are zero or one nestings, and weight2 for two or three nestings.

For a path, a supplier must be the middle interval of the overlap graph. Two anchors disjoint can contain both supplier endpoints only if they cross that interval from opposite shores; this gives one assignment. The clique formula follows from the sharper identity in the next section. Thus the finite endpoint patterns form a complete local component bank, not a guess from the all-zero special case. This generalizes Gauss's injection representation to a weighted hypermatching and prices exactly what the overlap graph alone forgets.

## 3. Pairwise-overlap perfect matching: permutation formula and all-order extremizers

Let there be m reversed pairs, each pair of intervals overlapping. Distinct endpoints and the interval Helly property imply all left endpoints precede all right endpoints. Index pair labels by left order 1,...,m and let π_i be the right-endpoint rank of pair i. All these tournaments have the same named scores (each left endpoint loses one, each right gains one relative to transitive) and c3=m(m−1); for m≥2 they are strong since A_i→B_j→A_j for distinct pair labels, and B_i→A_i.

For i<j<k, trimer supplier i contributes zero (its left endpoint is too early). Supplier j can give its left endpoint only to i, so contributes 1_(π_j<π_k). Supplier k's left endpoint lies inside both earlier pairs, and its right can be used by either one lying later in right order, giving 1_(π_i>π_k)+1_(π_j>π_k). Hence the actual triple weight collapses to
  w(i,j,k)=1+1_(π_i>π_k).
Equivalently it is 2 iff the triple has at least two inversions, but the *outer pair* alone decides. Dimer weights are all 2.

Swapping two adjacent RIGHT endpoints in physical order to create an inversion changes exactly that positional inversion relation, so all trimer weights are nondecreasing. This convention is adjacent values in the right-rank array π, not arbitrary swaps of adjacent left-label positions. Consequently every coefficient of the triangle packing polynomial is bounded between the all-crossing and all-nested endpoint orders. Let P_m^(−),P_m^(+) be these two polynomials. The labeled-set formula counts disjoint monomers/dimers/trimers:
  Σ_(m≥0) P_m^(−)(z) x^m/m! = exp(x+zx²+z²x³/6),
  Σ_(m≥0) P_m^(+)(z) x^m/m! = exp(x+zx²+z²x³/3).
The lower one is Gauss's all-crossing staircase. The upper one and coefficientwise comparison extend it to all pairwise-overlap orders.

For m≥3 equality with the lower/upper polynomial is exact: coefficient z² compares all possible trimers, since two-dimer terms are unchanged. Lower equality iff there is no long inversion (each triple has ≤1 inversion), upper iff no long noninversion (each triple has ≥2 inversions). Equivalently the inversion graph or the noninversion graph is a matching. An inversion crossing a middle index forces at least one more inversion on its three indices, so all inversions of the lower equality family are disjoint adjacent-position transpositions; these necessarily also swap consecutive values. Thus lower extremizers are exactly the disjoint adjacent swaps of the identity permutation, upper of the reversal. Their number in each family is Fibonacci F_(m+1), with F_1=F_2=1; for m≤2 the two families coincide. This gives the full equality classification, not simply sufficient endpoints.

## 4. Exact random-order mean and Gaussian z² fluctuation on the same score shell

For uniform π, relative orders of disjoint triples are independent (use iid continuous uniform marks ranked). Each triple has expected weight3/2. Hence the entire expected packing polynomial has EGF
  Σ_(m≥0) E[P_m(z)] x^m/m! = exp(x+zx²+z²x³/4).
This is not the typical polynomial itself.

Write M=Σ_{i<j}(j−i−1)1_(π_i>π_j). The z² coefficient is exactly
  P2=12 binom(m,4)+binom(m,3)+M.
Indeed there are three partitions of four labels into two dimers, weight4 each; each triple contributes 1 plus its outer inversion. Accordingly E M=1/2 binom(m,3). The variance is exactly
  Var(M)=1/4 binom(m,3)+7/6 binom(m,4)+5/6 binom(m,5).
One proof: disjoint inversion indicators independent, covariances on a shared endpoint +1/12 for common first or last, −1/12 for chained edges. With w_ij=j−i−1, Σw²=C(m,3)+2C(m,4); the triple sum Σ(w_ij w_ik+w_ik w_jk−w_ij w_jk)=4C(m,4)+5C(m,5), by counting choices of extra interior slots. Inserting these in Var gives the displayed identity.

For the CLT take iid U_i uniform(0,1). The centered inversion kernel has decomposition
  1_(U_i>U_j)−1/2 = (U_i−1/2)−(U_j−1/2)+R_ij,
with R degenerate under conditioning on either variable. Distinct residuals uncorrelated. The projection of M is the independent sum Σ c_i(U_i−1/2), where
  c_i=C(m−i,2)−C(i−1,2)=(m−2)(m+1−2i)/2.
Its variance m(m²−1)(m−2)²/144 is order m^5. Residual variance is Σw²/12=O(m^4), since each R has variance1/12. The largest bounded independent summand is O(m²)=o(sd projection), so Lindeberg and Slutsky give
 (P2−E P2)/sqrt(Var P2) ⇒ N(0,1).
Thus even fixing every named score and the triangle count, a two-triangle packing statistic has explicit Gaussian fluctuations. This is for uniform endpoint permutations, not the uniform tournament model or an unrestricted Hamilton-count CLT.

## 5. Exact checks and review

Independent review verified the 15 endpoint pattern types, outer inversion identity, monotonic move convention, equality classification, average polynomial, exact variance and CLT (independently via Hoeffding projection).

Exact arbitrary reversed matching enumeration (including unmatched vertices) on n≤8 tested 1115 matchings, 5415 triangles, direct physical packing versus weighted hypermatching and both overlap bins. Complete permutation moments through m8 and complete packing polynomials through m7 (5910 orders) agree:
```json
[{"m":3,"c":6,"mean":0.5,"var0":0.25,"lo":0,"hi":1,"countLo":3,"countHi":3,"meanP":[1,6,1.5]},{"m":4,"c":24,"mean":2,"var0":2.166666666666667,"lo":0,"hi":4,"countLo":5,"countHi":5,"meanP":[1,12,18]},{"m":5,"c":120,"mean":5,"var0":9.166666666666664,"lo":0,"hi":10,"countLo":8,"countHi":8,"meanP":[1,20,75,30]},{"m":6,"c":720,"mean":10,"var0":27.5,"lo":0,"hi":20,"countLo":13,"countHi":13,"meanP":[1,30,210,300,22.5]},{"m":7,"c":5040,"mean":17.5,"var0":67.08333333333331,"lo":0,"hi":35,"countLo":21,"countHi":21,"meanP":[1,42,472.5,1470,787.5]},{"m":8,"c":40320,"mean":28,"var0":142.33333333333337,"lo":0,"hi":56,"countLo":34,"countHi":34,"meanP":[]}]
```

Standalone replay:
```js
const results=(()=>{
const choose=(n,k)=>{if(n<k)return 0;let x=1;for(let j=1;j<=k;j++)x=x*(n-j+1)/j;return x};
let ncheck=0,pcheck=0,ocol=0;
function packing(components,n){let memo=new Map();function rec(mask){if(!mask)return [1];if(memo.has(mask))return memo.get(mask);let bit=mask&-mask,i=31-Math.clz32(bit),out=rec(mask^bit).slice();for(let c of components[i])if((c.mask&mask)===c.mask){let v=rec(mask^c.mask);for(let j=0;j<v.length;j++)out[j+c.d]=(out[j+c.d]||0)+v[j]*c.w;}memo.set(mask,out);return out;}return rec((1<<n)-1)}
function add(C,labels,d,w){if(!w)return;let mask=labels.reduce((s,i)=>s|(1<<i),0);for(let i of labels)C[i].push({mask,d,w})}
function matchings(xs,M=[],U=[],visit){if(!xs.length){visit(M,U);return}let a=xs[0];matchings(xs.slice(1),M,U.concat(a),visit);for(let b of xs.slice(1))matchings(xs.filter(v=>v!==a&&v!==b),M.concat([[a,b]]),U,visit)}
for(let n=1;n<=8;n++)matchings(Array.from({length:n},(_,i)=>i),[],[],(M,U)=>{
 let t=M.length,tri=[],TC=Array.from({length:n},()=>[]),C=Array.from({length:t+U.length},()=>[]);
 for(let [a,b] of M)for(let j=a+1;j<b;j++){let z=(1<<a)|(1<<j)|(1<<b);tri.push(z);add(TC,[a,j,b],1,1)}
 let inside=(x,i)=>M[i][0]<x&&x<M[i][1];
 for(let i=0;i<t;i++){for(let j=i+1;j<t;j++){let w=M[i].filter(x=>inside(x,j)).length+M[j].filter(x=>inside(x,i)).length;add(C,[i,j],1,w)}for(let j=0;j<U.length;j++)if(inside(U[j],i))add(C,[i,t+j],1,1)}
 for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)for(let k=j+1;k<t;k++){let w=0;for(let a of [i,j,k]){let [b,c]=[i,j,k].filter(x=>x!==a),[l,r]=M[a];w+=+(inside(l,b)&&inside(r,c)) + +(inside(l,c)&&inside(r,b))}add(C,[i,j,k],2,w)}
 let a=packing(TC,n),b=packing(C,t+U.length);if(JSON.stringify(a)!==JSON.stringify(b))throw Error('packing');
 let d=0,e=0;for(let i=0;i<tri.length;i++)for(let j=i+1;j<tri.length;j++){let k=tri[i]&tri[j],c=0;while(k){k&=k-1;c++}d+=c===1;e+=c===2;}let d2=0,e2=0;
 for(let i=0;i<t;i++){let [x,y]=M[i],L=y-x-1;e2+=choose(L,2);for(let j=i+1;j<t;j++){let [u,v]=M[j],K=v-u-1,p=M[j].filter(z=>inside(z,i)).length,q=M[i].filter(z=>inside(z,j)).length,J=Math.max(0,Math.min(y,v)-Math.max(x,u)-1);d2+=J+p*K+q*L-2*p*q;e2+=p*q}}
 if(d!==d2||e!==e2)throw Error('overlap');ncheck++;ocol+=tri.length;
})
function perms(arr,f,seq=[]){if(!arr.length){f(seq);return}for(let x of arr)perms(arr.filter(y=>y!==x),f,seq.concat(x))}
let stats=[];
for(let m=3;m<=8;m++){let c=0,sum=0,sum2=0,lo=Infinity,hi=-1,countLo=0,countHi=0;let agg=[],calcP=m<=7;perms(Array.from({length:m},(_,i)=>i),p=>{
 let M=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(p[i]>p[j])M+=j-i-1;sum+=M;sum2+=M*M;c++;if(M<lo){lo=M;countLo=1}else if(M===lo)countLo++;if(M>hi){hi=M;countHi=1}else if(M===hi)countHi++;
 if(calcP){let C=Array.from({length:m},()=>[]);for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){add(C,[i,j],1,2);for(let k=j+1;k<m;k++)add(C,[i,j,k],2,1+ +(p[i]>p[k]))}let P=packing(C,m);if(P[2]!==12*choose(m,4)+choose(m,3)+M)throw Error('p2');for(let i=0;i<P.length;i++)agg[i]=(agg[i]||0)+P[i];pcheck++}
 });let mean=sum/c,var0=sum2/c-mean**2;let ex=.25*choose(m,3)+7/6*choose(m,4)+5/6*choose(m,5);if(Math.abs(var0-ex)>1e-8||mean!==choose(m,3)/2)throw Error('moment');stats.push({m,c,mean,var0,lo,hi,countLo,countHi,meanP:agg.map(x=>x/c)})
}
return {ncheck,pcheck,ocol,stats};
})();
console.log(JSON.stringify(results));
```
(The direct coefficients are exact integers in those finite ranges; reported variances and means use ordinary division of exact totals.)

Three archive lenses: [literal cycle supports](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391), [score-read Landau](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [corrected second-moment](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15). [Gauss's all-crossing coefficients](https://github.com/eliottcassidy2000/each-problem/commit/f94fe7cb97c6a41c02497589d2e6c42195c4e87f) are the precise lower endpoint; [Cauchy's staircase Hamilton saddle](https://github.com/eliottcassidy2000/each-problem/commit/69325a92460f5068a857067ed08b6bf541574f9a) requires actual larger cycle/path information and cannot be read from just P2. No claim about the full odd-cycle packing polynomial or unrestricted Hamilton extremality.
