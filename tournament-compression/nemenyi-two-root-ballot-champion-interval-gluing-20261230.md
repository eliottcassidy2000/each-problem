# Two marked contenders: exact interval gluing for champion-conditioned ballots

## Statement

There are N strict rankings of m named contenders. The first-place totals c_i are nonnegative integers with sum N. Fix marks A,B. Write W for the number of rankings with A>B, and u_j,v_j for the numbers with A>j,B>j respectively, for every outsider j. No comparisons between outsiders are prescribed.

The data admit an integer bank of strict complete rankings **if and only if**
$$
c_A\le W\le N-c_B,\qquad
c_A\le u_j\le N-c_j,\quad c_B\le v_j\le N-c_j,
$$
and, with the endpoints
$$
L_j=\max(0,c_j+v_j-u_j-(N-W)),\quad
U_j=\min(c_j,W-u_j+v_j),
$$
one has (L_j\le U_j) for each j and
$$
\boxed{\sum_j L_j\le W-c_A\le\sum_j U_j.}
$$

Thus an O(m) scalar arithmetic test is sufficient (besides reading the input). There are no integrality holes. For m=2 the empty sum gives W=c_A.

## Proof

Let t_j count the A>B rankings whose champion is j. In the champion-A rows A>B is forced, and in champion-B rows B>A is forced. So (\sum_j t_j=W-c_A). A positive difference u_j-v_j can occur only in A>B rows that are not won by j; a negative one only in B>A rows not won by j. This gives
(u_j-v_j\le W-t_j) and (v_j-u_j\le N-W-(c_j-t_j)).
Together with (0\le t_j\le c_j) these are precisely the intervals above. The unary bounds are forced by champions.

Conversely, choose integer t_j in these intervals with the required sum by greedily distributing the slack above the lower bounds. Allocate labeled rows to their champions and to their common A/B orientation using these counts. It remains to assign each outsider j relative to A,B. These assignments can be made independently **conditional on the common orientation**.

For fixed j, champion-j rows give (0,0) in the pair of predicates (A>j,B>j). Champion-A rows give (1,0) or (1,1); champion-B rows give (0,1) or (1,1). On other rows there are
$$
P=W-c_A-t_j,\quad Q=N-W-c_B-(c_j-t_j)
$$
rows of the respective orientations. They allow (0,0),(1,0),(1,1) for P and (0,0),(0,1),(1,1) for Q. Put R=P+Q. After the forced champion contributions, set x=u_j-c_A, y=v_j-c_B. The total available rectangle is (0\le x\le R+c_B,0\le y\le R+c_A). The difference conditions are (x-y\le P+c_B, y-x\le Q+c_A).

Choose independent contributions from champion-B rows to x and champion-A rows to y. The residuals X,Y must lie in the integer intervals
$$
I_X=[\max(0,x-c_B),\min(x,R)],\quad
I_Y=[\max(0,y-c_A),\min(y,R)].
$$
These are nonempty. The stated difference inequalities imply (\min I_X\le\max I_Y+P) and (\min I_Y\le\max I_X+Q) (if the opposite maximum is R the inequality is automatic). Hence choose X,Y satisfying (X-Y\le P,Y-X\le Q): start with the two minima and increase the smaller if needed, staying in its interval. If X≥Y, use X−Y of the P rows for singleton (1,0), use Y of the remaining R−(X−Y) rows for (1,1), and set the rest (0,0). The case Y>X uses Q similarly. This realizes all requested wins for this j. Repeat independently for other outsiders.

On each row the resulting A,B orientation gives three ordered positions for outsiders (above both, between, below both). Put the announced champion first, then the others in their specified positions in arbitrary order. The champion is compatible by construction. Every requested win total is now literal. This proves sufficiency.

## Sharp failure of separate local rectangles

Take N=2, c_A=c_B=0, c_C=c_D=1, W=1, and u_C=u_D=1, v_C=v_D=0. Every individual outsider test is realizable: for C, the one A>B row must be won by D, and for D it must be won by C. In the common bank both upper endpoints are zero; the required sum is one. Thus even all separate three-name feasibility tests miss the obstruction. The missing information is one shared orientation-allocation bank, not another pairwise count.

There is also an exact enumeration of feasible *orientation allocations*: the coefficient of z^(W-c_A) in the product over outsiders of (z^L_j + ... + z^U_j). For fixed labeled champion rows the number of compatible assignments of the A/B orientation itself is the same coefficient in the product of sum_{t=L_j}^{U_j} binom(c_j,t) z^t. These do not count the full rankings; they count the marked allocations which can be extended.

## Literal replay

The following JS verifies all candidate margins with the unary outsider bounds (but permits any W from 0 to N), against dynamic enumeration of all strict ballots. The base encoding has every coordinate ≤Nmax, so no carry aliases occur. Results for m=3/N≤8, m=4/N≤6, m=5/N≤3: respectively 9,866, 146,395, 51,631 candidates, 207,892 total; 3,002, 67,021, 22,709 realizable summary vectors. The proof is all-order; the finite check is a separate audit.

```js

function* permutations(xs){if(!xs.length){yield [];return;}for(let i=0;i<xs.length;i++)for(const q of permutations(xs.slice(0,i).concat(xs.slice(i+1))))yield [xs[i],...q]}
function* comp(N,m){if(m===1){yield [N];return;}for(let i=0;i<=N;i++)for(const q of comp(N-i,m-1))yield [i,...q]}
function feasible(c,W,u,v){let N=c.reduce((a,b)=>a+b,0),lo=0,hi=0;
 if(W<c[0]||W>N-c[1])return false;
 for(let j=2;j<c.length;j++){let x=u[j-2],y=v[j-2];if(x<c[0]||y<c[1]||x>N-c[j]||y>N-c[j])return false;
 let L=Math.max(0,c[j]+y-x-(N-W)),U=Math.min(c[j],W-x+y);
 if(L>U)return false;lo+=L;hi+=U;}return lo<=W-c[0]&&W-c[0]<=hi}
function verify(m,Nmax){let size=m+1+2*(m-2), mult=Nmax+1, powers=Array.from({length:size},(_,i)=>mult**i);
 let encode=a=>a.reduce((s,v,i)=>s+v*powers[i],0);
 let rows=[...permutations(Array.from({length:m},(_,i)=>i))].map(p=>{let r=Array(m).fill(0);r[p[0]]=1;r.push(+(p.indexOf(0)<p.indexOf(1)));for(let i=2;i<m;i++)r.push(+(p.indexOf(0)<p.indexOf(i)));for(let i=2;i<m;i++)r.push(+(p.indexOf(1)<p.indexOf(i)));return encode(r)});
 let keys=new Set([0]),checks=0,actual=0,missed=0;
 for(let N=1;N<=Nmax;N++){let next=new Set();for(let x of keys)for(let r of rows)next.add(x+r);keys=next;actual+=keys.size;
 for(let c of comp(N,m))for(let W=0;W<=N;W++){let u=[],v=[];function recur(j){if(j===m){let f=feasible(c,W,u,v),g=keys.has(encode([...c,W,...u,...v]));checks++;if(f!==g)throw Error(JSON.stringify({c,W,u,v,f,g}));return;}for(let x=c[0];x<=N-c[j];x++)for(let y=c[1];y<=N-c[j];y++){u.push(x);v.push(y);recur(j+1);u.pop();v.pop();}}recur(2);}
 }return {m,Nmax,checks,actual}}

console.log([verify(3,8),verify(4,6),verify(5,3)])
```

## Repository bridges

- [Single focal champion feasibility](https://github.com/eliottcassidy2000/each-problem/commit/1fba165bac52112e625566716567ef78667d5f0d) has product intervals without the shared A/B orientation. This is its exact two-root extension.
- [Guarded ternary slots](https://github.com/eliottcassidy2000/math/commit/e902889af448c3e84dd6b3887a47cc4b0d78702b): each outsider has three positions in a fixed oriented A/B spine; record the spine before treating slots as independent.
- [Hidden mixed direction in proper-face clocks](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd): the sum constraint is the missing across-face equation in this (different, integral ballot) model.
- [Hereditary Ferrers graph balance](https://github.com/eliottcassidy2000/math/commit/372b5e2302452fd86cab0cd68c2914bd5361da43): fixed pins change the available local ternary words; likewise fixing the champions removes specific residues, not a scalar mean.
- [Voter margins versus marked top event](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/voter-margin-top-event.md): this result solves the two-star feasibility question with first-place totals given, not recovery of the unknown top event from margins.

Full pairwise comparisons among outsiders are not covered. Three or more root marks would require a common bank of root permutations with constrained allocation; the present interval argument does not assert sufficiency there. No major open conjecture resolution is claimed.
