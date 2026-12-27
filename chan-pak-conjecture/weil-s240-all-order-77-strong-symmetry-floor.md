# S240 transfer: the minimum-order 77-fold floor is the all-order strong floor

[Source minimum-order theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session240_seven_eleven_symmetry_20261110/mixed/PROOF.md): at order19, the sharp minimum H for a strong tournament with an order77 automorphism is 3,049,061,631, attained by C3[Q7,R11,1] with exactly120 labelled minimizers for a specified (7)(11)(1) action. It explicitly leaves the all-order minimum open. We prove the same floor at all orders, with equality necessarily at order19.

We use the inherited odd-cycle packing formula H(T)=sum_P 2^|P|, the all-order strong order floor H(S)>=5^((n-1)/3) quoted in [THM-5124](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5124-additive-rigidity-of-the-path-count-on-presence-cubes.md), and the path-cover substitution identity. Finite p7 and p11 masks are the exact archived censuses. The new point is an orbit split and a mixed-triangle surcharge that handles the sole potentially cheaper multi-orbit profile.

## 1. Profile split

An actual permutation of order77 has cycles of lengths 1,7,11,77. If there is a length77 orbit, its induced circulant is strong (the nonzero step set generates its own cyclic group; any nonempty step gives reachability because the set chooses one of ±1). The inherited order floor at n=77 already exceeds 3,049,061,631. If no 77 orbit, the action requires at least one 7 and one 11. Internal odd-cycle packings of all moving orbits are independent, so H≥175^u 92411^v, where u is the number of 7-orbits and v of 11-orbits. For u>=3 or v>=2 this exceeds the target. Only (u,v)=(1,1) and (2,1) remain.

## 2. One seven and one eleven orbit, any number of fixed sites

The two moving orbits are modules because their cross product has a single orbit of size77, and every fixed site sees each orbit uniformly. The quotient on their two roots a,b and the fixed sites is strong. It has at least one fixed site (two modules alone make a transitive pair). Write a0=H(A), x=F2(A), b0=H(B), y=F2(B).

Every spanning Hamiltonian path of the quotient lifts with weight a0 b0. A strong quotient has at least 3 paths, strictly more if its order exceeds3. By Camion, read a spanning directed Hamilton cycle starting and ending at root a, giving a legal spanning walk visiting a twice and b once. Likewise for b twice and a once. Finally the closed walk through a can be extended by an extra b at the end if a->b, or at the beginning if b->a. This visits both roots twice and every other site once. The four walk types are distinct and each uses two marked runs nonconsecutively when it repeats. The ordered two-path-cover substitution gives the lower bound

    H(T) >= 3 a0 b0 + x b0 + a0 y + xy.

This is precisely the source's sharp cost for the three-vertex quotient, obtained now as a universal lower bound with arbitrarily many fixed vertices. If the quotient has more than three vertices the initial coefficient is strictly greater than3, and hence so is the full count. Inserting the source's simultaneous minima a0=175,x=1638,b0=92411,y=1571526 yields 3,049,061,631. Equality is therefore exactly the source minimum-order bank.

## 3. Two seven orbits, one eleven, any fixed sites

Let the two seven-orbits be A,A', the eleven-orbit B. B is a module regardless of nonuniform arcs between A and A' (pair orbits from either seven-orbit to B have full size77; fixed contacts are uniform too). Contract only B to root r. The quotient is strong, so r lies on a directed triangle r,x,y. Expand r to each of the eleven sites b of B. These are directed triangles in T. If at least one of x,y lies in A or A', the order-seven subgroup fixing B rotates their two-site subset in a full orbit of seven distinct pairs. Thus we have 77 distinct triangle supports meeting B and its exterior. If both are fixed sites, we still have eleven such supports. This argument needs no uniform arcs between the two seven-orbits.

Internal-only packings contribute at least P=175²·92411=2,830,086,875. For each distinct mixed triangle (b,x,y), add all packings obtained by choosing that triangle and arbitrary internal packings in each of A,A',B after removing its vertices. Choose no other mixed cycle. These banks are mutually disjoint (their unique mixed triangle differs) and disjoint from the internal-only bank. The weight of that triangle is2.

The exact one-vertex deletion minima in the archived cyclic masks are H(A-a)>=41 for p7 and H(B-b)>=14937 for p11, verified independently below. If x,y both lie in one seven-orbit, the other seven remains complete: external internal-only factor >=175 (the depleted orbit contributes at least1). If they lie in different seven-orbits the factor is >=41²>=175; if only one moves, the factor >=41·175>=175. Therefore in any case with at least one moving endpoint, the extra mixed triangle bank contributes at least

    2·77·14937·175 = 402,552,150.

In the case of both fixed sites the factor is 175², and the extra contribution is >=2·11·14937·175²=10,063,803,750, even larger. Consequently H(T)>=3,232,639,025 in the (2,1) profile, already strictly more than the target.

This settles the open all-order floor in S240, not only its minimum-order stratum. A group with order divisible77 but no element of order77 is still outside the statement; no integer Chan–Pak assertion follows.

## Exact deletion replay

For a specified rotation the deletion count is independent of which vertex is removed. Enumerating 8 masks at order7 yields [41,45]; 32 masks at order11 yield [14937,15345,15381,15745]. The following literal subset DP reproduces them.

```js
function steps(p,b){return Array.from({length:(p-1)/2},(_,i)=>b>>i&1?i+1:p-i-1)}
function H(A){let n=A.length,N=1<<n,D=new Float64Array(N*n),sum=0;
for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;
for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(D[s*n+i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])D[(s|1<<j)*n+j]+=D[s*n+i];
for(let i=0;i<n;i++)sum+=D[(N-1)*n+i];return sum}
for(let p of [7,11]){let res=[];for(let b=0;b<1<<((p-1)/2);b++){
 let S=steps(p,b),v=Array.from({length:p-1},(_,i)=>i+1),A=v.map(i=>v.map(j=>+S.includes((j-i+p)%p)));
 res.push(H(A))
}console.log(p,[...new Set(res)].sort((a,b)=>a-b))}
```
